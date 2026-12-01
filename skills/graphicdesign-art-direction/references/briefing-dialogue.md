# Iterative briefing and direction selection

## Contents

- Start from the user's words
- Present useful choices in chat
- Learn from selection and rejection
- Decide when to generate
- Example dialogue

## Start from the user's words

Use this loop for a simple brief plus assets, an unclear style request, or dissatisfaction with prior results. Treat the user as a creative partner who may recognize preferences before they can name them.

Extract known facts and inspect supplied elements. Ask one focused question, or at most two related questions, when essentials are missing: what is being communicated, who should care, and where will it appear? Do not begin with a lengthy questionnaire about fonts, color codes, and production settings. Identify the next uncertainty whose answer will change the design most.

Keep a compact project-local preference record:

| Field | Record |
| --- | --- |
| Brief version | Current purpose, audience, message, assets, medium, exact copy |
| Fixed constraints | User requirements; never silently replace them |
| Preference evidence | What the user actually selected or said, with option/reference ID |
| Accepted traits | Observable properties such as sparse type, flat color, angular lettering |
| Rejected traits | Specific dislikes; scope them to this task and reference |
| Open dimensions | Questions still affecting the result |
| Status | Exploring / Refining / Ready / Rendering / Auditing / Revising |

Do not store this record beyond the project without authorization. Keep confirmed preferences separate from interpretations; do not fabricate confidence percentages.

## Present useful choices in chat

Prepare three options by default; use two if that is enough to resolve the uncertainty. Vary meaningful axes such as concept, composition, type voice, density, and image language. Start with broad directions, then hold selected traits constant while comparing remaining questions. Do not change every variable during fine refinement.

Prefer existing user-supplied examples, authorized accessible reference collections, or current research matching the brief. The SampleLearn collection is supplementary, not a closed style menu. If its source images are unavailable, use its written lessons as lessons; never pretend the notes provide viewable original images. Search outside its genres when the new task calls for it. Use the reference-learning and trend protocols.

When supported, show a compact set of actual inspected reference images directly in chat with option IDs, short captions, creator/source links when known, and a sentence naming exactly what to borrow and what not to transfer. Make each choice distinguishable on a phone. Use the host's supported image/gallery or selection UI; do not invent working buttons or image attachments. A bare source link is not an in-chat visual preview.

Label each item accurately: an external reference, user reference, original exploratory sketch, or text-only direction. Do not claim human authorship without evidence. Do not generate the requested design while presenting this menu. If creating original exploratory thumbnails would spend image-generation resources, do that only when exploratory image creation is authorized; otherwise use accessible references or text directions.

If visual previews or browsing are unavailable, say so briefly and provide concrete text-only direction cards. Do not imply the user has seen an image. Never invent an image URL, source, or thumbnail. Follow stricter host tool and attribution rules when applicable.

Use this compact card structure:

- **A — Short direction name.** Idea; composition; type/image language; palette roles; intended mood. Reference preview and source if actually available. What this option tests.
- **B — A meaningfully different direction.** Same fields.
- **C — Another relevant direction.** Same fields.
- **D — Tidak ada yang cocok.** Offer to describe the mismatch or give a reference of their own.

Ask which direction is closest, with an optional short reason. Allow “A's layout with B's lettering”; a preference may concern one attribute only. Do not require the user to accept a complete reference, copy a layout, or learn design jargon.

## Learn from selection and rejection

After a choice, reflect the concrete traits understood and refine only what remains uncertain. “A” can resolve the broad direction without settling exact fonts or every ornament. Use focused comparisons only when those decisions materially affect the outcome.

For “none,” do not render, select the least rejected option, or relabel the same cards. Ask what feels wrong using one manageable set of dimensions: too busy/quiet, too realistic/illustrative, too formal/playful, wrong colors, weak concept, or something else. Accept plain-language replies and user-provided references. If the user gives a reason directly, use it without repeating the question.

Update constraints and explain the actual change in the next proposals. For example, “too game-like” may require changing lettering, subject treatment, framing, and sales language; merely recoloring an esports composition will not solve it. Keep original requirements such as an energetic tone unless the user changes them.

After two rejected rounds, change the way you discover preferences: compare a single dimension with two contrasting references, invite a liked/disliked example, or offer a fresh concept based on the message. This is a process heuristic, not a research-proven optimum. Do not impose a forced choice or claim understanding because a round limit was reached. Wait for the user to answer instead of creating an autonomous endless search loop.

Handle contradictions explicitly and locally. If the user likes an ornate reference but asks for no decoration, clarify which part they like; do not silently discard either statement. User changes supersede earlier preferences and should increment the brief version.

## Decide when to generate

Generate when the central message, required elements/copy, intended medium, direction, and material exclusions are sufficiently clear, and the user has selected a direction or delegated that choice. Exact font families or pixel measurements need not be settled for a concept image if reasonable decisions can be made within the brief.

Show a short synthesis: objective, visual direction, protected elements, and avoidances. If the user has clearly chosen and generation is already requested, continue without asking for an extra yes/no. If essential unknowns remain, ask only about those. An exploratory request for options or reference images does not authorize silently moving to the final render.

Record any assumptions. Treat silence, absence of a response, “none,” or inability to display images as unresolved, not consent. If the user says “pilihkan saja, langsung generate,” follow that delegation and state the chosen direction concisely.

After rendering, audit both brief fit and actual visual craft. If the user rejects the result, distinguish a direction mismatch from an execution defect: reopen direction selection for the former and make a targeted correction for the latter. Do not demand that a user accept an image because its technical checklist passed.

## Example dialogue

User: “Poster kopi, ada foto gelas ini. Biar menarik.”

AI: “Ini untuk promosi menu atau pengenalan kedai? Sambil itu, aku siapkan tiga arah.”

Possible text-only cards when previews are unavailable:

- A: an intimate morning scene, close crop of the cup, warm quiet palette, small editorial type.
- B: a playful graphic composition using the cup's circular silhouette, flat color, expressive display lettering.
- C: a product-led announcement with a strong cup silhouette, clear offer area, and restrained high contrast.
- D: none fits.

User: “Ga ada. Aku mau lokal, kayak warung, tapi jangan vintage.”

AI: “Berarti arah lokal yang masa kini; hindari sepia dan nostalgia. Lebih dekat ke tulisan papan warung yang ekspresif, atau suasana orang ngopi?”

The next round must reflect that answer and retain the supplied cup. Do not infer a specific region, invent a discount, or claim to have shown photographs when these were only written cards.
