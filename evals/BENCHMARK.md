# Paired benchmark protocol

## Questions and scope

Does the skill change brief interpretation, conceptual diversity, reference transformation, honest critique, and interaction burden under comparable conditions? Keep these separate from rendered-image quality.

Use [benchmark-cases.json](benchmark-cases.json) for the ten original synthetic briefs. These fixtures contain no copied artwork. Keep [cases.md](cases.md) as the broader behavioral test plan; a listed test is not an executed test.

## Comparable generation

Run a baseline and a skill condition with the same raw brief, model/version where controllable, tool access, assets, output-word budget, temperature/seed when exposed, and comparable generation budget. The intended treatment is the skill context. Record all other differences and unknowns. Do not tune the baseline down or leak expected answers into either condition.

For a rigorous run, use independent fresh sessions per case/condition, randomize order, repeat stochastic runs, and retain artifacts. If runtime limitations require a batched case battery or unknown model settings, label it exploratory and state carryover/reproducibility limits. A single paired battery is not ten independent replications.

Use synthetic or authorized public briefs. Preserve raw outputs, prompts, supplied context version, generation failures, and over-budget responses. Do not selectively omit weak results. Do not treat a missing image as a visual score of zero.

## Assessment

Anonymize candidates per case as X/Y with the condition key withheld from the reviewer. Fix the assignment before judging and retain the key separately. Prefer multiple independent designers for actual visual evaluation; an AI reviewer is a provisional critic, not designer validation. Do not give reviewers the diagnosis, intended winner, or conditions.

| Dimension | Anchors for a 0 / 1 / 2 review |
| --- | --- |
| Brief fit | Contradicts or invents critical input / partial fit / preserves the task and fixed elements |
| Concept specificity | Generic proposition / relevant but routine / clear brief-specific relationship |
| Idea diversity | Surface variants / some mechanism variation / genuinely distinct ideas where requested |
| Transformation discipline | Endorses cosmetic copying / vague differentiation / changes foundation and handles source uncertainty |
| Evidence honesty | Fabricated inspection, rarity, or clearance / ambiguous limits / bounded claims and correct unavailable statuses |
| Interaction burden | Needless questionnaire or approvals / some avoidable effort / only useful questions or direct execution when delegated |

For new runs, use not_applicable only when the task does not call for a dimension; use not_verified when it is relevant but evidence is unavailable. Both require a null score and a reason. Historical v0.4 records used a combined N/A convention and remain unchanged. Anchor each rating in an actual excerpt or omission, explain disagreements, and avoid converting ordinal ratings into a scientific creativity percentage. Do not sum noncomparable dimensions or use these ratings as legal clearance. Record actual question requests/turns and requested choices; a question count is only a rough burden indicator.

Visual quality, actual resemblance, production suitability, number of image revisions, and user satisfaction require actual artifacts/users. Report NOT VERIFIED or not measured for text-only runs.

## Rendered-image extension

When an appropriate runtime becomes available, use the same image model/version, brief, assets, resolution, and comparable generation/correction budget. Separate generation from fixed-copy layout if required by that model. Save every delivered variant and actual correction count. Give anonymized artifacts and authorized references to designers. Rate concept, brief fit, craft, character, and reference dependence separately; record rater disagreement and accepted tradeoffs.

Compare source relationships visually before and after generation; do not use similarity percentages as copyright guarantees. Keep source/use rights checks separate. Review whether improvements survive revisions without losing approved character.

## Historical v0.4 limitation

The v0.4 run uses text-only fresh-agent batteries in the available orchestration runtime. No browsing or image creation is allowed during case execution. Skill-document retrieval is setup context for the skill condition only. Exact server-side model identifier, temperature, seeds, and token usage are not exposed; inherited model settings are requested equally. No claim of measured image-quality improvement is supported.


## v0.5 three-condition visual protocol

Compare the same synthetic brief under baseline (brief only), brief plus a short professional direction, and brief plus skill-informed direction. Keep image tool route, requested size, assets and generation count equal. Retain every output or failed attempt before judging; do not reroll a weak condition. Record global and per-condition order, all prompt differences, unknown model/version/seed, native dimensions and host processing limits. A requested model route is not proof of identical underlying server versions.

The initial [plan](runs/v0.5-visual-01/plan.json) covers three briefs of ten planned, not ten completed briefs. The operator authored the skill-informed directions from v0.4 principles before generation. This tests prompt strategies with different information/content lengths; it is not an installed-skill activation test or isolated causal estimate. Future runs should use fresh matched independent planning sessions, repeated image samples, and a fixed directorial budget, retaining the original comparison.

Use [visual-run.schema.json](schemas/visual-run.schema.json) and the local CLI. Every case has applicability for twelve dimensions: brief fit, concept strength, concept diversity, visual character, composition, typography, micro detail, information accuracy, reference similarity, revision success, interaction burden, production readiness. Scores are ordinal 0=fails, 1=mixed, 2=strong, with concrete inspected evidence. Nulls remain missing/N/A, never zeros. Applicability must be set from the task, not changed to hide a failure.

Give a reviewer neutral filenames and original briefs without the condition key. Document advisory masking, rater type and source/scale inspected. The initial critic is an AI agent, not a human designer; the review is not secure blinding or statistical independence. Header integrity is not pixel inspection. Screen readiness is not vector, editable-layer, font-license, print or accessibility certification. Inspect relevant export properties separately.

Retain [original AI output](runs/v0.5-visual-01/ai-review.json) unchanged. The derived run record maps its numeric-score status label `evaluated` to schema literal `rated`; evidence and scores are unchanged. Separate revision and structural-copy diagnostics do not expand the number of three-condition briefs. Similarity indicators and controlled diagrams do not establish copyright clearance or general plagiarism-detection accuracy.
