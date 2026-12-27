import { writeFileSync } from 'node:fs';

const VERSION = process.argv[2];
if (!VERSION) { console.error('usage: node scripts/update-c2patool.mjs 0.29.1'); process.exit(1); }

const headers = { accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const res = await fetch(`https://api.github.com/repos/contentauth/c2patool/releases/tags/v${VERSION}`, { headers });
if (!res.ok) { console.error(`${res.status} fetching release v${VERSION}`); process.exit(1); }
const { assets } = await res.json();

const lock = { version: VERSION, assets: {} };
for (const a of assets) {
  if (!/\.(tar\.gz|zip)$/.test(a.name)) continue;
  if (!a.digest?.startsWith('sha256:')) { console.error(`no sha256 digest on ${a.name}`); process.exit(1); }
  lock.assets[a.name] = { url: a.browser_download_url, sha256: a.digest.slice(7), size: a.size };
}

if (!Object.keys(lock.assets).length) { console.error('no archives found in release'); process.exit(1); }
writeFileSync('c2patool.lock.json', JSON.stringify(lock, null, 2) + '\n');
console.log(`locked ${Object.keys(lock.assets).length} asset(s) for v${VERSION}`);
