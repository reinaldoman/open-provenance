import { resolveC2patool, run, C2PATOOL_VERSION } from '../c2patool.js';

const BIN = resolveC2patool();
let toolVersion = null;

// Fail fast and once: a missing or wrong build must not look like "no manifest".
export async function ensureTool() {
  if (toolVersion) return toolVersion;
  let stdout;
  try {
    stdout = await run(['--version']);
  } catch {
    throw new Error(`c2patool not runnable at ${BIN} — run \`node scripts/ensure-c2patool.mjs\``);
  }
  const v = stdout.trim();
  if (!/^c2patool\s+\d/.test(v)) throw new Error(`unexpected c2patool build: ${v}`);
  // An explicit override may legitimately be another version; a cached one may not.
  if (!process.env.C2PATOOL_PATH && !v.includes(C2PATOOL_VERSION)) {
    throw new Error(`pinned c2patool ${C2PATOOL_VERSION}, got ${v} — rm -rf node_modules/.cache/c2patool`);
  }
  toolVersion = v;
  return toolVersion;
}

export async function readManifest(file) {
  await ensureTool();
  try {
    return { ok: true, out: await run([file]) };
  } catch (e) {
    return { ok: false, out: String(e.stdout ?? '') };
  }
}