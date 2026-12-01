// Reproduce selected v0.4 limitations without modifying its records or validator.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as legacy from './legacy-v04.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const revision = '0bfa5f8484b0608b696b84a1b068a3ec72f945d4';
const names = execFileSync('git', ['ls-tree', '-rz', '--name-only', revision], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
const files = Object.fromEntries(names.map(p => [p, execFileSync('git', ['show', revision + ':' + p], { cwd: root, encoding: 'utf8' })]));
const cases = JSON.parse(files['evals/benchmark-cases.json']).cases;
const run = JSON.parse(files['evals/runs/v0.4-text-01/raw.json']);
const core = 'skills/graphicdesign-art-direction/SKILL.md';
const observations = [];
function probe(id, description, operation) {
  try { const r = operation(); observations.push({ id, description, outcome: r.ok ? 'accepted' : 'rejected', errors: r.errors }); }
  catch (error) { observations.push({ id, description, outcome: 'threw', error: error.message }); }
}
probe('baseline', 'Unmodified exact v0.4 repository.', () => legacy.validateRepository(files));
probe('null-repository', 'Null repository input.', () => legacy.validateRepository(null));
probe('null-run', 'Null benchmark run input.', () => legacy.validateRun(null, cases));
probe('malformed-yaml', 'Unclosed flow sequence in skill description.', () => legacy.validateRepository({ ...files, [core]: files[core].replace(/^description: .+$/m, 'description: [unterminated') }));
probe('missing-heading', 'Existing file but nonexistent heading fragment.', () => legacy.validateRepository({ ...files, 'README.md': files['README.md'] + '\n[missing](ARCHITECTURE.md#heading-not-present)\n' }));
probe('comment-routing', 'Replace an actual module route with a comment retaining its filename.', () => legacy.validateRepository({ ...files, [core]: files[core].replace('[Brief intelligence](references/brief-intelligence.md)', '<!-- references/brief-intelligence.md -->') }));
probe('all-null-scores', 'All completed text scores null with no per-dimension applicability.', () => { const r = structuredClone(run); for (const row of r.review.ratings) for (const label of ['X', 'Y']) for (const d in row[label].scores) row[label].scores[d] = null; return legacy.validateRun(r, cases); });
probe('visual-mode', 'Visual mode substituted into otherwise valid text record; no visual manifest support.', () => legacy.validateRun({ ...run, mode: 'visual' }, cases));
console.log(JSON.stringify({ source_revision: revision, runtime: process.version, scope: 'Reproduced validator behavior only; not design-quality evidence.', observations }, null, 2));
