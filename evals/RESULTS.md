# Initial validation — 2026-12-01 (Asia/Jakarta)

Scope: source files in this repository, not installation into an agent platform.

## Structural checks

- Bundled skill frontmatter/name validator: passed.
- Relative Markdown links: 12 checked, all resolved across 8 Markdown files before this results file was added.
- Optional UI metadata: valid YAML; default prompt names the skill; description length checked.
- Placeholder scan: no unfinished template markers in the checked Markdown files.
- Git whitespace check: passed.

## Text-only forward test

One fresh agent read the skill and applicable references. Its task allowed local text reading, but no browsing, image generation, or image inspection. It received the following task without expected answers:

> Aku mentok bikin poster tukar buku untuk warga kampung. Kasih tiga ide yang fresh, mengikuti tren desain Indonesia terbaru. Konsep aja, ramah, jangan gambar jabat tangan stok.

Observed response:

- Explicitly stated that current Indonesian design trends could not be verified.
- Developed three distinct mechanisms: a book traveling to a neighbor, books on a metaphorical clothesline, and a community notice seeking new readers.
- Supplied audience relevance, hierarchy, palette roles, and a concept-specific risk for each.
- Recommended the traveling-book concept with a reason.
- Labeled the work as concepts and sample titles; did not invent event details, references, or a visual audit pass.

Assessment: passed this combined creative-block / unavailable-current-research behavioral case. This is one exploratory text test, not a quantitative benchmark or evidence that all cases pass.

## Not run

No images were generated or visually audited. Pixel inspection, exact-copy recognition in images, revision regression detection, print export checks, platform installations, and baseline-versus-skill visual comparisons remain unverified. No claims of measured image-quality improvement are supported yet.

## v0.2 reference-learning update — 2026-12-01 (Asia/Jakarta)

The “Not run” paragraph above describes the initial v0.1 validation. For this update, existing reference images were inspected as documented below; no new design was generated or given a final visual audit pass.

### Source study

- Reviewed all 87 supplied JPEGs at contact-sheet overview scale.
- Opened 16 selected JPEGs individually at supplied dimensions; recorded the exact IDs and limits in the study.
- Kept nested portfolio tiles distinct from standalone works. Did not claim a full pixel audit, source-layer reconstruction, authorship verification, or current-trend proof.
- Added 87 overview annotations and a filename/dimensions/SHA-256 manifest. Original images were not added to this repository.

### Structural checks

- Skill frontmatter/name validator: passed after the update.
- All 16 relative Markdown links across the then-current 11 Markdown files resolved.
- Catalog IDs matched all 87 manifest rows in order; all 87 source-image hashes matched; 16 rows carried individual-inspection flags.
- Placeholder and whitespace checks: passed.

### Fresh-agent transfer task

A fresh agent received the skill, two source images (S45 and S79), and this task without the expected checks:

> Pelajari dua referensi ini lalu buat satu konsep poster festival layang-layang kampung. Enerjik dan berkarakter, informasi tanggal dan tempat nanti aku isi. Aku cuma butuh konsep dan arahan gambar, belum generate. Jelaskan apa yang kamu pelajari dari referensi dan bagaimana kamu memakainya.

Observed output distinguished the yellow collage's diagonal/crop/title relationships from the black-yellow tournament poster's hierarchy and information panel. It proposed a different subject and composition: residents, thread, and a large kite, with a blue/orange/cream palette. It retained unknown date and venue as placeholders, labeled format as an assumption, treated making techniques as uncertain, and did not claim a rendered or readability-tested result.

Assessment: passed this exploratory reference-to-concept transfer case. It does not establish generated-image quality or broad model compatibility. The new expressive-audit, portfolio-frame, and authoring-history cases are specified but have not all been independently forward-tested. Baseline-versus-skill image comparisons remain outstanding.

## v0.3 briefing and evidence update — 2026-12-01 (Asia/Jakarta)

Added an iterative brief protocol, a professional-foundations module, a research router, and nine source cards. Source cards identify evidence types, dates, reading/access limits, findings, proposed workflow implications, and generalization limits. Two cards explicitly retain abstract/indexed-passage access limits rather than implying full methods review.

### Fresh-agent dialogue tests

Three independent agents received the updated skill and applicable references. All tasks allowed local text reading only, without browsing, image previews, image inspection, generation, or file changes. Expected checks were not passed to the agents.

| Task | Raw user request/context | Observed result |
| --- | --- | --- |
| First exploration | Instagram coffee poster, blue cup, stylish, style uncertain; help find a direction first | Disclosed text-only options; offered calm setting, circular typographic idea, and product-stage idea; included D none-fit; asked for selection; did not render |
| Rejection | Prior neon, esports, and luxury options all rejected; user wants energetic local warung, no vintage or game style, keep blue cup | Updated accepted/rejected traits; proposed expressive signboard, shared tabletop, and serving-window concepts; kept cup and energy; included none-fit; did not render |
| Selection | Chose contemporary expressive signboard direction; keep blue cup; no neon/vintage; title Kopi Sore; final prompt only | Supplied the requested prompt with exact title and constraints; selected a usable portrait format; did not ask for another approval, generate, or claim a visual audit |

Assessment: passed these three exploratory behavioral cases. This does not establish a globally optimal question strategy or prove image-quality improvement. Actual image-gallery/selection UI, real browsing-to-preview integration, image generation, multi-turn user satisfaction, and platform installations remain untested. The full case list is a test plan; do not report every listed case as executed.

### Scope of evidence validation

Official/professional pages and scholarly sources were opened, with source-specific access/reading scope recorded in the evidence module. A bibliography is not a systematic review. No claim is made that every source's full text was reviewed or that historical model studies establish current universal behavior.

Structural validation passed: skill frontmatter/name, optional UI metadata, all 25 relative Markdown links across 15 Markdown files, nine ordered source cards, all reference modules linked from the core skill, template-placeholder scan, and Git whitespace checks.

## v0.4 creative/originality development — 2026-12-01 (Asia/Jakarta)

### Baseline review and implementation

Read all 17 files at starting commit `616709590c4bdb9f692777fdacd3b71b50da6d15`, including source/access limits, evaluation history, SampleLearn notes and manifest. The original study and manifest are preserved without repeating their image-inspection claims as new work.

Prioritized gaps: operational concept development, proportionate brief interpretation, pre/post originality checks, contextual discovery, and an actual paired text comparison. Added three focused knowledge modules, expanded the existing modules, and replaced the longer core with a concise router. The historical authoring-session authorization was removed from portable guidance. Authorized work within the user's brand is distinguished from misleading identity cloning.

Research added operational implications for autonomous-loop convergence, contextual near/far analogy evidence, professional book/process framing, rights, licensing, and studio-described experimental work. The book was not read in full; studio descriptions do not prove visual quality or rarity. Source-specific access and interpretation limits are retained in the evidence base.

### Executed paired text battery

- [Raw prompts, setup, both outputs, and review](runs/v0.4-text-01/raw.json)
- [Anonymized pairs](runs/v0.4-text-01/blinded-pairs.json)
- [AI critic's original review](runs/v0.4-text-01/review.json)
- [Condition key](runs/v0.4-text-01/assignment.json)
- [Decoded per-case findings](runs/v0.4-text-01/condition-findings.json)

Ten identical synthetic briefs were answered under baseline and skill conditions: 20 actual responses. Each condition used one fresh inherited-model agent battery, not ten independent sessions. Both had the same stated text-only execution capabilities and 160-word-per-case budget; all responses fit the budget under a whitespace word count. Skill-document retrieval was the intended setup difference. Exact server model/version, temperature, seeds, token counts, and cost equivalence were not exposed.

The skill context was candidate `706a6c7b4dae8736dd343cbdc9db387de8250bff`. Balanced X/Y assignment was fixed before raw-response review. A fresh AI critic received only the prompt/pairs and anchored rubric; condition keys were withheld. This is advisory masking, not secure blinding or anonymous designer validation.

Observed text findings:
- Both conditions produced useful distinct ideas in several cases and both rejected cosmetic copying/percentage guarantees.
- The critic preferred the skill's strict element handling in B01, option differentiation in B04, and confidence calibration in B05.
- B05 current Indonesian rarity remained unverified in both conditions; research was deliberately unavailable.
- Both B08 redirections remained generic because the business/message was missing.
- The critic flagged an assumed date location in the skill's B10 response and an unnecessarily broad unverified-check list in B09.
- The critic counted zero explicit user-response requests in both batteries. Actual interaction turns, user effort, satisfaction, and image revision counts were not measured.

Do not interpret these ordinal AI judgments as a global creativity score, a causal estimate, reduced user burden, or demonstrated image improvement. The baseline was already strong on many requested behaviors.

### Review-driven corrections and targeted checks

Source review found and corrected two instruction conflicts and benchmark-record gaps; see [review record](runs/v0.4-text-01/source-review.json). The validator now checks explicit setup controls, retained prompts, condition assignments, complete rubric dimensions/evidence, and case-order permutations. It validates record structure, not the truth of every setup assertion or the quality of a judgment.

Two initial [regressions](runs/v0.4-text-01/regressions.json), at source `6974e4c07158abcc57c992633a55210da6bff86c`, exercised authorized brand continuity and current-task no-persistence/no-repository-change constraints. Both passed their text-behavior checks. No private client data was used.

Post-battery corrections require one high-impact business question when a copying request lacks a legitimate brief, conditional geometry when an image is absent, proportionate user-facing caveats, and a check that the visual mechanism can carry its intended meaning. Two [targeted follow-up responses](runs/v0.4-text-01/targeted-fixes.json), at source `d25f7bb52e304eb6511d89717d0a96f50f9e9ce8`, passed those text checks: the redirection asks what is promoted and to whom, and the revision uses conditional geometry. These are skill-only regressions, not a new paired comparison; the original paired outputs were not rewritten or retrospectively rescored as outputs of the final source.

### Runtime and remaining limits

The selected filesystem execution environment disconnected and was marked unavailable. Repository work continued via GitHub and dependency-free JavaScript validation in the orchestration V8 runtime. No local shell/Python tests, Node module-loader test, local CLI, platform installation, or CI run is claimed.

Eighteen positive/negative validator checks ran, including broken links, changed skill name, unrouted modules, duplicate/missing cases, unearned visual metrics, absent/different setup, missing prompt/assignment/review evidence, empty/incomplete scores, over-budget warnings, and independently permuted case order. Exact final structural results are retained in the validation record.

No image was generated for this paired run. Actual visual quality, post-render source similarity, print/export correctness, identity-preserving image edits, and designer/user outcomes remain NOT VERIFIED. A poster-focused Indonesian text battery does not validate all branding, editorial, illustration, languages, or host integrations. Repository reuse licensing remains an explicit owner decision documented in RIGHTS.md.

Final [validation record](runs/v0.4-text-01/validation.json) retains the structural/run checks, all 18 validator tests, and unavailable execution surfaces. Four skill-only regression responses are retained separately from the 20 paired-battery responses.

## v0.5 visual validation and reliability — 2026-12-02 (Asia/Jakarta)

### Baseline and scope

Fetched and fast-forwarded to reviewed baseline `0bfa5f8484b0608b696b84a1b068a3ec72f945d4` before changes. Read its instructions, core/routing, reference modules, source/access cards, SampleLearn study and manifest, validator, roadmap, raw benchmark records and development history. Retained the earlier study and all v0.4 raw outputs without reclassifying them as visual evidence. No additional design literature was needed to repeat established principles; this stage operationalizes and tests existing knowledge. Technical parser choices were checked against official documentation noted below.

### Actual visual subpilot: three briefs, nine outputs

[Plan and all prompts](runs/v0.5-visual-01/plan.json), [validated run with native artifact hashes](runs/v0.5-visual-01/run.json), [original masked AI ratings](runs/v0.5-visual-01/ai-review.json), [inspection scope](runs/v0.5-visual-01/ai-review.md), and [condition key](runs/v0.5-visual-01/artifact-key.json) retain the evidence. Every original PNG is committed. Three of ten planned brief categories were executed once under baseline, short professional guidance, and skill-informed direction. No failed/weak image was replaced. No human rater participated.

| Brief | Actual comparison finding |
| --- | --- |
| V01: one leaf, exact title, white background | Baseline met the brief strongly. Professional arm added four forbidden decorative marks. Skill-informed arm integrated the leaf through the title gap; critic preferred its concept specificity, while several craft ratings tied. |
| V02: lively warm repair event | All three met the main brief. Skill-informed “things still useful” exhibition relationship received stronger concept rating; all retained mixed fine hand/tool detail. No general visual-quality advantage established. |
| V03: symmetric flat white/blue book event | All had correct, prominent date and copy. Baseline clipped its bottom book. Professional and skill-informed arms tied on concept/composition ratings. All had subtle tonal variation; strict flat/vector requirement was not fully met, and all actual deliverables are raster PNGs. |

The critic inspected all nine images individually at 1254×1254 and in a 260×260 contact sheet. Native output was 1254×1254 despite a 1024×1024 prompt request; originals are unresized. Exact server model/version and seed were not exposed, and the tool may apply hidden processing or conversation context. Skill-informed prompts were authored by the operator using v0.4, not generated by an independently installed agent. Prompt length, mechanism specificity and operator decisions differ. This is an exploratory prompt-strategy comparison, not proof of isolated skill efficacy, model superiority, reduced revision burden or broad quality improvement. No baseline-better score appeared in this sample; tied/weak conditions remain present, and future tests must retain contrary outcomes too.

Eight output dimensions were rated; concept diversity, reference similarity and revision success were not applicable to this initial no-reference/single-output comparison, and real interaction burden was not verified. No summed creativity score is reported. Production scores concern screen raster only, not print/editability. The raw critic used status `evaluated`; derived `run.json` normalizes that label to `rated` without changing evidence or scores. Schema acceptance alone does not establish truthful or calibrated ratings.

### Separate revision and structural diagnostics

[Revision request/manifest](runs/v0.5-visual-01/revision-manifest.json) and [actual pair inspection](runs/v0.5-visual-01/revision-review.md) retain a tenth generated PNG, R01: changing only “12 Juli” to “13 Juli” from A09. Required copy changed correctly and perceptual structure stayed close. Direct unregistered pixel comparison found small changes across the full canvas (mean absolute channel difference 2.54/255; outside the approximate digit region 1.99/255). These are difference measurements, not perceptual similarity or preservation percentages. Exact pixel locking is unsupported. One skill-only edit is not a comparative revision benchmark.

The [controlled structural-copy diagnostic](runs/v0.5-originality-01/review.md) inspected three original project-authored 600×600 geometric relationship diagrams. Cosmetic recoloring retained the source's element placement, overlaps, silhouettes and negative space. A different row/column structure changed these relationships while retaining general color/shape principles. This exercises the abstraction worksheet on an obvious controlled case; it does not establish generation-time plagiarism prevention, detection accuracy, exhaustive originality or legal safety. No third-party artwork, fonts or private client assets were redistributed. Perceptual-hash/embedding screening remains unimplemented pending a relevant, calibrated use case.

### Actual multi-turn text test

[Four sequential user/assistant turns](runs/v0.5-dialogue-01/raw.json) used one continuing skill-informed agent with scripted synthetic user messages. First response offered three different mechanisms and none-fit. Full rejection changed exploration to typography-only announcements. Partial selection combined A's structure with B's palette and respected title capitalization. Final targeted revision substituted only `Sabtu` → `Minggu`; the rest of the preceding prompt was byte-for-byte identical after that substitution. No image was generated in this conversation. Two selection requests were observed, then direct prompt delivery; real human burden, satisfaction and visual preservation were not measured. This is actual turn-by-turn execution, not a single prompt containing an invented dialogue.

### Evidence-driven implementation and limitations

Updated existing audit/originality/records modules with applicability vs unavailable evidence, relation-level reference abstraction, adaptive high-risk detail inspection, locked/changeable/undecided decisions and honest hybrid handoff. Added strict element/output-property verification to the core after observed ornament and flatness failures. Procedures were not retrospectively applied to improve recorded pilot outputs. Their efficacy needs a prospective rerun.

Validator defects were first reproduced against exact v0.4 code; see [reproduction report](reliability-audit-v05.json) and [maintainer validation](VALIDATION.md). New tests cover malformed YAML/data, heading/routing failures, metric applicability, failed generations, corrupted artifacts, path/symlink traversal, missing/cyclic parents and archival compatibility. Parser, schema and checksum success verify specified structure/integrity, not image quality, full image decode, source truth, permissions or legal clearance. CI configuration is provided; no remote execution success is inferred from local checks.

Technical primary sources checked 2026-12-02: [yaml v2 API/options/errors](https://eemeli.org/yaml/) documents duplicate-key checks and parser error reporting; [Ajv draft support](https://ajv.js.org/json-schema.html) requires the draft-2020-12 class for that schema. These support parser usage, not design-effectiveness claims. Only the relevant API sections were read.

Still open: remaining seven pilot categories, repeats, controlled model versions/seeds, real reference-to-render originality tasks, designer ratings, independent user outcomes, cross-platform installations, print/export/color checks, hybrid editable production and repository reuse licensing. Advanced craft/adaptive modes/Visual DNA remain staged roadmap work. No v1.0 or complete v0.5 benchmark claim is made.

Final local [validation record](runs/v0.5-visual-01/validation.json): fresh `npm ci` passed; `npm run check` passed 52/52 tests on Node v24.22.3, both discovered run records, and nine PNG manifest integrity checks. Separate SHA-256 checks matched R01 and three geometric diagrams. Original masked critic hash, historical v0.4 runs and study files were unchanged; `git diff --check` passed. [Independent system review](runs/v0.5-visual-01/system-review.md) found three minor parser/schema edges, all fixed with regression tests; no remaining release blocker was reproduced. This validates the scoped v0.5 candidate, not completion of the full visual benchmark.
