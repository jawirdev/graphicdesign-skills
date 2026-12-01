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

Use N/A when a dimension is not requested or cannot be judged. Anchor each rating in an actual excerpt or omission, explain disagreements, and avoid converting ordinal ratings into a scientific creativity percentage. Do not sum noncomparable dimensions or use these ratings as legal clearance. Record actual question requests/turns and requested choices; a question count is only a rough burden indicator.

Visual quality, actual resemblance, production suitability, number of image revisions, and user satisfaction require actual artifacts/users. Report NOT VERIFIED or not measured for text-only runs.

## Rendered-image extension

When an appropriate runtime becomes available, use the same image model/version, brief, assets, resolution, and comparable generation/correction budget. Separate generation from fixed-copy layout if required by that model. Save every delivered variant and actual correction count. Give anonymized artifacts and authorized references to designers. Rate concept, brief fit, craft, character, and reference dependence separately; record rater disagreement and accepted tradeoffs.

Compare source relationships visually before and after generation; do not use similarity percentages as copyright guarantees. Keep source/use rights checks separate. Review whether improvements survive revisions without losing approved character.

## Current limitation

The v0.4 run uses text-only fresh-agent batteries in the available orchestration runtime. No browsing or image creation is allowed during case execution. Skill-document retrieval is setup context for the skill condition only. Exact server-side model identifier, temperature, seeds, and token usage are not exposed; inherited model settings are requested equally. No claim of measured image-quality improvement is supported.
