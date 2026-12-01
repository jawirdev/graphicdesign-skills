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
