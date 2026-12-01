import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { imageSize } from 'image-size';
import { validateVisualRun } from './validate.mjs';

const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', svg: 'image/svg+xml' };

async function safeFile(root, relative) {
  if (typeof relative !== 'string' || !relative || relative.startsWith('/') || relative.includes('\\') || /^[A-Za-z]:/.test(relative) || relative.split('/').some(p => !p || p === '.' || p === '..') || relative.includes('\0')) throw new Error('unsafe artifact path');
  const realRoot = await fs.realpath(root);
  let current = realRoot;
  for (const part of relative.split('/')) {
    current = path.join(current, part);
    if ((await fs.lstat(current)).isSymbolicLink()) throw new Error('symlink artifact path is not allowed');
  }
  const real = await fs.realpath(current);
  if (!real.startsWith(realRoot + path.sep)) throw new Error('artifact escapes repository root');
  if (!(await fs.stat(real)).isFile()) throw new Error('artifact is not a regular file');
  return real;
}

export async function validateArtifactIntegrity(run, root) {
  const shape = validateVisualRun(run);
  if (!shape.ok) return { ...shape, artifactIntegrity: 'failed' };
  const errors = [], checked = [];
  for (const artifact of run.artifacts.filter(a => a.status === 'generated')) {
    try {
      const filename = await safeFile(root, artifact.path);
      const bytes = await fs.readFile(filename);
      const hash = createHash('sha256').update(bytes).digest('hex');
      if (hash !== artifact.sha256) throw new Error('SHA-256 mismatch');
      const dimensions = imageSize(bytes);
      if (dimensions.width !== artifact.width || dimensions.height !== artifact.height) throw new Error('image dimensions mismatch');
      if (!MIME[dimensions.type] || MIME[dimensions.type] !== artifact.mime) throw new Error('image MIME mismatch');
      checked.push({ id: artifact.id, path: artifact.path, sha256: hash, width: dimensions.width, height: dimensions.height, mime: MIME[dimensions.type], bytes: bytes.length });
    } catch (error) { errors.push(`${artifact.id}: ${error.message}`); }
  }
  return { ok: errors.length === 0, errors, warnings: shape.warnings, artifactIntegrity: errors.length ? 'failed' : 'verified', checked };
}
