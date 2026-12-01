import { createHash } from 'node:crypto';
import { VISUAL_DIMENSIONS } from '../validate.mjs';
export const SVG = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="12"><rect width="10" height="12" fill="blue"/></svg>');
export function visualRun() {
  const applicability = Object.fromEntries(VISUAL_DIMENSIONS.map(d => [d, { applicable: !['concept_diversity', 'reference_similarity', 'revision_success', 'interaction_burden', 'production_readiness'].includes(d), reason: 'Synthetic fixture applicability.' }]));
  const control = { requested_model: 'test-fixture', model_version: null, seed: null, requested_size: { width: 10, height: 12 }, generation_budget: 1, tools: { generation: true }, case_order: ['C01'] };
  return {
    schema_version: '0.5', mode: 'visual', id: 'fixture',
    cases: [{ id: 'C01', brief: 'A synthetic geometry fixture, not a creative benchmark.', applicability }],
    setup: { skill_revision: 'fixture', limitations: ['Synthetic fixture, not model results.'], condition_controls: Object.fromEntries(['baseline', 'professional', 'skill'].map(c => [c, structuredClone(control)])) },
    artifacts: ['baseline', 'professional', 'skill'].map(c => ({ id: c, case_id: 'C01', condition: c, role: 'output', status: 'generated', prompt: 'Synthetic fixture', path: `assets/${c}.svg`, sha256: createHash('sha256').update(SVG).digest('hex'), width: 10, height: 12, mime: 'image/svg+xml' })),
    review: { status: 'pending', reviewer_kind: 'AI', independence_scope: 'Synthetic test, not actual ratings.' }
  };
}
export function completeReview(run) {
  run.review.status = 'completed';
  run.review.ratings = run.artifacts.filter(a => a.status === 'generated' && a.role !== 'reference').map(a => ({ artifact_id: a.id,
    scores: Object.fromEntries(VISUAL_DIMENSIONS.map(d => [d, run.cases[0].applicability[d].applicable ? 2 : null])),
    statuses: Object.fromEntries(VISUAL_DIMENSIONS.map(d => [d, run.cases[0].applicability[d].applicable ? 'rated' : 'not_applicable'])),
    evidence: Object.fromEntries(VISUAL_DIMENSIONS.map(d => [d, 'Synthetic evidence fixture; no art quality claim.']))
  }));
  return run;
}
