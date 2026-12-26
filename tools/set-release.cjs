'use strict';
// Points every download button at a new installer.
// node tools/set-release.cjs 0.7.0 "C:\path\ByLiveParty-Setup-0.7.0.exe"
// The local file is only read, to get its SHA-256 and size. Upload it to GitHub Releases first.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { execFileSync } = require('child_process');
const [version, exe] = process.argv.slice(2);
if (!/^\d+\.\d+\.\d+$/.test(version || '') || !exe) { console.error('usage: node tools/set-release.cjs <version> <installer.exe>'); process.exit(1); }
const root = path.join(__dirname, '..'), file = path.join(root, 'release.json');
const old = JSON.parse(fs.readFileSync(file, 'utf8'));
const hash = crypto.createHash('sha256'), fd = fs.openSync(exe, 'r'), buf = Buffer.alloc(1 << 22);
let bytes = 0;
for (let n; (n = fs.readSync(fd, buf, 0, buf.length, null)) > 0; bytes += n) hash.update(buf.subarray(0, n));
fs.closeSync(fd);
const next = { version, url: `https://github.com/boynezsker2011-cyber/BAMMY-TIKTOKLIVE/releases/download/v${version}/ByLiveParty-Setup-${version}.exe`, sha256: hash.digest('hex'), bytes, fileSize: `${Math.round(bytes / 1048576)} MB` };
for (const p of ['dist/index.html', 'dist/en/index.html']) {
  const f = path.join(root, p);
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of [[old.url, next.url], [old.sha256, next.sha256], [`"softwareVersion":"${old.version}"`, `"softwareVersion":"${next.version}"`], [`"fileSize":"${old.fileSize}"`, `"fileSize":"${next.fileSize}"`]]) {
    if (!s.includes(a)) throw Error(`${p}: cannot find ${a}`);
    s = s.split(a).join(b);
  }
  fs.writeFileSync(f, s);
}
fs.writeFileSync(file, JSON.stringify(next, null, 2) + '\n');
execFileSync(process.execPath, [path.join(__dirname, 'build-games.cjs')], { stdio: 'inherit' });
execFileSync(process.execPath, [path.join(__dirname, 'check.cjs'), '--online'], { stdio: 'inherit' });
