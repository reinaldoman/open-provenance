import { execFile } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const lock = JSON.parse(readFileSync(new URL('../c2patool.lock.json', import.meta.url), 'utf8'));

export const C2PATOOL_VERSION = lock.version;
export const CACHE_DIR = join(process.cwd(), 'node_modules', '.cache', 'c2patool', lock.version);
export const BINARY_PATH = join(CACHE_DIR, process.platform === 'win32' ? 'c2patool.exe' : 'c2patool');

export function resolveC2patool() {
  return process.env.C2PATOOL_PATH || BINARY_PATH;
}

export function run(args, opts = {}) {
  return new Promise((resolve, reject) => {
    execFile(resolveC2patool(), args, { maxBuffer: 32 * 1024 * 1024, ...opts }, (err, stdout, stderr) => {
      if (err) reject(Object.assign(err, { stderr }));
      else resolve(stdout);
    });
  });
}
