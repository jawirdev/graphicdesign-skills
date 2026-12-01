# Independent system review

Review scope: current v0.5 working candidate against v0.4 commit `0bfa5f8484b0608b696b84a1b068a3ec72f945d4`. This is a separate AI source/validation review, not independent designer validation or a new visual score. No implementation or skill documentation was edited by this reviewer.

## Findings

No release-blocking defect was reproduced in the inspected candidate. Core routing, optional host metadata, malformed JSON-shaped input guards, explicit applicability/status separation, three-condition controls, revision-cycle rejection, and artifact checksum/dimension/MIME/path checks are materially stronger than the archival validator. The core remains provider-neutral and task-loaded. Reference-transformation guidance distinguishes common principles, distinctive relationships, asset rights, observed similarity, and legal clearance without percentage-change guarantees.

Three low-priority edge cases were reproduced:

1. **False heading pass for non-anchor `name` attributes.** Adding a Markdown file containing `<input name="foo">` followed by `[bad](#foo)` passes repository validation. `parsedMarkdown` currently accepts `name` on any HTML tag, although a named input does not create a legacy document anchor. Restrict legacy `name` handling to anchor elements; retain `id` support on elements. No current repository link depends on this behavior.
2. **False link failure for encoded filename delimiters.** A real path-to-content entry `encoded#name.md` with a link `[target](encoded%23name.md)` fails as broken. Decoding the entire href before splitting its fragment mistakes the filename's encoded hash for a fragment delimiter. Split URL components before decoding them. No current repository filename requires this case.
3. **Whitespace-only applicability reasons accepted.** `const r = completeReview(visualRun()); r.cases[0].applicability.brief_fit.reason = ' '; validateVisualRun(r).ok` returns true. The schema uses `minLength: 1`; rating evidence receives an additional trim check. Apply equivalent meaningful-string checks to required reason fields. Current run reasons contain meaningful text.

These are validation completeness issues, not evidence that the retained benchmark outcomes are false. They do not expose a filesystem escape. If fixed after this review, retain regression tests and rerun the suite.

## Evidence and boundaries

At the initial review snapshot, `npm test` passed all 48 Node tests and `npm run validate` passed the repository plus the archived text run and current visual run. The original 18 checks were exercised by the suite against the exact v0.4 git tree. Actual artifact checksums and image header properties were checked by the CLI. Temporary documentation changes by the main author can make intermediate repository validation fail; the final candidate requires another validation pass.

The visual record retains three executed briefs and nine initial outputs under baseline, professional, and skill conditions. Its plan retains ten intended briefs but separates seven unexecuted categories. Skill-condition prompts contain operator-authored concept/direction additions; this is a prompt-strategy comparison, not a randomized test of autonomous skill installation or a causal skill-effect estimate. The model version and seed remain unknown; requested equal controls do not prove identical server configuration. Requested dimensions are 1024×1024 while retained files are 1254×1254; the actual manifest preserves this distinction. The AI review is advisory masking and explicitly limits production scores to observed raster/screen properties.

The revision diagnostic is separate from the nine initial ratings and reports perceptual preservation together with widespread small pixel differences. The structural-similarity diagnostic uses project-authored geometric fixtures and cannot establish third-party originality, plagiarism detection, or legal safety. The synthetic multi-turn text chronology supports only its recorded conversation and does not measure real-user burden or satisfaction.

Remaining scope gaps are repeated runs, independent human designer judgments, real user outcomes, full export/vector verification, precise font/editable structure, hosted CI execution, agent-platform installation, additional planned domains, and exhaustive similarity/rights review. These are unperformed validations rather than implementation defects.

The integrity adapter verifies consistency between a manifest and local bytes; it cannot establish authorship, whether a prompt was really used, whether condition labels are truthful, or whether an AI's visual evidence is correct. Header inspection is explicitly not full pixel decoding. Repository auto-discovery intentionally recognizes known record modes; explicitly select a record with `--run` to validate an unrecognized/malformed candidate rather than interpreting discovery as exhaustive schema classification.

## Resolution and final-candidate recheck

The implementation author corrected all three edge cases after this review. Original findings above remain as the review history, not current unresolved defects. New regression cases verify that an input `name` is not an anchor while `a[name]` and element IDs are; encoded URL delimiters remain literal filename characters; and whitespace-only applicability explanations fail. An additional regression prevents unknown text schema versions from silently inheriting archival semantics.

Rechecked README, ARCHITECTURE, ROADMAP, CHANGELOG, RESULTS, INSTALLATION and CONTRIBUTING after their v0.5 updates. They now distinguish nine initial outputs from the separate tenth edit, three executed briefs from ten planned categories, operator-authored prompt treatment from installation efficacy, unknown model/seed from proven configuration equality, raster inspection from editable/print verification, AI masking from human independence, and local validation from remote CI. They preserve the absence of a repository reuse license and make no plagiarism-clearance or universal compatibility claim. No additional material claim conflict was found.

Ran `npm run check` on the updated candidate under Node v24.22.3: all 52 tests passed, followed by repository validation and both discovered run records passing. Warnings remain for the unresolved reuse license, archival applicability limits, unknown exact model and unavailable seeds. Hosted CI and other Node/OS combinations were not executed by this reviewer. No release-blocking issue remains from this source/system review.
