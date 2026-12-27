import { writeFileSync } from 'node:fs';

const VERSION = process.argv[2];
if (!VERSION) { console.error('usage: node scripts/update-c2patool.mjs 0.29.1'); process.exit(1); }

const res = await fetch(`https://api.github.com/repos/contentauth/c2patool/releases/tags/v${VERSION}`, {
  headers: { accept: 'application/vnd.github+json' },
});
if (!res.ok) { console.error(`${res.status} fetching release`); process.exit(1); }
const { assets } = await res.json();

const lock = { version: VERSION, assets: {} };
for (const a of assets) {
  if (!/\.(tar\.gz|zip)$/.test(a.name)) continue;
  if (!a.digest?.startsWith('sha256:')) { console.error(`no digest on ${a.name}`); process.exit(1); }
  lock.assets[a.name] = { url: a.browser_download_url, sha256: a.digest.slice(7), size: a.size };
}
writeFileSync('c2patool.lock.json', JSON.stringify(lock, null, 2) + '\n');
console.log(`locked ${Object.keys(lock.assets).length} assets for ${VERSION}`);
