import { readFileSync, writeFileSync } from 'node:fs';
import { basename, extname } from 'node:path';
import { signBuffer } from '../sign/sign.js';

const file = process.argv[2];
if (!file) { console.error('usage: npm run sign <file>'); process.exit(1); }

const ext = extname(file).slice(1).toLowerCase();
const { jobId, sha256, buffer } = await signBuffer(readFileSync(file), ext, { title: basename(file) });

const out = `signed-${basename(file)}`;
writeFileSync(out, buffer);
console.log(JSON.stringify({ jobId, sha256, out, bytes: buffer.length }, null, 2));
