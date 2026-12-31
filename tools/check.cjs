'use strict';
// Checks dist/ before publishing. Run: node tools/check.cjs  (add --online to check the download file too)
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..'), dist = path.join(root, 'dist'), SITE = 'https://byliveparty.com';
const release = JSON.parse(fs.readFileSync(path.join(root, 'release.json'), 'utf8'));
const errors = [], bad = (f, m) => errors.push(`${f}: ${m}`);
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : path.join(d, e.name));
const files = walk(dist), pages = {};
for (const f of files.filter(f => f.endsWith('.html'))) pages['/' + path.relative(dist, f).replace(/\\/g, '/').replace(/index\.html$/, '')] = fs.readFileSync(f, 'utf8');
const resolve = p => { const f = path.join(dist, decodeURIComponent(p)); return p.endsWith('/') ? path.join(f, 'index.html') : f; };
const attr = (h, re) => (h.match(re) || [])[1];
let links = 0, ld = 0;
for (const [url, h] of Object.entries(pages)) {
  const noindex = /name="robots" content="noindex"/.test(h);
  for (const m of h.matchAll(/\s(?:href|src|poster)="([^"]+)"|\ssrcset="([^"]+)"/g)) {
    for (let v of m[2] ? m[2].split(',').map(x => x.trim().split(/\s+/)[0]) : [m[1]]) {
      if (/^(mailto:|data:)/.test(v)) continue;
      const u = new URL(v, SITE + url);
      if (u.origin !== SITE) continue;
      links++;
      if (!fs.existsSync(resolve(u.pathname))) { bad(url, `missing ${v}`); continue; }
      const id = u.hash.slice(1), target = pages[u.pathname];
      if (id && target && !target.includes(`id="${id}"`)) bad(url, `no #${id} on ${u.pathname}`);
    }
  }
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { ld++; try { JSON.parse(m[1]); } catch { bad(url, 'broken JSON-LD'); } }
  for (const m of h.matchAll(/https:\/\/github\.com\/[^"]+\.exe/g)) if (m[0] !== release.url) bad(url, `old download link ${m[0]}`);
  for (const m of h.matchAll(/<code[^>]*>([0-9a-f]{64})</g)) if (m[1] !== release.sha256) bad(url, 'old SHA-256');
  if (/api\.byliveparty\.com/.test(h)) bad(url, 'page now refers to the API');
  if (noindex) continue;
  if (attr(h, /rel="canonical" href="([^"]+)"/) !== SITE + url) bad(url, 'canonical is not this page');
  if ((h.match(/<title>/g) || []).length !== 1) bad(url, 'needs one title');
  if (/\/(privacy|terms)\//.test(url)) continue;
  if ((h.match(/<h1[ >]/g) || []).length !== 1) bad(url, 'needs one h1');
  if (!attr(h, /name="description" content="([^"]+)"/)) bad(url, 'no description');
  const alts = Object.fromEntries([...h.matchAll(/hreflang="([^"]+)" href="(https[^"]+)"/g)].map(m => [m[1], m[2]]));
  for (const l of ['th', 'en', 'x-default']) if (!alts[l]) bad(url, `no hreflang ${l}`);
  for (const l of ['th', 'en']) {
    const other = alts[l] && pages[alts[l].replace(SITE, '')];
    if (!other || !other.includes(`href="${SITE + url}"`)) bad(url, `hreflang ${l} does not link back`);
  }
  for (const [l, a] of Object.entries(alts)) if (!pages[a.replace(SITE, '')]?.includes(`href="${SITE + url}"`)) bad(url, `hreflang ${l} target missing or does not link back`);
  const share = attr(h, /property="og:image" content="([^"]+)"/);
  if (share && !fs.existsSync(resolve(new URL(share).pathname))) bad(url, `missing og:image ${share}`);
  for (const m of h.matchAll(/<img [^>]*>/g)) if (!/ width="/.test(m[0]) || !/ height="/.test(m[0])) bad(url, `img without size: ${m[0].slice(0, 80)}`);
}
const titles = Object.entries(pages).map(([u, h]) => [attr(h, /<title>([^<]+)/), u]);
for (const [t, u] of titles) if (titles.filter(x => x[0] === t).length > 1) bad(u, 'duplicate title');
const map = [...fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)/g)].map(m => m[1].replace(SITE, ''));
for (const u of map) if (!pages[u]) bad('sitemap', `missing page ${u}`);
for (const [u, h] of Object.entries(pages)) if (!/noindex/.test(h) && !/\/(privacy|terms)\//.test(u) && !map.includes(u)) bad('sitemap', `not listed ${u}`);
(async () => {
  if (process.argv.includes('--online')) {
    const r = await fetch(release.url, { method: 'HEAD' });
    if (!r.ok || Number(r.headers.get('content-length')) !== release.bytes) bad('download', `HTTP ${r.status}, ${r.headers.get('content-length')} bytes`);
    else console.log(`download file: HTTP ${r.status}, ${release.bytes} bytes`);
  }
  console.log(`${Object.keys(pages).length} pages, ${links} internal links, ${ld} JSON-LD blocks, ${map.length} sitemap URLs`);
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  console.log('ALL OK');
})();
