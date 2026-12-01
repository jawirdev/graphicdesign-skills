# Visual audit and correction

## Establish evidence

Identify the exact artifact and revision inspected. Use the rendered image or exported file. Check at intended use size, small preview, and native detail where possible. Inspect all delivered variants. Record unavailable views or tools.

Use locations such as “lower-right CTA”; use measured coordinates only when supported. Record the visible defect, its effect on the brief, and the smallest useful correction. Do not replace evidence with adjectives such as “premium” or “human.”

## Check three scales

| Scale | Questions | Evidence |
| --- | --- | --- |
| Small preview | Does the main subject/message register? Is the focal point clear? | First visible element and competing elements |
| Intended use | Is copy readable? Do hierarchy, crop, emotion, and brand fit? | Actual text or conflicting spatial relationship |
| Native detail | Are edges, masks, anatomy, spacing, and letterforms sound? | Region and visible defect; measurement only when supported |

Inspect production properties in the actual export separately. A preview cannot establish vector editability, color profile, bleed, or file integrity.

## Select checks by applicability

Choose checks from the brief, medium, actual artifact, and approved expressive decisions. Record applicability before judging quality. `N/A` means a check is irrelevant, with a reason; it is not a pass. An applicable check lacking evidence is `NOT VERIFIED`. A missing required element is a defect, not a reason to declare its check inapplicable.

| Trigger | Inspect when applicable | Counterexample / boundary |
| --- | --- | --- |
| Required copy or expressive type | Actual spelling/numbers, line grouping, counters, spacing, baseline, readability at use size | Raster letters do not establish an installed font, license, or editable text |
| Competing or touching forms | Visual mass, reading path, local contrast, tangencies, crop, negative-space relationships | Deliberate overlap or edge tension can support the message; do not impose equal margins |
| Linework or geometric language | Stroke roles, joins, endings, curves, silhouette, consistency within the chosen language | Intentional varied strokes need not be uniform |
| Composited or dimensional imagery | Edge halos, clipping, scale, perspective, contact, light/shadow/material consistency where that logic applies | Flat vector or surreal work need not obey photographic lighting; inspect its own rules |
| Delivery specification | Actual dimensions, format, transparency, resolution and relevant print/export properties | A clean preview cannot prove bleed, profile, layers, or vector paths |

Use native-detail inspection on high-risk regions such as mandatory copy, complex overlaps, cutout boundaries, and small essential symbols. Record which regions and scales were available; sampled inspection cannot support an “every pixel checked” claim. A surface that looks smooth is not evidence of correct geometry or production readiness.

## Prioritize findings

| Severity | Examples | Action |
| --- | --- | --- |
| Blocker | Incorrect mandatory copy, missing required logo, misleading product structure, wrong required dimensions, unreadable main message, serious unintended anatomy defect | Correct before final or label draft |
| Major | Competing focal points, unsuitable tone, awkward crop, weak secondary readability, compositing seams | Correct or record the user's explicit acceptance of the tradeoff |
| Minor | Small optical spacing issue or nonessential texture inconsistency | Fix when feasible; disclose if materially relevant |

Do not fail a style merely for being symmetrical, clean, illustrative, maximalist, or deliberately artificial. Audit against the brief and internal logic. Do not invent numeric humanity scores or claim an audit proves human authorship.

Before correcting expressive departures, record the protected decisions: deliberate crop, skew, rough line, limited palette, selective blur, texture, or letterform variation. Evaluate each departure through its communication benefit, readability cost, and supporting visual logic. Author intent is an inference unless supplied. Keep the character when fixing the actual defect; never equate uniform sharpness or strict alignment with quality across all genres. Judge a miniature portfolio tile separately from the standalone design when the latter is unavailable.

## Report status

- `PASS`: relevant checks ran on the identified artifact; no blockers or unaccepted majors remain. Record any major tradeoff explicitly accepted by the user as a limitation.
- `REVISE`: an observed blocker or unaccepted major remains; specify the correction.
- `NOT VERIFIED`: a required check could not run; name the missing evidence or capability. Do not mark the whole result PASS while required checks remain unverified.

Keep per-check statuses when capabilities differ. A visually inspected image may still have unverified production properties. A passing brief review cannot establish a visual pass.

Keep operational statuses separate from benchmark ratings. A benchmark may use `rated`, `not_applicable`, or `not_verified` to describe evidence availability; `rated` is not a quality pass. Never fill an unobserved dimension with a favorable score. Compare actual images for visual findings, source files for editability, and supplied requirements for compliance.

## Correct and recheck

1. Preserve approved parts and fix the highest-severity issue first.
2. Make the smallest meaningful edit, avoiding unrelated changes.
3. Inspect the revised artifact; confirm the fix and check regressions in copy, identity, palette, crop, anatomy, and layout.
4. Repeat within the agreed limit, defaulting to two targeted correction passes.
5. If quality remains inadequate, explain the issue and provide a draft or concrete next step. Do not hide failure or generate indefinitely.

Some host tools display images immediately. Audit after render when possible and identify corrections before calling the work final. If host rules prevent follow-up inspection or editing, report that limitation honestly.

For precise edits, use the revision contract in [work-records.md](work-records.md). If a generator cannot reliably preserve protected content or exact copy, use available layout/compositing tools or provide a concrete manual handoff. A corrected prompt, proposed coordinate, or requested lock is a plan until the resulting artifact is inspected.

## Critic pass: idea, character, and reference dependence

Use separate findings for brief fit, strength of the proposition, audience relevance, expressive character, hierarchy, typography, color, detail consistency, use suitability, and originality. Run [originality-ethics.md](originality-ethics.md) before generation and again on the actual candidate afterward.

Translate “generic” into an observed issue: interchangeable message, stock metaphor with no brief-specific relationship, repeated composition across candidates, decorative competition with the focal point, or incoherent treatment. These are diagnostic questions, not automatic failures for a genre or effect. Do not accuse an image of being AI-made from those traits.

Apply an element-role test: what does this part communicate, organize, direct, distinguish, or intentionally contribute to atmosphere? Atmosphere can be a valid role. Remove or subordinate an element only when it causes a specific problem; preserve expressive complexity that works.

For a weak concept, revisit the creative mechanism before adding polish. For an execution defect, keep the approved concept and fix the affected region. Separate aesthetic rejection from factual/technical failure. Ask the user about direction only when needed to resolve the former.

In each correction record the protected properties, changed properties, reason, inspected revision, and regressions. Required rechecks include exact copy, user-fixed identity/palette, composition character, and source resemblance. A correction plan is not proof of a corrected image.

If the image is unavailable, offer a conditional diagnosis based on the user's description and say which checks cannot run. Do not turn a text description into a visual PASS. No amount of self-review establishes absolute originality or complete legal clearance.

When no artifact is available, do not invent its present geometry. For example, preserve the approved symmetric system without asserting that the date is already centered; describe the placement conditionally. Keep the user-facing caveat proportionate to the actual request. Retain comprehensive checks in working records, but do not enumerate unrelated unverified topics as if the user had raised them.
