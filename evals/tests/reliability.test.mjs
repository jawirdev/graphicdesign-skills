import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { validateRepository, validateRun, validateVisualRun, runValidatorTests } from '../validate.mjs';
import { validateArtifactIntegrity } from '../artifact-integrity.mjs';
import { loadRepository } from '../repository-files.mjs';
import { visualRun, completeReview, SVG } from './fixtures.mjs';
const root = fileURLToPath(new URL('../../', import.meta.url));
const { files } = await loadRepository(root);
const legacyRun = JSON.parse(files['evals/runs/v0.4-text-01/raw.json']);
const cases = JSON.parse(files['evals/benchmark-cases.json']).cases;
const corePath = 'skills/graphicdesign-art-direction/SKILL.md';

test('current repository parses and validates', () => assert.equal(validateRepository(files).ok, true));
test('original eighteen checks run on the exact v0.4 baseline', () => {
  const revision = '0bfa5f8484b0608b696b84a1b068a3ec72f945d4';
  const names = execFileSync('git', ['ls-tree', '-rz', '--name-only', revision], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
  const archived = Object.fromEntries(names.map(p => [p, execFileSync('git', ['show', revision + ':' + p], { cwd: root, encoding: 'utf8' })]));
  assert.equal(runValidatorTests(archived).length, 18);
});
for (const invalid of [null, undefined, [], 1, 'bad']) test(`malformed repository returns errors: ${String(invalid)}`, () => assert.equal(validateRepository(invalid).ok, false));
for (const invalid of [null, undefined, [], 1, 'bad', {}, { mode: 'visual' }, { mode: 'text-only' }]) test(`malformed run does not throw: ${JSON.stringify(invalid)}`, () => assert.equal(validateRun(invalid, cases).ok, false));
test('malformed nested completed ratings do not throw', () => assert.equal(validateRun({ ...legacyRun, review: { status: 'completed', ratings: {} } }, cases).ok, false));
test('malformed case objects are rejected', () => assert.equal(validateRun(legacyRun, [null]).ok, false));
test('archived run remains valid with explicit applicability caveat', () => { const r = validateRun(legacyRun, cases); assert.equal(r.ok, true); assert.ok(r.warnings.some(w => w.includes('Legacy v0.4'))); });
test('malformed frontmatter YAML is rejected', () => { const f = { ...files, [corePath]: files[corePath].replace('description: Turn', 'description: [broken\ndescription2: Turn') }; assert.equal(validateRepository(f).ok, false); });
test('duplicate YAML keys are rejected', () => { const f = { ...files, [corePath]: files[corePath].replace('name: graphicdesign-art-direction', 'name: graphicdesign-art-direction\nname: graphicdesign-art-direction') }; assert.equal(validateRepository(f).ok, false); });
test('folded YAML scalar is supported', () => { const f = { ...files, [corePath]: files[corePath].replace(/^description: (.+)$/m, 'description: >\n  $1') }; assert.equal(validateRepository(f).ok, true); });
test('frontmatter null description is rejected', () => assert.equal(validateRepository({ ...files, [corePath]: files[corePath].replace(/^description: .+$/m, 'description: null') }).ok, false));
test('broken heading link is rejected', () => assert.equal(validateRepository({ ...files, 'README.md': files['README.md'] + '\n[missing](ARCHITECTURE.md#heading-not-present)\n' }).ok, false));
test('same-document missing fragment is rejected', () => assert.equal(validateRepository({ ...files, 'README.md': files['README.md'] + '\n[missing](#heading-not-present)\n' }).ok, false));
test('reference-style heading links are checked', () => assert.equal(validateRepository({ ...files, 'README.md': files['README.md'] + '\n[bad][target]\n\n[target]: ARCHITECTURE.md#heading-not-present\n' }).ok, false));
test('duplicate and formatted heading IDs follow GitHub slugs', () => { const f = { ...files, 'fixture.md': '# A *Title*\n# A *Title*\n[one](#a-title) [two](#a-title-1)\n' }; assert.equal(validateRepository(f).ok, true); });
test('comments do not satisfy routing', () => assert.equal(validateRepository({ ...files, [corePath]: files[corePath].replace('[Brief intelligence](references/brief-intelligence.md)', '<!-- references/brief-intelligence.md -->') }).ok, false));
test('inline code does not satisfy routing', () => assert.equal(validateRepository({ ...files, [corePath]: files[corePath].replace('[Brief intelligence](references/brief-intelligence.md)', '`references/brief-intelligence.md`') }).ok, false));
test('legacy all-null ratings are explicitly unverified, not silently upgraded', () => { const run = structuredClone(legacyRun); for (const r of run.review.ratings) for (const l of ['X', 'Y']) for (const d in r[l].scores) r[l].scores[d] = null; const v = validateRun(run, cases); assert.equal(v.ok, true); assert.ok(v.warnings.some(w => w.includes('Legacy'))); });
test('new text records require null reasons', () => { const run = structuredClone(legacyRun); run.schema_version = '0.5'; assert.equal(validateRun(run, cases).ok, false); });
test('visual manifest shape passes and defers integrity explicitly', () => { const r = validateVisualRun(visualRun()); assert.equal(r.ok, true); assert.equal(r.artifactIntegrity, 'not_checked_by_shape_validator'); });
test('three-condition control mismatch is rejected', () => { const r = visualRun(); r.setup.condition_controls.professional.generation_budget = 10; assert.equal(validateVisualRun(r).ok, false); });
test('missing professional condition is rejected', () => { const r = visualRun(); delete r.setup.condition_controls.professional; assert.equal(validateVisualRun(r).ok, false); });
test('failed generations retain error and no invented file', () => { const r = visualRun(); const a = r.artifacts[0]; a.status = 'failed'; a.error = 'Synthetic tool failure'; for (const k of ['path', 'sha256', 'width', 'height', 'mime']) delete a[k]; assert.equal(validateVisualRun(r).ok, true); delete a.error; assert.equal(validateVisualRun(r).ok, false); });
test('completed visual reviews cover every output', () => { const r = completeReview(visualRun()); assert.equal(validateVisualRun(r).ok, true); r.review.ratings.pop(); assert.equal(validateVisualRun(r).ok, false); });
test('null applicable score cannot be N/A without evidence', () => { const r = completeReview(visualRun()); r.review.ratings[0].scores.brief_fit = null; r.review.ratings[0].statuses.brief_fit = 'not_applicable'; assert.equal(validateVisualRun(r).ok, false); r.review.ratings[0].statuses.brief_fit = 'not_verified'; assert.equal(validateVisualRun(r).ok, true); r.review.ratings[0].evidence.brief_fit = ''; assert.equal(validateVisualRun(r).ok, false); });
test('inapplicable dimensions cannot receive earned scores', () => { const r = completeReview(visualRun()); r.review.ratings[0].scores.revision_success = 2; r.review.ratings[0].statuses.revision_success = 'rated'; assert.equal(validateVisualRun(r).ok, false); });
test('actual reference artifact required to rate similarity', () => { const r = completeReview(visualRun()); r.cases[0].applicability.reference_similarity.applicable = true; for (const x of r.review.ratings) { x.scores.reference_similarity = 2; x.statuses.reference_similarity = 'rated'; } assert.equal(validateVisualRun(r).ok, false); });
test('revision cycles are rejected', () => { const r = visualRun(); r.artifacts.push({ ...r.artifacts[0], id: 'r1', role: 'revision', parent_artifact_id: 'r2' }, { ...r.artifacts[0], id: 'r2', role: 'revision', parent_artifact_id: 'r1' }); assert.equal(validateVisualRun(r).ok, false); });
test('path traversal is rejected before filesystem access', () => { const r = visualRun(); r.artifacts[0].path = '../escape.svg'; assert.equal(validateVisualRun(r).ok, false); });

test('artifact bytes, checksum, MIME and dimensions checked; corruption rejected', async t => {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'gdid-integrity-')); t.after(() => fs.rm(temp, { recursive: true, force: true }));
  await fs.mkdir(path.join(temp, 'assets'));
  const run = visualRun(); for (const a of run.artifacts) await fs.writeFile(path.join(temp, a.path), SVG);
  assert.equal((await validateArtifactIntegrity(run, temp)).ok, true);
  const badHash = structuredClone(run); badHash.artifacts[0].sha256 = '0'.repeat(64); assert.equal((await validateArtifactIntegrity(badHash, temp)).ok, false);
  const badSize = structuredClone(run); badSize.artifacts[0].width = 999; assert.equal((await validateArtifactIntegrity(badSize, temp)).ok, false);
  const badMime = structuredClone(run); badMime.artifacts[0].mime = 'image/png'; assert.equal((await validateArtifactIntegrity(badMime, temp)).ok, false);
  await fs.writeFile(path.join(temp, run.artifacts[0].path), Buffer.from('corrupt')); assert.equal((await validateArtifactIntegrity(run, temp)).ok, false);
});
test('artifact symlinks and symlink directory segments are rejected', async t => {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'gdid-symlink-')); t.after(() => fs.rm(temp, { recursive: true, force: true }));
  await fs.mkdir(path.join(temp, 'actual')); for (const c of ['baseline', 'professional', 'skill']) await fs.writeFile(path.join(temp, 'actual', `${c}.svg`), SVG);
  await fs.symlink(path.join(temp, 'actual'), path.join(temp, 'assets'));
  assert.equal((await validateArtifactIntegrity(visualRun(), temp)).ok, false);
});
test('CLI works in a real Node process and returns structured JSON', () => { const output = JSON.parse(execFileSync(process.execPath, ['evals/cli.mjs', '--json'], { cwd: root, encoding: 'utf8' })); assert.equal(output.ok, true); });
test('CLI returns nonzero for an invalid selected run', () => { assert.throws(() => execFileSync(process.execPath, ['evals/cli.mjs', '--run', 'missing.json', '--json'], { cwd: root, encoding: 'utf8' })); });

test('optional platform metadata may be absent', () => { const f = { ...files }; delete f['skills/graphicdesign-art-direction/agents/openai.yaml']; const r = validateRepository(f); assert.equal(r.ok, true); assert.ok(r.warnings.some(w => w.includes('Optional'))); });
test('unknown artifact case does not throw during completed review', () => { const r = completeReview(visualRun()); r.artifacts[0].case_id = 'unknown'; assert.equal(validateVisualRun(r).ok, false); });
test('new text record accepts explicit applicability and null status reasons', () => {
  const run = structuredClone(legacyRun); run.schema_version = '0.5';
  const dims = Object.keys(run.review.ratings[0].X.scores);
  const nextCases = structuredClone(cases);
  for (const c of nextCases) c.applicability = Object.fromEntries(dims.map(d => [d, { applicable: true, reason: 'Text-only dimension relevant to the creative response.' }]));
  for (const row of run.review.ratings) for (const label of ['X', 'Y']) {
    row[label].statuses = {}; row[label].na_reasons = {};
    for (const d of dims) { row[label].statuses[d] = row[label].scores[d] === null ? 'not_verified' : 'rated'; if (row[label].scores[d] === null) row[label].na_reasons[d] = 'No evidence recorded for this dimension.'; }
  }
  assert.equal(validateRun(run, nextCases).ok, true);
});
test('malformed values never throw through public validation entry points', () => {
  const values = [null, false, true, 0, '', 'x', [], {}, [null], { toString: null }];
  for (const value of values) { assert.doesNotThrow(() => validateVisualRun(value)); assert.doesNotThrow(() => validateRun(value, value)); assert.doesNotThrow(() => validateRepository(value)); }
});

test('unknown text schema version cannot silently inherit legacy semantics', () => assert.equal(validateRun({ ...legacyRun, schema_version: '9.9' }, cases).ok, false));

test('input name is not an anchor but a[name] and element ids are', () => {
  assert.equal(validateRepository({ ...files, 'anchor-fixture.md': '<input name="foo">\n\n[bad](#foo)' }).ok, false);
  assert.equal(validateRepository({ ...files, 'anchor-fixture.md': '<a name="foo"></a><div id="bar"></div>\n\n[good](#foo) [good](#bar)' }).ok, true);
  assert.equal(validateRepository({ ...files, 'anchor-fixture.md': `<div data-id="foo" title=' id="foo"'></div>\n\n[bad](#foo)` }).ok, false);
});
test('encoded URL delimiters remain literal filenames', () => {
  assert.equal(validateRepository({ ...files, 'encoded#name.md': '# Target\n', 'encoded?name.md': '# Target\n', 'encoded-links.md': '[hash](encoded%23name.md#target) [query](encoded%3Fname.md#target)' }).ok, true);
});
test('whitespace-only applicability explanation is rejected', () => { const r = visualRun(); r.cases[0].applicability.brief_fit.reason = ' \n\t '; assert.equal(validateVisualRun(r).ok, false); });
