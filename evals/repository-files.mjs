import fs from 'node:fs/promises';
import path from 'node:path';

const SKIP = new Set(['.git', 'node_modules', 'coverage']);
const TEXT = /(?:\.(?:md|mjs|js|json|ya?ml|txt|svg|css|html)|(?:^|\/)LICENSE(?:\.[^/]*)?|(?:^|\/)\.gitignore)$/i;
export async function loadRepository(root) {
  const files = {}, errors = [];
  async function walk(relative = '') {
    for (const entry of await fs.readdir(path.join(root, relative), { withFileTypes: true })) {
      if (SKIP.has(entry.name)) continue;
      const name = relative ? `${relative}/${entry.name}` : entry.name;
      if (entry.isSymbolicLink()) { errors.push(`Symlink is not allowed in validation input: ${name}`); continue; }
      if (entry.isDirectory()) await walk(name);
      else if (entry.isFile()) {
        const data = await fs.readFile(path.join(root, name));
        files[name] = TEXT.test(name) ? data.toString('utf8') : data;
      }
    }
  }
  await walk();
  return { files, errors };
}
