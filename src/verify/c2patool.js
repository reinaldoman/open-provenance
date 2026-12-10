// src/verify/c2patool.js
// Single seam to the binary. Replace this file alone when the SDK works.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
let checked = null;

// Fail fast and once: a missing or wrong build must not look like "no manifest".
export async function ensureTool() {
  if (checked) return checked;
  const { stdout } = await run('c2patool', ['--version']);
  if (!/^c2patool\s+\d/.test(stdout.trim())) throw new Error('c2patool missing or wrong build');
  checked = stdout.trim();
  return checked;
}

// Returns { ok, out }. ok=false means non-zero exit (usually: no manifest).
export async function readManifest(file) {
  await ensureTool();
  try {
    const { stdout } = await run('c2patool', [file]);
    return { ok: true, out: stdout };
  } catch (e) {
    return { ok: false, out: String(e.stdout ?? '') };
  }
}
