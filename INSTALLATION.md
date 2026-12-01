# Usage and verified capabilities

Repository reuse permission is unresolved: see [RIGHTS.md](RIGHTS.md). No license is selected by this guide. The owner can use and inspect their material; other users must obtain a suitable basis before copying or redistributing it.

## Portable instructions

For an authorized folder-based host, copy `skills/graphicdesign-art-direction` intact into that host's documented skill directory. Preserve relative reference paths. Read `SKILL.md` and only task-relevant references. For a text/chat host, supply the core and needed modules explicitly; a repository URL alone does not install or activate them. Optional `agents/openai.yaml` is not required by the generic workflow.

Try a short concept-only request first: “Aku mentok poster kegiatan warga; kasih pilihan ide dulu, jangan generate.” Verify that options differ in idea, include none-fit, and stop before image generation. Then check rejection and a small revision. Passing this smoke test is not platform-wide validation.

## Maintainer checks

Use Node.js 22 or later and npm. From a full git checkout run:

```sh
npm ci
npm run check
node evals/cli.mjs --run evals/runs/v0.5-visual-01/run.json --json
```

The tests use the baseline git object to reproduce historical defects. A shallow checkout must fetch `0bfa5f8484b0608b696b84a1b068a3ec72f945d4` or full history first. Checks do not call a model or regenerate images. See [validation details](evals/VALIDATION.md). Node dependencies are maintainer tooling, not a requirement for reading the skill.

## Actual compatibility evidence — 2026-12-02

| Surface | Executed | Still unverified |
| --- | --- | --- |
| Local Linux, Node 24.22.3 | npm install from lockfile, CLI, regression suite, artifact integrity | Other operating systems and Node versions locally |
| Work Mode text agents | Four actual sequential synthetic conversation turns with core/reference reads | Automatic folder installation, real-user satisfaction |
| Work Mode builtin image generation | Nine prompt-strategy outputs and one targeted edit, local PNG inspection | Exact model version/seed, automated skill activation, vector/editable files |
| GitHub Actions Node 22/24 | Workflow configuration added | Remote execution until a run is observed |
| Other folder/chat agents and model providers | Portable usage documented | Installation, activation, tool routing and performance on each host |

The matrix lists observed capabilities, not a universal compatibility claim. Unknown host capabilities must be discovered per session. Do not send private client material to public benchmarks.
