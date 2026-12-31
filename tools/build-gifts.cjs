'use strict';
// Builds the TikTok LIVE gift list pages (Thai/English) from tools/gifts.json.
// Run: node tools/build-gifts.cjs            build the pages
//      node tools/build-gifts.cjs --images   also check that every TikTok picture still opens
// gifts.json rows: [id, Thai name, English name, coins, picture path on TikTok's CDN]
// Pictures are shown straight from TikTok's CDN. No copies are kept in this repo.
const fs = require('fs');
const path = require('path');
const dist = path.join(__dirname, '..', 'dist');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'gifts.json'), 'utf8'));
const SITE = 'https://byliveparty.com', CDN = 'https://p16-webcast.tiktokcdn.com/img/';
const webp = g => `${CDN}${g[4]}~tplv-obj.webp`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
const total = data.gifts.length;
const intl = require('./intl.cjs');

const ui = {
  th: {
    locale: 'th_TH', home: '/', guide: '/guide/tiktok-live-gifts/', skip: 'ข้ามไปเนื้อหา', navLabel: 'เมนูหลัก', games: 'เกมที่รองรับ', gifts: 'ของขวัญ', how: 'วิธีใช้งาน', download: 'ดาวน์โหลด', langLabel: 'ภาษา', crumbLabel: 'เส้นทางหน้าเว็บ', homeName: 'หน้าแรก',
    title: `รูปของขวัญ TikTok LIVE ${total} แบบ พร้อมชื่อและจำนวนเหรียญ | BYLiveParty`,
    desc: `ค้นหาของขวัญ TikTok LIVE ${total} แบบ ดูรูป ชื่อไทย ชื่ออังกฤษ และจำนวนเหรียญ เลือกโหลดรูป PNG ได้ทีละหลายแบบ`,
    h1: 'รูปของขวัญ TikTok LIVE', lead: `ของขวัญ ${total} แบบ พร้อมชื่อและจำนวนเหรียญ ค้นหาได้ทั้งชื่อไทยและอังกฤษ`,
    search: 'ค้นหาของขวัญ', ph: 'เช่น กุหลาบ หรือ Rose', range: 'จำนวนเหรียญ', size: 'ขนาดรูป', sizes: ['ใหญ่', 'กลาง', 'เล็ก'], all: 'ทั้งหมด', sort: 'เรียงตาม', low: 'เหรียญน้อยไปมาก', high: 'เหรียญมากไปน้อย', name: 'ชื่อ',
    coins: 'เหรียญ', found: 'พบ {n} แบบ', none: 'ไม่พบของขวัญที่ค้นหา ลองพิมพ์ชื่อสั้นลงหรือเลือกเหรียญทั้งหมด', more: 'แสดงเพิ่ม', hint: 'คลิกขวาที่รูป (มือถือกดค้าง) หรือกดปุ่มคัดลอกเพื่อเอารูปไปวางได้เลย ปุ่มลูกศรคือโหลดรูป แตะของขวัญหลายแบบเพื่อโหลดรวมเป็นไฟล์เดียว', one: 'โหลดรูป', copy: 'คัดลอกรูป', copied: 'คัดลอกรูป {n} แล้ว กด Ctrl+V เพื่อวาง', nocopy: 'คัดลอกไม่สำเร็จ ลองคลิกขวาที่รูปแทน', pick: 'เลือก', picked: 'เลือกแล้ว {n} แบบ', get: 'โหลดที่เลือก', clear: 'ล้าง', busy: 'กำลังโหลด {a}/{n}', fail: 'โหลดไม่สำเร็จ {n} แบบ ลองอีกครั้ง',
    use: 'เอาของขวัญไปสั่งเกมได้ด้วย', useText: 'BYLiveParty ให้คุณเลือกว่าของขวัญชิ้นไหนจะทำอะไรในเกม เช่น กุหลาบเรียกผีชาวบ้าน หรือชิ้นใหญ่เรียกบอส', useLink: 'ดูวิธีตั้งของขวัญให้สั่งเกม', dlApp: 'ดาวน์โหลด BYLiveParty',
    note: `รูปและชื่อของขวัญเป็นของ TikTok BYLiveParty ไม่ได้เป็นส่วนหนึ่งของ TikTok ของขวัญและจำนวนเหรียญอาจต่างกันตามประเทศและเปลี่ยนได้ ข้อมูลเมื่อ ${data.date}`,
    terms: 'ข้อกำหนดการใช้งาน', privacy: 'นโยบายความเป็นส่วนตัว', termsUrl: '/terms/', privacyUrl: '/privacy/', footer: 'BYLiveParty ไม่ได้เป็นส่วนหนึ่งของ TikTok หรือผู้พัฒนาเกม'
  },
  en: {
    locale: 'en_US', home: '/en/', guide: '/en/guide/tiktok-live-gifts/', skip: 'Skip to content', navLabel: 'Main navigation', games: 'Supported games', gifts: 'Gifts', how: 'How it works', download: 'Download', langLabel: 'Language', crumbLabel: 'Breadcrumb', homeName: 'Home',
    title: `${total} TikTok LIVE Gift Pictures with Names and Coins | BYLiveParty`,
    desc: `Search ${total} TikTok LIVE gifts by name, see how many coins each one costs, and download one or several PNG pictures.`,
    h1: 'TikTok LIVE gift pictures', lead: `${total} gifts, with pictures and coin values. Search by English or Thai name.`,
    search: 'Search gifts', ph: 'For example: Rose', range: 'Coins', size: 'Picture size', sizes: ['Large', 'Medium', 'Small'], all: 'All', sort: 'Sort by', low: 'Coins, low to high', high: 'Coins, high to low', name: 'Name',
    coins: 'coins', found: '{n} gifts found', none: 'No gifts match. Try a shorter name or choose all coin values.', more: 'Show more', hint: 'Right-click a picture (long-press on a phone) or use the copy button to paste it anywhere. The arrow button downloads it. Tap several gifts to download them together.', one: 'Download picture:', copy: 'Copy picture:', copied: '{n} copied. Press Ctrl+V to paste.', nocopy: 'Copy did not work. Right-click the picture instead.', pick: 'Select', picked: '{n} selected', get: 'Download selected', clear: 'Clear', busy: 'Downloading {a}/{n}', fail: '{n} could not be downloaded. Try again.',
    use: 'Gifts can control your game too', useText: 'With BYLiveParty you choose what each gift does in your game. A Rose can send a ghost, and a big gift can summon a boss.', useLink: 'See how to set up gift triggers', dlApp: 'Download BYLiveParty',
    note: `Gift pictures and names belong to TikTok. BYLiveParty is not affiliated with TikTok. Gifts and coin values differ by country and can change. List dated ${data.date}.`,
    terms: 'Terms of Service', privacy: 'Privacy Policy', termsUrl: '/terms/#en', privacyUrl: '/privacy/#en', footer: 'BYLiveParty is not affiliated with TikTok or the game developers.'
  }
};

// Extra languages: English gift names, English pages for everything that is not translated.
for (const [code, t] of Object.entries(intl.gifts)) ui[code] = {
  ...t, extra: true, home: '/en/', guide: '/en/guide/tiktok-live-gifts/', title: t.title(total), desc: t.desc(total), lead: t.lead(total), note: t.note(data.date), termsUrl: '/terms/#en', privacyUrl: '/privacy/#en'
};

// TH and EN keep their old number format; the other languages use their own.
const loc = lang => lang === 'th' || lang === 'en' ? 'en-US' : intl.gifts[lang].locale.replace('_', '-');

function card(g, u, lang) {
  const en = lang === 'en', main = lang === 'th' ? g[1] : g[2], sub = lang === 'th' ? g[2] : en ? g[1] : g[2];
  return `<li class="gift" data-c="${g[3]}" data-id="${g[0]}"><img src="${webp(g)}" width="96" height="96" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"><b>${esc(main)}</b>${sub === main ? '' : `<small lang="${en ? 'th' : 'en'}">${esc(sub)}</small>`}<span class="gift-coins">${g[3].toLocaleString(loc(lang), { useGrouping: 'always' })} ${g[3] === 1 ? u.coin || (en ? 'coin' : u.coins) : u.coins}</span></li>`;
}

function page(lang) {
  const u = ui[lang], th = lang === 'th', latin = !th, pre = th ? '' : `/${lang}`, sub = u.extra ? '/en' : pre, url = `${SITE}${pre}/gifts/`;
  const tag = intl.LANGS.find(l => l.code === lang).tag, en = lang === 'en';
  const priceName = u.priceLink || (en ? 'What are TikTok coins worth?' : 'ของขวัญราคากี่บาท? แปลงเหรียญเป็นบาท'), priceWord = u.price || (en ? 'Pricing' : 'ราคา');
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: u.homeName, item: SITE + u.home }, { '@type': 'ListItem', position: 2, name: u.h1, item: url }] };
  const logo = (w, x) => `<img src="/media/byliveparty-logo-48.webp" srcset="/media/byliveparty-logo-96.webp 2x, /media/byliveparty-logo-144.webp 3x" width="${w}" height="${w}" alt=""${x}><span class="brand-name">BY<span>LiveParty</span></span>`;
  const range = (a, b, t, on) => `<button type="button" data-min="${a}" data-max="${b}" aria-pressed="${on}">${t}</button>`;
  return `<!doctype html>
<html lang="${tag}">
<head>
<meta charset="utf-8">${en ? '<script src="/lang.js?v=1"></script>' : ''}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${u.title}</title>
<meta name="description" content="${esc(u.desc)}">
<link rel="canonical" href="${url}">
${intl.alternates('/gifts/')}
<meta property="og:type" content="website">
<meta property="og:locale" content="${u.locale}">
<meta property="og:site_name" content="BYLiveParty">
<meta property="og:title" content="${esc(u.h1)}">
<meta property="og:description" content="${esc(u.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/media/share-${th ? 'th' : 'en'}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${latin ? 'You go LIVE. Viewers control the game. BYLiveParty' : 'คุณไลฟ์ คนดูสั่งเกม BYLiveParty'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/media/byliveparty-logo-96.webp">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/cinematic.css?v=39">
<link rel="stylesheet" href="/game-page.css?v=3">
<link rel="stylesheet" href="/gifts.css?v=3">
<script>document.documentElement.classList.add('js')</script>
<script src="/gifts.js?v=3" defer></script>
<script type="application/ld+json">${json(crumbs)}</script>
<link rel="preload" href="/fonts/kanit-${latin ? 'latin' : 'thai'}-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/kanit-${latin ? 'latin' : 'thai'}-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/theme.css?v=4">${intl.fontFix(lang)}
</head>
<body${latin ? ' class="en-page"' : ''}>
<a class="skip" href="#main">${u.skip}</a>
<header class="site-header"><div class="shell nav"><a class="brand" href="${u.home}">${logo(48, '')}</a><nav aria-label="${u.navLabel}"><a href="${u.home}#games">${u.games}</a><a href="${pre}/gifts/" aria-current="page">${u.gifts}</a><a class="nav-price" href="${sub}/pricing/">${priceWord}</a><a href="${u.guide}">${u.how}</a><a href="${u.home}#download">${u.download}</a></nav>${intl.switcher('/gifts/', lang, u.langLabel)}</div></header>
<main id="main" class="shell game-page gifts-page">
<nav class="game-crumbs" aria-label="${u.crumbLabel}"><a href="${u.home}">${u.homeName}</a> <span aria-hidden="true">›</span> <span aria-current="page">${u.gifts}</span></nav>
<header><h1>${u.h1}</h1><p>${u.lead}</p></header>
<form class="gift-tools" role="search" onsubmit="return false">
<label class="gift-search"><span>${u.search}</span><input id="gift-q" type="search" placeholder="${u.ph}" autocomplete="off"></label>
<div class="gift-range" role="group" aria-label="${u.range}">${range(0, 1e9, u.all, true)}${range(1, 99, '1–99', false)}${range(100, 999, '100–999', false)}${range(1000, 1e9, `${(1000).toLocaleString(loc(lang), { useGrouping: 'always' })}+`, false)}</div>
<label class="gift-sort"><span>${u.sort}</span><select id="gift-sort"><option value="low">${u.low}</option><option value="high">${u.high}</option><option value="name">${u.name}</option></select></label>
</form>
<div class="gift-row"><p id="gift-count" role="status" data-found="${u.found}" data-none="${u.none}">${u.found.replace('{n}', total)}</p><div class="gift-size" role="group" aria-label="${u.size}"><span aria-hidden="true">${u.size}</span>${['l', 'm', 's'].map((k, i) => `<button type="button" data-size="${k}" aria-pressed="${!i}">${u.sizes[i]}</button>`).join('')}</div></div>
<p class="gift-hint">${u.hint}</p>
<ul id="gift-list" class="gift-list" data-one="${u.one}" data-pick="${u.pick}" data-copy="${u.copy}" data-copied="${u.copied}" data-nocopy="${u.nocopy}">
${data.gifts.map(g => card(g, u, lang)).join('\n')}
</ul>
<p id="gift-said" class="gift-said" role="status" hidden></p>
<button id="gift-more" class="gift-more" type="button" hidden>${u.more}</button>
<div id="gift-bar" class="gift-bar" role="region" aria-label="${u.get}" data-picked="${u.picked}" data-busy="${u.busy}" data-fail="${u.fail}" hidden><span id="gift-picked" role="status"></span><button id="gift-get" type="button">${u.get}</button><button id="gift-clear" type="button">${u.clear}</button></div>
<section class="gift-use"><h2>${u.use}</h2><p>${u.useText}</p><p><a href="${u.guide}">${u.useLink}</a> · <a href="${pre}/guide/tiktok-gift-price/">${priceName}</a></p><a class="btn solid" href="${u.home}#download">${u.dlApp}</a></section>
<p class="gift-note">${u.note}${u.extra ? ` ${intl.price[lang].program}` : ''}</p>
</main>
<footer class="site-footer"><div class="shell footer-inner"><a class="brand" href="${u.home}">${logo(39, ' loading="lazy"')}</a><p>${u.footer}</p></div><div class="shell" style="padding-block:.5rem"><a style="color:inherit;text-decoration:underline" href="${sub}/pricing/">${priceWord}</a> · <a style="color:inherit;text-decoration:underline" href="${u.termsUrl}">${u.terms}</a> · <a style="color:inherit;text-decoration:underline" href="${u.privacyUrl}">${u.privacy}</a></div>${intl.langList('/gifts/', lang)}</footer>
</body>
</html>
`;
}

for (const { code: lang } of intl.LANGS) {
  const dir = path.join(dist, lang === 'th' ? '' : lang, 'gifts');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(lang));
  console.log('built', path.relative(dist, dir), total, 'gifts');
}

if (process.argv.includes('--images')) (async () => {
  const todo = data.gifts.map(g => [g, webp(g), 'webp']), bad = [];
  let bytes = 0, n = 0;
  await Promise.all(Array.from({ length: 12 }, async () => {
    for (let t; (t = todo.shift());) {
      try {
        const r = await fetch(t[1], { method: 'HEAD', signal: AbortSignal.timeout(15000) });
        n++;
        bytes += Number(r.headers.get('content-length')) || 0;
        if (!r.ok || r.headers.get('content-type') !== 'image/' + t[2]) bad.push(`${t[0][0]} ${t[0][2]} ${t[2]}: HTTP ${r.status} ${r.headers.get('content-type')}`);
      } catch (e) { bad.push(`${t[0][0]} ${t[0][2]} ${t[2]}: ${e.message}`); }
    }
  }));
  console.log(`pictures checked: ${n}, average webp ${Math.round(bytes / total)} bytes, bad: ${bad.length}`);
  if (bad.length) { console.log(bad.join('\n')); process.exitCode = 1; }
})();
