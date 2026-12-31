import { extname } from 'node:path';

export function requireFileArg(argv, usage) {
  const file = argv[2];
  if (!file) {
    console.error(usage);
    process.exit(1);
  }
  return file;
}

export function extensionOf(file) {
  return extname(file).slice(1).toLowerCase();
}
