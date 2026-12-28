import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { resolveC2patool, C2PATOOL_VERSION } from '../c2patool.js';

const exec = promisify(execFile);
const BIN = resolveC2patool();
let checked = null;

// Fail fast and once: a missing or wrong build must not look like "no manifest".
export async function ensureTool() {
  if (checked) return checked;
  let stdout;
  try {
    ({ stdout } = await exec(BIN, ['--version']));
  } catch {
    throw new Error(`c2patool not runnable at ${BIN} — run \`node scripts/ensure-c2patool.mjs\``);
  }
  const v = stdout.trim();
  if (!/^c2patool\s+\d/.test(v)) throw new Error(`unexpected c2patool build: ${v}`);
  // An explicit override may legitimately be another version; a cached one may not.
  if (!process.env.C2PATOOL_PATH && !v.includes(C2PATOOL_VERSION)) {
    throw new Error(`pinned c2patool ${C2PATOOL_VERSION}, got ${v} — rm -rf node_modules/.cache/c2patool`);
  }
  checked = v;
  return checked;
}

export async function readManifest(file) {
  await ensureTool();
  try {
    const { stdout } = await exec(BIN, [file]);
    return { ok: true, out: stdout };
  } catch (e) {
    return { ok: false, out: String(e.stdout ?? '') };
  }
}
