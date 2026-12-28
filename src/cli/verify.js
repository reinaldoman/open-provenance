import fs from 'node:fs';
import { verifyBuffer } from '../verify/verify.js';

const file = process.argv[2];
if (!file) {
  console.error('usage: npm run verify -- <file>');
  process.exit(1);
}

const ext = file.split('.').pop().toLowerCase();
console.log(JSON.stringify(await verifyBuffer(fs.readFileSync(file), ext), null, 2));
