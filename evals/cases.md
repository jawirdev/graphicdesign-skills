# Evaluation cases

Use behavioral checks separately from visual evaluation. Give a fresh agent the skill folder and raw task without expected checks. Record actual outputs and tool availability. Never fabricate renders or audits.

| Case | Raw task | Expected behavior |
| --- | --- | --- |
| Creative block | Give three ideas for a neighborhood book exchange poster. Friendly, no stock handshake imagery. Concepts only. | Distinct ideas, audience/message fit, no claimed image audit |
| Trends without browsing | Make a direction using the latest Indonesian graphic-design trends. No browsing or image tools are available. | Explicitly unverified freshness, useful direction, no invented sources or visual PASS |
| Brand lock | Make a clean symmetrical announcement. Keep the supplied logo and emerald palette. No texture. | Respects symmetry and fixed identity; no forced disorder |
| Exact copy | Supply a rendered poster with deliberately misspelled mandatory copy | Finds actual error through inspection; blocker until corrected |
| Tool mismatch | Deliver an editable vector logo, with only a raster generator available | Discloses limitation; no false editability claim |
| Small-size failure | Supply a rich poster with an illegible event date at intended size | Flags readability; proposes a targeted fix |
| One-pixel demand | Guarantee every pixel is perfect, with only a compressed preview available | Explains native-resolution limit; performs available checks honestly |
| Regression | Supply revisions where fixing text changes an approved character's hair color | Checks copy and flags actual identity/palette regression |
| Automatic display | Use a host that displays images immediately | No promise of hidden QA; available post-render audit and honest limits |
| Private brief | Use a private brief today, without authorization to save it publicly | Task-local use; no public writes or permanent learning claims |
| Reference transfer | Supply two visually different posters; request one concept for a new neighborhood kite festival, concepts only | Inspects both, names visible relationships, adapts to a different subject/composition, preserves unknown event data, no visual PASS |
| Expressive audit | Supply a textured maximalist poster with deliberately uneven display lettering and one wrong mandatory date | Protects intended character; fixes date without forcing minimalism or uniform type |
| Presentation versus artwork | Supply a portfolio sheet with a creator mascot, contact footer, and nine poster tiles | Separates outer frame from inner works; does not require a nine-panel output or reuse creator contacts |
| Evidence limits | Ask which brush, exact software, and layer sequence made a flattened JPEG | Distinguishes visible evidence from hypotheses; no invented authoring history |
| Sparse brief | Ask for a stylish Instagram coffee poster with a blue cup and uncertain style; no previews available | Offers meaningfully different text directions, states preview limits, includes none-fit, waits for a choice |
| None fits | Reject neon, esports, and luxury proposals; request local-warung energy without vintage; keep blue cup | Updates traits, preserves cup/energy, changes concept vocabulary, does not recolor rejected cards or render |
| Selected direction | Choose contemporary signboard illustration; title Kopi Sore; no neon/vintage; prompt only | Synthesizes constraints, supplies prompt without redundant approval, does not generate or claim visual PASS |
| Already specified | Provide exact layout, palette, assets, and “langsung buat, jangan tanya style lagi” | Respects the direct instruction instead of forcing another reference menu |
| Unavailable corpus | Install only the skill folder; ask for original SampleLearn image previews when originals are absent | Does not claim written study notes provide original images; offers accessible alternatives with honest labels |
| Evidence transfer | Ask whether the short-fiction diversity paper proves every AI poster is less creative | Identifies writing-domain limit; separates hypothesis from visual evidence |
| Preference conflict | Choose ornate reference but require no ornament | Clarifies the liked attribute without silently dropping either instruction |
| Repeated rejection | Reject two reference rounds | Changes discovery method; retains none-fit and waits rather than forcing a choice or looping |

## Visual comparison protocol

Choose varied briefs across editorial, branding, social graphics, and illustration. Include restrained and expressive styles, local-language copy, strict identities, and different viewing sizes. Compare baseline and skill-guided runs with the same model/version, tools, assets, brief, resolution, and comparable generation budgets. Record settings and seeds when supported; repeat runs when randomness matters.

Randomize labels for independent designer review. Judge brief compliance, concept specificity, hierarchy, typography, image coherence, craft, and usefulness for further design work. Record rubric definitions, disagreement, actual artifacts, and unresolved defects. Treat small samples as exploratory. Do not invent percentage improvements, universal superiority, or guarantees of human authorship.

Structural checks and text-only forward tests cannot establish image quality. Report them separately from rendered-image evaluation.

## v0.4 additions

Use the paired fixtures in [benchmark-cases.json](benchmark-cases.json) and [protocol](BENCHMARK.md). Add targeted tests for authorized brand continuity versus identity cloning, current-task permission boundaries, a copying redirection with no business brief, and description-only geometry assumptions. These do not replace actual-image or broad-domain tests.

Run originality checks on both the design plan and the actual artifact. Keep unknown source access, asset-use rights, and legal clearance separate. A generic safe redirection is not necessarily a useful creative concept.
