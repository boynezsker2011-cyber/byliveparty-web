'use strict';
// Builds /pricing/ and /en/pricing/. Run: node tools/build-pricing.cjs
// The program reads the real prices from the server. When the owner changes a price there, change PLANS
// here, the pictures dist/media/plan-*.webp and the price strip on both front pages (.price-strip).
const fs = require('fs');
const path = require('path');
const dist = path.join(__dirname, '..', 'dist');
const SITE = 'https://byliveparty.com';
const PLANS = [{ days: 1, baht: 30 }, { days: 7, baht: 149 }, { days: 30, baht: 299, best: true }];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');

const ui = {
  th: {
    locale: 'th_TH', home: '/', skip: 'ข้ามไปเนื้อหา', navLabel: 'เมนูหลัก', games: 'เกมที่รองรับ', gifts: 'ของขวัญ', price: 'ราคา', download: 'ดาวน์โหลด', langLabel: 'ภาษา', crumbLabel: 'เส้นทางหน้าเว็บ', homeName: 'หน้าแรก',
    title: 'ราคา BYLiveParty เริ่มต้น 30 บาท เล่นได้ทุกเกมที่รองรับ', desc: 'ราคา BYLiveParty รายวัน 30 บาท รายสัปดาห์ 149 บาท รายเดือน 299 บาท ใช้ได้ทุกเกมที่รองรับ จ่ายผ่าน PromptPay ในโปรแกรม',
    h1: 'ราคา BYLiveParty', lead: 'ทุกแพ็กเกจใช้ได้ทุกเกมที่รองรับ เลือกแค่จำนวนวันที่อยากเล่น',
    plan: ['รายวัน', 'รายสัปดาห์', 'รายเดือน'], days: n => `${n} วัน`, per: n => `ตกวันละประมาณ ${n} บาท`, one: 'ลองเล่นก่อนได้', best: 'คุ้มที่สุด', all: 'ทุกเกมที่รองรับ',
    alt: (p, n, b) => `แพ็กเกจ${p} ${n} วัน ${b} บาท ทุกเกมที่รองรับ`,
    how: 'สมัครยังไง?', steps: [['ดาวน์โหลดโปรแกรม', 'ติดตั้ง BYLiveParty บน Windows แล้วเข้าสู่ระบบ'], ['เลือกแพ็กเกจ', 'เปิดเมนูสมาชิก แล้วเลือกจำนวนวันที่ต้องการ'], ['จ่ายผ่าน PromptPay', 'สิทธิ์เริ่มเมื่อระบบยืนยันการชำระเงิน']],
    note: 'ราคาบนหน้านี้ ณ วันที่ 26 ธันวาคม 2569 ราคาล่าสุดแสดงในโปรแกรมก่อนชำระเงินทุกครั้ง ราคานี้ไม่รวมตัวเกม ต้องมีเกมในเครื่องแยกต่างหาก',
    safe: 'เว็บนี้ไม่รับชำระเงิน การจ่ายเงินทำในโปรแกรม BYLiveParty เท่านั้น', cta: 'ดาวน์โหลด BYLiveParty',
    terms: 'ข้อกำหนดการใช้งาน', privacy: 'นโยบายความเป็นส่วนตัว', termsUrl: '/terms/', privacyUrl: '/privacy/', footer: 'BYLiveParty ไม่ได้เป็นส่วนหนึ่งของ TikTok หรือผู้พัฒนาเกม', share: 'คุณไลฟ์ คนดูสั่งเกม BYLiveParty'
  },
  en: {
    locale: 'en_US', home: '/en/', skip: 'Skip to content', navLabel: 'Main navigation', games: 'Supported games', gifts: 'Gifts', price: 'Pricing', download: 'Download', langLabel: 'Language', crumbLabel: 'Breadcrumb', homeName: 'Home',
    title: 'BYLiveParty Pricing: All Supported Games from 30 THB', desc: 'BYLiveParty costs 30 THB for 1 day, 149 THB for 7 days or 299 THB for 30 days. Every plan covers all supported games. Pay with PromptPay in the app.',
    h1: 'BYLiveParty pricing', lead: 'Every plan covers all supported games. Just choose how many days you want.',
    plan: ['Daily', 'Weekly', 'Monthly'], days: n => n === 1 ? '1 day' : `${n} days`, per: n => `About ${n} THB per day`, one: 'Try it for a day', best: 'Best value', all: 'All supported games',
    how: 'How do I subscribe?', steps: [['Download the app', 'Install BYLiveParty on Windows and sign in.'], ['Choose a plan', 'Open the member page and pick the number of days.'], ['Pay with PromptPay', 'Access starts when the payment is confirmed.']],
    note: 'Prices on this page are from 26 December 2026. The app shows the current price before every payment. PromptPay needs a Thai bank app. Games are not included.',
    safe: 'This website does not take payments. You only pay inside the BYLiveParty app.', cta: 'Download BYLiveParty',
    terms: 'Terms of Service', privacy: 'Privacy Policy', termsUrl: '/terms/#en', privacyUrl: '/privacy/#en', footer: 'BYLiveParty is not affiliated with TikTok or the game developers.', share: 'You go LIVE. Viewers control the game. BYLiveParty'
  }
};

function card(p, i, u, en) {
  const per = Math.round(p.baht / p.days);
  // The plan pictures have Thai text, so the English page writes the same facts as text.
  const top = en ? `<div class="plan-face"><b>${u.days(p.days)}</b><strong>฿${p.baht}</strong><span>${u.all}</span></div>` : `<img src="/media/plan-${p.days}.webp" width="640" height="640" alt="${esc(u.alt(u.plan[i], p.days, p.baht))}" decoding="async">`;
  return `<li class="plan${p.best ? ' plan-best' : ''}">${p.best ? `<span class="plan-badge">${u.best}</span>` : ''}${top}<div class="plan-text"><h2>${u.plan[i]}</h2>${en ? '' : `<p>${u.days(p.days)} · ฿${p.baht}</p>`}<small>${p.days === 1 ? u.one : u.per(per)}</small></div></li>`;
}

const GAMES = [['home-sweet-home-ep2', 'Home Sweet Home EP2'], ['grounded-2', 'Grounded 2'], ['dead-by-daylight', 'Dead by Daylight'], ['repo', 'R.E.P.O.'], ['resident-evil-4', 'Resident Evil 4 Remake'], ['hands-over', 'HANDS OVER'], ['pc-store-together', 'PC Store Together']];
function page(lang) {
  const u = ui[lang], en = lang === 'en', url = SITE + (en ? '/en/pricing/' : '/pricing/'), img = `${SITE}/media/share-${lang}.jpg`;
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: u.homeName, item: SITE + u.home }, { '@type': 'ListItem', position: 2, name: u.h1, item: url }] };
  const logo = (w, x) => `<img src="/media/byliveparty-logo-48.webp" srcset="/media/byliveparty-logo-96.webp 2x, /media/byliveparty-logo-144.webp 3x" width="${w}" height="${w}" alt=""${x}><span class="brand-name">BY<span>LiveParty</span></span>`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">${en ? '<script src="/lang.js?v=1"></script>' : ''}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${u.title}</title>
<meta name="description" content="${esc(u.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="th" href="${SITE}/pricing/">
<link rel="alternate" hreflang="en" href="${SITE}/en/pricing/">
<link rel="alternate" hreflang="x-default" href="${SITE}/pricing/">
<meta property="og:type" content="website">
<meta property="og:locale" content="${u.locale}">
<meta property="og:site_name" content="BYLiveParty">
<meta property="og:title" content="${esc(u.h1)}">
<meta property="og:description" content="${esc(u.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${u.share}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/media/byliveparty-logo-96.webp">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/cinematic.css?v=39">
<link rel="stylesheet" href="/game-page.css?v=3">
<script type="application/ld+json">${json(crumbs)}</script>
<link rel="preload" href="/fonts/kanit-${en ? 'latin' : 'thai'}-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/kanit-${en ? 'latin' : 'thai'}-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/theme.css?v=4">
</head>
<body${en ? ' class="en-page"' : ''}>
<a class="skip" href="#main">${u.skip}</a>
<header class="site-header"><div class="shell nav"><a class="brand" href="${u.home}">${logo(48, '')}</a><nav aria-label="${u.navLabel}"><a href="${u.home}#games">${u.games}</a><a href="${en ? '/en' : ''}/gifts/">${u.gifts}</a><a href="${en ? '/en' : ''}/pricing/" aria-current="page">${u.price}</a><a href="${u.home}#download">${u.download}</a></nav><div class="language-switch" aria-label="${u.langLabel}"><a href="/pricing/" lang="th" hreflang="th" aria-label="ภาษาไทย"${en ? '' : ' aria-current="page"'}>TH</a><span aria-hidden="true">/</span><a href="/en/pricing/" lang="en" hreflang="en" aria-label="English"${en ? ' aria-current="page"' : ''}>EN</a></div></div></header>
<main id="main" class="shell game-page price-page">
<nav class="game-crumbs" aria-label="${u.crumbLabel}"><a href="${u.home}">${u.homeName}</a> <span aria-hidden="true">›</span> <span aria-current="page">${u.price}</span></nav>
<header><h1>${u.h1}</h1><p>${u.lead}</p></header>
<ul class="plans">
${PLANS.map((p, i) => card(p, i, u, en)).join('\n')}
</ul>
<div class="plan-cta"><a class="btn solid" href="${u.home}#download">${u.cta}</a><p>${u.safe}</p></div>
<section><h2>${u.how}</h2><ol class="steps">${u.steps.map((s, i) => `<li><span class="count">${i + 1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('')}</ol></section>
<section><h2>${en ? 'Games in every plan' : 'เกมที่เล่นได้ทุกแพ็กเกจ'}</h2><ul>${GAMES.map(([s, n]) => `<li><a href="${en ? '/en' : ''}/games/${s}/">${n}</a></li>`).join('')}</ul></section>
<p class="plan-note">${u.note}</p>
</main>
<footer class="site-footer"><div class="shell footer-inner"><a class="brand" href="${u.home}">${logo(39, ' loading="lazy"')}</a><p>${u.footer}</p></div><div class="shell" style="padding-block:.5rem"><a style="color:inherit;text-decoration:underline" href="${u.termsUrl}">${u.terms}</a> · <a style="color:inherit;text-decoration:underline" href="${u.privacyUrl}">${u.privacy}</a></div></footer>
</body>
</html>
`;
}

for (const lang of ['th', 'en']) {
  const dir = path.join(dist, lang === 'en' ? 'en' : '', 'pricing');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(lang));
  console.log('built', path.relative(dist, dir));
}
