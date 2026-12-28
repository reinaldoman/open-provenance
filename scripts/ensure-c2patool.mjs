import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  chmodSync, copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync
} from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { BINARY_PATH, CACHE_DIR, C2PATOOL_VERSION } from '../src/c2patool.js';

const lock = JSON.parse(readFileSync(new URL('../c2patool.lock.json', import.meta.url), 'utf8'));

const TARGET = {
  'linux-x64':    ['x86_64-unknown-linux-gnu', 'tar.gz'],
  'darwin-arm64': ['universal-apple-darwin',   'zip'],
  'darwin-x64':   ['universal-apple-darwin',   'zip'],
  'win32-x64':    ['x86_64-pc-windows-msvc',   'zip'],
}[`${process.platform}-${process.arch}`];

const EXE = process.platform === 'win32' ? 'c2patool.exe' : 'c2patool';

const runnable = (bin) => {
  if (!existsSync(bin)) return false;
  try { execFileSync(bin, ['--version'], { stdio: 'pipe' }); return true; } catch { return false; }
};

// Archives ship with a leading directory; find the binary by name, depth-first.
function findExe(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { const r = findExe(p); if (r) return r; }
    else if (e.name === EXE) return p;
  }
  return null;
}

if (process.env.C2PATOOL_PATH) {
  if (!runnable(process.env.C2PATOOL_PATH)) {
    console.error(`C2PATOOL_PATH=${process.env.C2PATOOL_PATH} is set but not runnable.`);
    process.exit(1);
  }
  process.exit(0);
}

if (runnable(BINARY_PATH)) process.exit(0);

if (!TARGET) {
  console.error(`No c2patool ${C2PATOOL_VERSION} build for ${process.platform}-${process.arch}.`);
  console.error('Build from source, or set C2PATOOL_PATH. https://github.com/contentauth/c2patool');
  process.exit(1);
}

if (process.env.C2PATOOL_OFFLINE) {
  console.error(`c2patool ${C2PATOOL_VERSION} is not cached and C2PATOOL_OFFLINE is set.`);
  process.exit(1);
}

const [target, ext] = TARGET;
const asset = lock.assets[`v${C2PATOOL_VERSION}-${target}.${ext}`];
if (!asset) { console.error(`lockfile has no asset v${C2PATOOL_VERSION}-${target}.${ext}`); process.exit(1); }

console.log(`fetching c2patool ${C2PATOOL_VERSION} (${target})...`);
const res = await fetch(asset.url, { redirect: 'follow' });
if (!res.ok) { console.error(`${res.status} fetching ${asset.url}`); process.exit(1); }

const buf = Buffer.from(await res.arrayBuffer());
if (buf.length !== asset.size) { console.error(`size mismatch: ${buf.length} != ${asset.size}`); process.exit(1); }

const digest = createHash('sha256').update(buf).digest('hex');
if (digest !== asset.sha256) {
  console.error(`checksum mismatch\n  got      ${digest}\n  expected ${asset.sha256}`);
  process.exit(1);
}

const tmp = join(tmpdir(), `c2patool-${process.pid}.${ext}`);
const stage = join(tmpdir(), `c2patool-x-${process.pid}`);
rmSync(stage, { recursive: true, force: true });
mkdirSync(stage, { recursive: true });
writeFileSync(tmp, buf);

try {
  if (ext === 'zip' && process.platform === 'win32') {
    execFileSync('powershell', ['-NoProfile', '-Command',
      `Expand-Archive -Force -Path '${tmp}' -DestinationPath '${stage}'`], { stdio: 'pipe' });
  } else if (ext === 'zip') {
    execFileSync('unzip', ['-oq', tmp, '-d', stage], { stdio: 'pipe' });
  } else {
    execFileSync('tar', ['-xzf', tmp, '-C', stage], { stdio: 'pipe' });
  }

  const found = findExe(stage);
  if (!found) { console.error(`no ${EXE} inside the archive — check the asset name`); process.exit(1); }

  rmSync(BINARY_PATH, { recursive: true, force: true }); // may be a stale dir from the old bug
  mkdirSync(CACHE_DIR, { recursive: true });
  copyFileSync(found, BINARY_PATH);
  chmodSync(BINARY_PATH, 0o755);
} finally {
  rmSync(tmp, { force: true });
  rmSync(stage, { recursive: true, force: true });
}

if (process.platform === 'darwin') {
  try { execFileSync('xattr', ['-d', 'com.apple.quarantine', BINARY_PATH], { stdio: 'pipe' }); } catch {}
}

if (!runnable(BINARY_PATH)) { console.error('c2patool copied but will not run'); process.exit(1); }
console.log(`c2patool ${C2PATOOL_VERSION} ready at ${BINARY_PATH}`);
