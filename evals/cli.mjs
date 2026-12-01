#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadRepository } from './repository-files.mjs';
import { validateRepository, validateRun } from './validate.mjs';
import { validateArtifactIntegrity } from './artifact-integrity.mjs';

export async function main(args = process.argv.slice(2)) {
  let root = path.resolve(fileURLToPath(new URL('..', import.meta.url))), json = false, selectedRun;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--json') json = true;
    else if (args[i] === '--root' && args[i + 1]) root = path.resolve(args[++i]);
    else if (args[i] === '--run' && args[i + 1]) selectedRun = args[++i];
    else if (args[i] === '--help') { console.log('Usage: node evals/cli.mjs [--root repository] [--run relative-run.json] [--json]'); return 0; }
    else { console.error(`Unknown or incomplete argument: ${args[i]}`); return 2; }
  }
  try {
    const { files, errors: loaderErrors } = await loadRepository(root);
    const repository = validateRepository(files);
    repository.errors.unshift(...loaderErrors); repository.ok = repository.errors.length === 0;
    const runs = [];
    const cases = JSON.parse(files['evals/benchmark-cases.json']).cases;
    const candidates = selectedRun ? [selectedRun] : Object.keys(files).filter(p => p.endsWith('.json'));
    for (const file of candidates) {
      let run;
      try { run = JSON.parse(files[file]); } catch (e) { if (selectedRun) runs.push({ path: file, validation: { ok: false, errors: [`Run unavailable or invalid JSON: ${e.message}`], warnings: [] } }); continue; }
      if (selectedRun || run?.mode === 'visual' || (run?.mode === 'text-only' && run?.outputs?.baseline && run?.outputs?.skill)) {
        const validation = validateRun(run, cases);
        const integrity = run?.mode === 'visual' && validation.ok ? await validateArtifactIntegrity(run, root) : null;
        runs.push({ path: file, validation, integrity });
      }
    }
    const report = { ok: repository.ok && runs.every(r => r.validation.ok && (!r.integrity || r.integrity.ok)), repository, runs };
    if (json) console.log(JSON.stringify(report, null, 2));
    else {
      console.log(`${report.ok ? 'PASS' : 'FAIL'} repository; ${runs.length} run record(s)`);
      for (const e of repository.errors) console.log(`ERROR ${e}`);
      for (const w of repository.warnings) console.log(`WARN ${w}`);
      for (const r of runs) {
        console.log(`${r.validation.ok && (!r.integrity || r.integrity.ok) ? 'PASS' : 'FAIL'} ${r.path}`);
        for (const e of [...r.validation.errors, ...(r.integrity?.errors || [])]) console.log(`ERROR ${e}`);
        for (const w of r.validation.warnings) console.log(`WARN ${w}`);
      }
    }
    return report.ok ? 0 : 1;
  } catch (e) {
    console.error(`Validation failed: ${e.message}`);
    return 2;
  }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main();
