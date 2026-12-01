# Local validation and record formats

Requires Node.js 22 or newer. The knowledge skill itself does not require Node or these packages; they are development/evaluation dependencies only. No repository license has been selected, so copying/redistribution remains subject to the owner's permission.

## Run locally

```sh
npm ci --ignore-scripts
npm test
npm run validate
node evals/cli.mjs --json
node evals/cli.mjs --run evals/runs/v0.4-text-01/raw.json --json
```

The CLI validates repository Markdown links and heading fragments, parsed YAML metadata when supplied (the OpenAI interface file is optional), JSON syntax, actual module links, and the benchmark dataset. It discovers visual records and legacy paired text records, then checks visual files against their manifests. Exit code 0 means the checked structure/integrity passed; 1 means validation findings; 2 means invocation/read failure. Warnings do not establish the missing property.

The source uses pinned `yaml`, `markdown-it`, `github-slugger`, `ajv`, and `image-size` dependencies, with an npm lockfile. YAML is parsed as YAML, links are parsed as Markdown, and a JSON Schema checks visual record shape. Heading fragments follow GitHub-style slugs including duplicate heading suffixes. External URLs are not fetched or certified by this checker.

## Historical compatibility

The v0.4 files under `runs/v0.4-text-01` are not rewritten. Run `node evals/probe-v04.mjs` to reproduce the limitations recorded in [the baseline audit](reliability-audit-v05.json) using the exact git revision. This reproduction and the original-test regression require git history (CI checks out full history). The original validator functions remain in `legacy-v04.mjs` so its 18 historical tests can still run with their original semantics. New validation guards malformed input and reports a warning that legacy null scores lack per-dimension applicability evidence. Passing legacy shape validation does not retrospectively verify those scores.

New text records may use `schema_version: "0.5"`, per-case applicability, per-label statuses, and explicit reasons for null scores. Visual records use the schema below; do not rename a text record visual merely to obtain a pass.

## Visual run v0.5

See [JSON Schema](schemas/visual-run.schema.json). Conditions are `baseline`, `professional`, and `skill`. Each executed case needs one retained output or failed attempt per condition. Cases planned but not executed can be retained as extra `planned_cases` metadata; keep them separate from executed `cases`.

A control contains `requested_model`, nullable `model_version` and `seed`, `requested_size`, `generation_budget`, `tools`, and `case_order`. Substantive settings must match; case orders can be independently permuted. Unknown model versions/seeds remain warnings, not verified comparability.

A generated artifact contains `id`, `case_id`, `condition`, `role`, `status`, exact `prompt`, project-relative `path`, lowercase SHA-256, actual width/height, and MIME. A failed attempt retains its prompt/error and has no invented path or checksum. Revisions identify their generated parent; cycles are rejected. References may use condition `shared` and role `reference`.

Every case states applicability and a reason for all twelve metrics. A completed review supplies every generated output/revision's scores, statuses, and evidence. Status `rated` requires an applicable metric and score 0, 1, or 2. `not_applicable` requires the case to declare the metric inapplicable; `not_verified` retains an applicable but unmeasured metric as null. Evidence explains the status; this is not an automated truth or art-quality judgment.

A rated `reference_similarity` requires case `reference_artifact_ids` pointing to actual generated/reference records in the same case. Text descriptions alone do not establish a visual source comparison. Review pending is valid as a retained manifest but explicitly does not establish image quality.

## File integrity and security boundaries

The filesystem adapter rejects absolute paths, parent traversal, backslashes/drive paths, and symlink components. It checks actual SHA-256 bytes, image header dimensions, and MIME against the manifest. Missing or altered files fail. Header inspection is not a full pixel decoder, a visual audit, a rights check, or plagiarism detection. SVG technical fixtures are not evidence of raster-generation quality.

Repository loading skips `.git`, `node_modules`, and coverage. The CLI does not follow symlinks, fetch external assets, run image-generation APIs, or read credentials. SHA-256 verifies that a file matches its recorded bytes; it does not prove authorship or suitability.

## CI and compatibility claims

The GitHub Actions workflow uses read-only contents permission, pinned action commits, no persisted checkout credentials, an explicit timeout, and Node 22/24 jobs. Configuration exists separately from proof a hosted job ran. Report remote CI links/results only after observing them. Local tests on one Node version do not prove the whole matrix or agent-platform installation.
