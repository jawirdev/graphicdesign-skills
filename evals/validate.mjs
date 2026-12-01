import { readFileSync } from 'node:fs';
import YAML from 'yaml';
import MarkdownIt from 'markdown-it';
import GithubSlugger from 'github-slugger';
import Ajv from 'ajv/dist/2020.js';
import { validateRun as validateLegacyRun, runValidatorTests } from './legacy-v04.mjs';

export { runValidatorTests };
export const VISUAL_DIMENSIONS = ['brief_fit', 'concept_strength', 'concept_diversity', 'visual_character', 'composition', 'typography', 'micro_detail', 'information_accuracy', 'reference_similarity', 'revision_success', 'interaction_burden', 'production_readiness'];
const CONDITIONS = ['baseline', 'professional', 'skill'];
const ROOT = 'skills/graphicdesign-art-direction/';
const CORE = ROOT + 'SKILL.md';
const md = new MarkdownIt({ html: true });
const ajv = new Ajv({ allErrors: true, strict: false });
const visualSchema = JSON.parse(readFileSync(new URL('./schemas/visual-run.schema.json', import.meta.url), 'utf8'));
const visualShape = ajv.compile(visualSchema);
const record = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const text = x => typeof x === 'string' && x.trim().length > 0;
const canon = x => Array.isArray(x) ? x.map(canon) : record(x) ? Object.fromEntries(Object.keys(x).sort().map(k => [k, canon(x[k])])) : x;
const equal = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));
const unique = items => new Set(items).size === items.length;
const permutation = (items, ids) => Array.isArray(items) && items.length === ids.length && unique(items) && ids.every(id => items.includes(id));
const result = (errors, warnings = [], extra = {}) => ({ ok: errors.length === 0, errors, warnings, ...extra });

function normalized(path) {
  if (path.startsWith('/') || /^[A-Za-z]:/.test(path) || path.includes('\\') || path.includes('\0')) return null;
  const out = [];
  for (const part of path.split('/')) {
    if (part === '..') { if (!out.length) return null; out.pop(); }
    else if (part && part !== '.') out.push(part);
  }
  return out.join('/');
}

function parsedMarkdown(body) {
  const tokens = md.parse(body, {}), links = [], headings = new Set(), slugger = new GithubSlugger();
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.type === 'heading_open') {
      const inline = tokens[i + 1];
      const label = (inline?.children || []).filter(t => ['text', 'code_inline', 'image'].includes(t.type)).map(t => t.content).join('');
      headings.add(slugger.slug(label));
    }
    for (const child of token.children || []) {
      if (child.type === 'link_open') links.push(child.attrGet('href'));
      if (child.type === 'image') links.push(child.attrGet('src'));
    }
    if (token.type === 'html_block' || token.type === 'inline') {
      // Explicit author-supplied anchors, not links embedded in comments.
      const html = token.type === 'html_block' ? token.content : (token.children || []).filter(t => t.type === 'html_inline').map(t => t.content).join('');
      for (const tag of html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<([a-z][\w:-]*)\b([^<>]*)>/gi)) {
        for (const attr of tag[2].matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
          if (attr[1].toLowerCase() === 'id' || (attr[1].toLowerCase() === 'name' && tag[1].toLowerCase() === 'a')) {
            const anchor = attr[2] ?? attr[3] ?? attr[4];
            if (anchor) headings.add(anchor);
          }
        }
      }
    }
  }
  return { links, headings };
}

function yamlValue(source, path, errors) {
  try {
    const document = YAML.parseDocument(source, { uniqueKeys: true });
    if (document.errors.length) { errors.push(`Invalid YAML: ${path}: ${document.errors.map(e => e.message).join('; ')}`); return null; }
    return document.toJS();
  } catch (error) { errors.push(`Invalid YAML: ${path}: ${error.message}`); return null; }
}

export function validateRepository(files) {
  const errors = [], warnings = [];
  if (!record(files)) return result(['Repository must be a path-to-content object']);
  const documents = new Map();
  for (const [path, body] of Object.entries(files)) {
    if (typeof body !== 'string') {
      if (!(body instanceof Uint8Array) || /\.(?:md|json|ya?ml|mjs)$/.test(path)) errors.push(`Non-text content: ${path}`);
      continue;
    }
    if (path.endsWith('.json')) { try { JSON.parse(body); } catch (e) { errors.push(`Invalid JSON: ${path}: ${e.message}`); } }
    if (/\.ya?ml$/.test(path)) yamlValue(body, path, errors);
    if (path.endsWith('.md')) {
      if (/[ \t]+$/m.test(body)) errors.push(`Trailing whitespace: ${path}`);
      try { documents.set(path, parsedMarkdown(body)); } catch (e) { errors.push(`Invalid Markdown: ${path}: ${e.message}`); }
    }
  }
  const core = typeof files[CORE] === 'string' ? files[CORE] : '';
  const lines = core.replace(/\r\n/g, '\n').split('\n');
  if (lines[0] !== '---') errors.push('Missing skill frontmatter');
  else {
    const close = lines.indexOf('---', 1);
    if (close < 0) errors.push('Unterminated skill frontmatter');
    else {
      const metadata = yamlValue(lines.slice(1, close).join('\n'), CORE, errors);
      if (!record(metadata) || Object.keys(metadata).sort().join() !== 'description,name') errors.push('Skill frontmatter requires exactly name and description');
      else {
        if (metadata.name !== 'graphicdesign-art-direction') errors.push('Skill name changed');
        if (!text(metadata.description)) errors.push('Skill description must be a nonempty string');
      }
    }
  }
  let links = 0;
  for (const [path, document] of documents) for (const href of document.links) {
    if (typeof href !== 'string' || /^[A-Za-z][A-Za-z0-9+.-]*:/.test(href) || href.startsWith('//')) continue;
    links++;
    let rawPath, fragment;
    try {
      const delimiter = href.indexOf('#');
      const raw = delimiter < 0 ? href : href.slice(0, delimiter);
      rawPath = decodeURIComponent(raw.split('?')[0]);
      fragment = delimiter < 0 ? '' : decodeURIComponent(href.slice(delimiter + 1));
    } catch { errors.push(`Invalid link encoding: ${path} -> ${href}`); continue; }
    const target = rawPath ? normalized(path.slice(0, path.lastIndexOf('/') + 1) + rawPath) : path;
    if (target === null || !Object.hasOwn(files, target)) {
      const directory = target && !fragment && Object.keys(files).some(p => p.startsWith(target + '/'));
      if (!directory) errors.push(`Broken local link: ${path} -> ${href}`);
      continue;
    }
    if (fragment && (!documents.has(target) || !documents.get(target).headings.has(fragment))) errors.push(`Missing heading target: ${path} -> ${href}`);
  }
  const coreLinks = new Set((documents.get(CORE)?.links || []).filter(x => !/^[A-Za-z]+:/.test(x)).map(href => normalized(ROOT + href.split('#')[0])));
  const modules = Object.keys(files).filter(p => p.startsWith(ROOT + 'references/') && p.endsWith('.md'));
  for (const path of modules) if (!coreLinks.has(path)) errors.push(`Unrouted module: ${path}`);
  const coreWords = core.trim() ? core.trim().split(/\s+/).length : 0;
  if (coreWords > 1600) errors.push('Core exceeds 1600-word maintenance budget');
  if (Object.hasOwn(files, ROOT + 'agents/openai.yaml')) {
    const ui = typeof files[ROOT + 'agents/openai.yaml'] === 'string' ? yamlValue(files[ROOT + 'agents/openai.yaml'], ROOT + 'agents/openai.yaml', errors) : null;
    if (!record(ui?.interface) || !text(ui.interface.display_name) || !text(ui.interface.default_prompt) || !ui.interface.default_prompt.includes('$graphicdesign-art-direction')) errors.push('UI metadata requires display_name and a default prompt naming the skill');
    const desc = ui?.interface?.short_description;
    if (typeof desc !== 'string' || desc.length < 25 || desc.length > 64) errors.push('UI description length invalid');
  } else warnings.push('Optional OpenAI interface metadata absent; core skill remains portable');
  const evidence = typeof files[ROOT + 'references/evidence-base.md'] === 'string' ? files[ROOT + 'references/evidence-base.md'] : '';
  const cards = [...evidence.matchAll(/^## E(\d+) /gm)].map(x => Number(x[1]));
  if (!cards.length || cards.some((n, i) => n !== i + 1)) errors.push('Evidence IDs not contiguous and unique');
  try {
    const dataset = JSON.parse(files['evals/benchmark-cases.json']);
    if (!record(dataset) || dataset.mode !== 'text-only' || !Array.isArray(dataset.cases) || dataset.cases.length < 10 || dataset.cases.some(c => !record(c) || !text(c.id) || !text(c.prompt) || !text(c.category)) || !unique(dataset.cases.map(c => c.id))) errors.push('Invalid benchmark dataset');
  } catch { errors.push('Benchmark dataset missing/invalid'); }
  if (!Object.keys(files).some(p => /^LICENSE(?:\..+)?$/i.test(p))) warnings.push('Repository reuse license not selected; see RIGHTS.md');
  return result(errors, warnings, { stats: { files: Object.keys(files).length, markdown: documents.size, links, modules: modules.length, evidenceCards: cards.length, coreWords } });
}

function validateTextRun(run, cases) {
  const errors = [], warnings = [];
  if (!record(run) || !Array.isArray(cases) || !cases.length || cases.some(c => !record(c) || !text(c.id) || !text(c.prompt)) || !unique(cases.map(c => c.id))) return result(['Text run requires an object and nonempty unique case objects']);
  // Guard nested shapes before the archival v0.4 validator. Legacy semantics remain dated.
  if (run.schema_version !== undefined && !['0.4', '0.5'].includes(run.schema_version)) return result(['Unsupported text run schema version']);
  if (!record(run.setup) || !record(run.outputs) || !record(run.review)) return result(['Text run setup, outputs, and review must be objects']);
  if (!Array.isArray(run.setup.limitations) || run.setup.limitations.some(x => !text(x))) errors.push('Setup limitations must be nonempty strings');
  if (!record(run.setup.condition_controls)) errors.push('Condition controls must be an object');
  for (const condition of ['baseline', 'skill']) {
    if (!record(run.setup.condition_controls?.[condition])) errors.push(`Condition control must be an object: ${condition}`);
    if (!Array.isArray(run.outputs[condition]) || run.outputs[condition].some(x => !record(x))) errors.push(`Outputs must contain objects: ${condition}`);
  }
  if (!Array.isArray(run.prompts) || run.prompts.some(x => !record(x))) errors.push('Prompts must contain objects');
  if (!record(run.label_assignment) || !Array.isArray(run.label_assignment.mapping) || run.label_assignment.mapping.some(x => !record(x))) errors.push('Assignment must contain object mappings');
  if (run.review.status === 'completed') {
    if (!Array.isArray(run.review.ratings) || run.review.ratings.some(x => !record(x) || !record(x.X) || !record(x.Y) || !record(x.X.scores) || !record(x.Y.scores))) errors.push('Completed ratings require object scores for X/Y');
    else if (run.schema_version === '0.5') {
      const dims = ['brief_fit', 'concept_specificity', 'idea_diversity', 'transformation_discipline', 'evidence_honesty', 'interaction_burden'];
      for (const c of cases) if (dims.some(d => !record(c.applicability?.[d]) || typeof c.applicability[d].applicable !== 'boolean' || !text(c.applicability[d].reason))) errors.push(`New text case requires complete applicability: ${c.id}`);
      for (const row of run.review.ratings) for (const label of ['X', 'Y']) for (const d of dims) {
        if (row[label].scores[d] === null && !text(row[label].na_reasons?.[d])) errors.push(`Null rating requires reason: ${row.id}/${label}/${d}`);
        const c = cases.find(c => c.id === row.id);
        const status = row[label].statuses?.[d], score = row[label].scores[d], applicable = c?.applicability?.[d]?.applicable;
        if (!['rated', 'not_applicable', 'not_verified'].includes(status)) errors.push(`New text rating requires status: ${row.id}/${label}/${d}`);
        if (status === 'rated' && (score === null || applicable !== true)) errors.push(`Invalid rated applicability: ${row.id}/${label}/${d}`);
        if (status !== 'rated' && score !== null) errors.push(`Unverified/N/A text score must be null: ${row.id}/${label}/${d}`);
        if (applicable === true && status === 'not_applicable') errors.push(`Applicable dimension cannot silently be N/A: ${row.id}/${label}/${d}`);
        if (applicable === false && status !== 'not_applicable') errors.push(`Inapplicable dimension requires N/A: ${row.id}/${label}/${d}`);
      }
    } else warnings.push('Legacy v0.4 record: per-dimension applicability was not recorded; null scores are archival, not newly verified');
  }
  if (errors.length) return result(errors, warnings);
  try {
    const legacy = validateLegacyRun(run, cases);
    return result(legacy.errors, [...legacy.warnings, ...warnings], { counts: legacy.counts, compatibility: run.schema_version === '0.5' ? 'text-0.5' : 'legacy-v0.4' });
  } catch (e) { return result([`Invalid nested text-run input: ${e.message}`], warnings); }
}

export function validateVisualRun(run) {
  const errors = [], warnings = [];
  if (!visualShape(run)) return result(visualShape.errors.map(e => `${e.instancePath || '/'} ${e.message}`));
  const ids = run.cases.map(c => c.id);
  if (!unique(ids)) errors.push('Duplicate case IDs');
  const controls = run.setup.condition_controls;
  const substantive = c => { const { case_order, ...rest } = c; return rest; };
  for (const condition of CONDITIONS) {
    const c = controls[condition];
    if (!permutation(c.case_order, ids)) errors.push(`Invalid case order: ${condition}`);
    if (!equal(substantive(c), substantive(controls.baseline))) errors.push(`Unequal generation controls: ${condition}`);
    if (c.model_version === null) warnings.push(`Exact model version unknown: ${condition}`);
    if (c.seed === null) warnings.push(`Generation seed unavailable: ${condition}`);
  }
  if (!unique(run.artifacts.map(a => a.id))) errors.push('Duplicate artifact IDs');
  const byId = new Map(run.artifacts.map(a => [a.id, a]));
  const generatedOutputs = run.artifacts.filter(a => a.status === 'generated' && a.role !== 'reference');
  for (const a of run.artifacts) {
    if (!ids.includes(a.case_id)) errors.push(`Unknown artifact case: ${a.id}`);
    if (a.role !== 'reference' && !CONDITIONS.includes(a.condition)) errors.push(`Output/revision cannot use shared condition: ${a.id}`);
    if (a.path && normalized(a.path) !== a.path) errors.push(`Unsafe/non-normalized artifact path: ${a.id}`);
    if (a.role === 'revision') {
      const parent = byId.get(a.parent_artifact_id);
      if (!parent || parent.id === a.id || parent.case_id !== a.case_id || parent.condition !== a.condition || parent.status !== 'generated') errors.push(`Invalid revision parent: ${a.id}`);
    }
  }
  for (const a of run.artifacts) {
    const seen = new Set(); let cursor = a;
    while (cursor?.parent_artifact_id) {
      if (seen.has(cursor.id)) { errors.push(`Cyclic revision chain: ${a.id}`); break; }
      seen.add(cursor.id); cursor = byId.get(cursor.parent_artifact_id);
    }
  }
  for (const id of ids) for (const condition of CONDITIONS) {
    if (run.artifacts.filter(a => a.case_id === id && a.condition === condition && a.role === 'output').length !== 1) errors.push(`Expected one retained output/failed attempt: ${id}/${condition}`);
  }
  if (run.review.status === 'completed') {
    const ratings = run.review.ratings;
    if (!unique(ratings.map(r => r.artifact_id))) errors.push('Duplicate artifact ratings');
    if (ratings.length !== generatedOutputs.length || generatedOutputs.some(a => !ratings.some(r => r.artifact_id === a.id))) errors.push('Completed review must cover every generated output/revision');
    for (const row of ratings) {
      const a = byId.get(row.artifact_id), c = a && run.cases.find(c => c.id === a.case_id);
      if (!a || !c || a.status !== 'generated' || a.role === 'reference') { errors.push(`Unknown/non-output rating: ${row.artifact_id}`); continue; }
      for (const d of VISUAL_DIMENSIONS) {
        const status = row.statuses[d], score = row.scores[d], applicable = c.applicability[d].applicable;
        if (!row.evidence[d].trim()) errors.push(`Missing rating evidence: ${a.id}/${d}`);
        if (status === 'rated' && (score === null || !applicable)) errors.push(`Invalid rated applicability: ${a.id}/${d}`);
        if (status !== 'rated' && score !== null) errors.push(`Unverified/N/A dimension cannot have a score: ${a.id}/${d}`);
        if (status === 'not_applicable' && applicable) errors.push(`Applicable dimension cannot be N/A: ${a.id}/${d}`);
        if (!applicable && status !== 'not_applicable') errors.push(`Inapplicable dimension requires explicit N/A: ${a.id}/${d}`);
        if (d === 'reference_similarity' && status === 'rated') {
          const refs = c.reference_artifact_ids;
          if (!Array.isArray(refs) || !refs.length || refs.some(id => { const ref = byId.get(id); return !ref || ref.role !== 'reference' || ref.status !== 'generated' || ref.case_id !== c.id; })) errors.push(`Rated reference similarity requires actual reference artifacts: ${a.id}`);
        }
      }
    }
  } else warnings.push('Visual review pending; manifest validity does not establish image quality');
  return result(errors, warnings, { counts: { cases: ids.length, generated: run.artifacts.filter(a => a.status === 'generated').length, failed: run.artifacts.filter(a => a.status === 'failed').length }, artifactIntegrity: 'not_checked_by_shape_validator' });
}

export function validateRun(run, cases) {
  if (!record(run)) return result(['Run must be an object']);
  if (run.mode === 'visual') return validateVisualRun(run);
  if (run.mode === 'text-only') return validateTextRun(run, cases);
  return result(['Unsupported run mode']);
}
