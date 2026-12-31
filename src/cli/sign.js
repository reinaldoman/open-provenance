import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { extensionOf, requireFileArg } from './args.js';
import { signBuffer } from '../sign/sign.js';

const file = requireFileArg(process.argv, 'usage: npm run sign <file>');

const { jobId, sha256, buffer } = await signBuffer(readFileSync(file), extensionOf(file), {
  title: basename(file)
});

const out = `signed-${basename(file)}`;
writeFileSync(out, buffer);
console.log(JSON.stringify({ jobId, sha256, out, bytes: buffer.length }, null, 2));