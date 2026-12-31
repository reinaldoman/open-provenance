import fs from 'node:fs';
import { extensionOf, requireFileArg } from './args.js';
import { verifyBuffer } from '../verify/verify.js';

const file = requireFileArg(process.argv, 'usage: npm run verify -- <file>');
console.log(JSON.stringify(await verifyBuffer(fs.readFileSync(file), extensionOf(file)), null, 2));