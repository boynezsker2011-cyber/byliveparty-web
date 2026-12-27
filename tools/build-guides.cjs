'use strict';
// Builds two guides (Thai/English) into dist/guide/ and dist/en/guide/:
//   tiktok-gift-price        coin prices and a small calculator
//   stream-pc-games-tiktok   how to stream a PC game to TikTok LIVE
// Edit the text here, then run: node tools/build-guides.cjs
// Facts were read from TikTok's own pages on CHECKED. Read them again before changing that date.
const fs = require('fs');
const path = require('path');
const dist = path.join(__dirname, '..', 'dist');
const SITE = 'https://byliveparty.com', CDN = 'https://p16-webcast.tiktokcdn.com/img/';
const PUBLISHED = '2026-12-27', CHECKED = '2026-12-27';
const gifts = JSON.parse(fs.readFileSync(path.join(__dirname, 'gifts.json'), 'utf8')).gifts;

// tiktok.com/coin, opened in Thailand on CHECKED: [coins, baht]
const PACKS = [[30, 11.65], [350, 139], [700, 275], [1400, 545], [3500, 1359], [7000, 2715], [17500, 6789]];
const RATE = 545 / 1400; // baht per coin, from the 1,400 pack
const SHOW = ['Rose', 'Finger Heart', 'Perfume', 'Doughnut', 'Cap', 'Confetti', 'Corgi', 'Money Gun', 'Swan', 'Galaxy', 'Whale Diving', 'Interstellar', 'Lion', 'TikTok Universe'];
const AMOUNTS = [1, 10, 100, 1000, 10000, 100000, 1000000];

const num = n => n.toLocaleString('en-US');
const baht = n => n < 10 ? n.toFixed(2) : num(Math.round(n / (n < 1000 ? 1 : n < 10000 ? 10 : 100)) * (n < 1000 ? 1 : n < 10000 ? 10 : 100));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
const table = (label, head, rows) => `<div class="game-table" role="region" aria-label="${esc(label)}" tabindex="0"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>
${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n')}
</tbody></table></div>`;
const faq = list => `<div class="faq">${list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}</div>`;
const list = (items, tag = 'ul') => `<${tag}>\n${items.map(x => `<li>${x}</li>`).join('\n')}\n</${tag}>`;
const out = (url, text) => `<a href="${url}" rel="noopener">${text}</a>`;

const giftRows = en => SHOW.map(n => {
  const g = gifts.find(x => x[2] === n);
  if (!g) throw Error('gift not found: ' + n);
  const pic = `<img src="${CDN}${g[4]}~tplv-obj.webp" width="40" height="40" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="display:inline-block;vertical-align:middle;margin-inline-end:10px">`;
  return [`${pic}${esc(en ? g[2] : g[1] === g[2] ? g[1] : `${g[1]} (${g[2]})`)}`, num(g[3]), `${baht(g[3] * RATE)}`];
});

const calc = en => `<form class="gift-calc" id="gift-calc" onsubmit="return false">
<label><span>${en ? 'Price of your coin pack' : 'ราคาแพ็กที่เติม (บาท)'}</span><input id="calc-price" type="number" inputmode="decimal" min="0" step="any" value="545"></label>
<label><span>${en ? 'Coins in that pack' : 'จำนวนเหรียญในแพ็ก'}</span><input id="calc-pack" type="number" inputmode="numeric" min="1" value="1400"></label>
<label><span>${en ? 'Coins you want to convert' : 'จำนวนเหรียญที่อยากรู้'}</span><input id="calc-coins" type="number" inputmode="numeric" min="0" value="1000"></label>
<output id="calc-out" for="calc-price calc-pack calc-coins">${en ? '1,000 coins = about 389.29' : '1,000 เหรียญ = ประมาณ 389.29 บาท'}</output>
</form>`;
const calcScript = en => `<script>(()=>{const $=i=>document.getElementById(i),f=n=>n.toLocaleString('en-US',{maximumFractionDigits:2}),go=()=>{const p=+$('calc-price').value,k=+$('calc-pack').value,c=+$('calc-coins').value;$('calc-out').textContent=p>0&&k>0&&c>=0?f(c)+'${en ? ' coins = about ' : ' เหรียญ = ประมาณ '}'+f(c*p/k)+'${en ? '' : ' บาท'}':'${en ? 'Enter a price and a number of coins' : 'ใส่ราคาและจำนวนเหรียญก่อน'}'};$('gift-calc').addEventListener('input',go);go()})()</script>`;

const COIN = 'https://www.tiktok.com/coin', STUDIO = 'https://www.tiktok.com/studio/download', HELP = 'https://www.tiktok.com/live/studio/help/article/';
const SETUP10 = HELP + 'Before-you-go-LIVE/Set-up-LIVE-Studio-in-10-minutes', SFAQ = HELP + 'FAQ/FAQ', TROUBLE = HELP + 'FAQ/Troubleshooting-guide';
const DIAMONDS = 'https://www.tiktok.com/support/faq_detail?id=7636676986282252820', LIVEGIFTS = 'https://www.tiktok.com/support/faq_detail?id=7543897462415579704&amp;category=web_tiktok_live';

const guides = [
  {
    slug: 'tiktok-gift-price', script: calcScript,
    th: {
      title: 'ของขวัญ TikTok ราคากี่บาท? 1 เหรียญเท่ากับกี่บาท | BYLiveParty',
      desc: 'กุหลาบ TikTok ราคากี่บาท 1,000 เหรียญเท่ากับเท่าไหร่ ดูตารางราคาของขวัญจากราคาเติมเหรียญหน้าเว็บ TikTok พร้อมเครื่องคิดเลขแปลงเหรียญเป็นบาท',
      h1: 'ของขวัญ TikTok ราคากี่บาท? แปลงเหรียญเป็นเงินบาท', short: 'ราคาของขวัญ TikTok เป็นบาท',
      lead: `กุหลาบ 1 ดอกใช้ 1 เหรียญ หรือประมาณ <strong>${baht(RATE)} บาท</strong> เมื่อเติมเหรียญผ่านหน้าเว็บ TikTok ในไทย (ราคาที่เช็กวันที่ 27 ธันวาคม 2569) ราคานี้คือเงินที่คนส่งจ่าย ไม่ใช่เงินที่คนไลฟ์ได้รับ`,
      sections: () => [
        ['1 เหรียญ TikTok เท่ากับกี่บาท?', `<p>TikTok ขายเหรียญเป็นแพ็ก ราคาต่อเหรียญจึงต่างกันเล็กน้อย นี่คือราคาบน ${out(COIN, 'หน้าเติมเหรียญของ TikTok')}</p>${table('ราคาแพ็กเหรียญ', ['แพ็ก', 'ราคา', 'ตกเหรียญละ'], PACKS.map(([c, b]) => [`${num(c)} เหรียญ`, `${b.toLocaleString('en-US')} บาท`, `${(b / c).toFixed(3)} บาท`]))}<p>เติมในแอปมือถืออาจแพงกว่า เพราะหน้าเว็บของ TikTok บอกว่าเติมผ่านเว็บประหยัดได้ประมาณ 25%</p>`],
        ['เครื่องคิดเลข: แปลงเหรียญเป็นบาท', `<p>ถ้าราคาที่คุณเห็นไม่ตรงกับตาราง ให้ใส่ราคาและจำนวนเหรียญของแพ็กนั้นแทน</p>${calc(false)}${table('เหรียญเป็นบาทโดยประมาณ', ['เหรียญ', 'ประมาณกี่บาท'], AMOUNTS.map(a => [num(a), baht(a * RATE)]))}`],
        ['ราคาของขวัญ ตั้งแต่กุหลาบถึง TikTok Universe', `${table('ราคาของขวัญ ตั้งแต่กุหลาบถึง TikTok Universe', ['ของขวัญ', 'เหรียญ', 'ประมาณกี่บาท'], giftRows(false))}<p>ของขวัญและจำนวนเหรียญอาจต่างกันตามประเทศและเปลี่ยนได้ <a href="/gifts/">ดูรูปและจำนวนเหรียญของขวัญทั้งหมด</a></p>`],
        ['คนไลฟ์ได้เงินกี่บาทจากของขวัญ?', `<p>ของขวัญจะกลายเป็นเพชร (Diamonds) ในบัญชีคนไลฟ์ ${out('https://www.tiktok.com/legal/page/global/virtual-items/en', 'นโยบายของ TikTok')} บอกว่า TikTok เป็นผู้กำหนดอัตราแปลงและเปลี่ยนได้ และไม่ได้บอกตัวเลขตายตัวไว้ เว็บอื่นมักประเมินว่าคนไลฟ์ได้ราวครึ่งหนึ่ง แต่ตัวเลขนี้ไม่ใช่ข้อมูลทางการ</p><p>ยอดจริงของคุณดูได้ในแอป TikTok: โปรไฟล์ → เมนู ☰ → ยอดคงเหลือ → รางวัล LIVE ${out(DIAMONDS, 'อ่านเรื่องเพชรจาก TikTok')}</p>`],
        ['ทำให้ของขวัญชิ้นเล็กสนุกขึ้น', '<p>กุหลาบราคาไม่ถึงบาทก็ทำให้ไลฟ์สนุกได้ ถ้าส่งแล้วเกิดอะไรขึ้นในเกมจริง BYLiveParty ให้คุณเลือกว่าของขวัญชิ้นไหนจะเรียกผี ส่งลูกค้าเข้าร้าน หรือเติมกระสุน ตั้งของชิ้นเล็กไว้กับเหตุการณ์เบา คนดูจะกล้าลองมากขึ้น</p><p><a href="/guide/tiktok-live-gifts/">ดูวิธีตั้งของขวัญให้สั่งเกม</a></p>'],
        ['คำถามที่พบบ่อย', faq([
          ['กุหลาบ 100 ดอกกี่บาท?', `100 เหรียญ หรือประมาณ ${baht(100 * RATE)} บาท จากราคาเติมผ่านเว็บที่เช็กไว้`],
          ['ต้องอายุเท่าไหร่ถึงส่งหรือรับของขวัญได้?', `TikTok กำหนดไว้ที่ 18 ปีขึ้นไป ${out(LIVEGIFTS, 'อ่านเงื่อนไขของขวัญ LIVE')}`],
          ['ส่งของขวัญแล้วขอเหรียญคืนได้ไหม?', 'ตามนโยบายของ TikTok ของขวัญที่ส่งแล้วเปลี่ยนกลับเป็นเหรียญหรือเงินไม่ได้']
        ])]
      ]
    },
    en: {
      title: 'TikTok Gift Prices: What Is a Rose or 1,000 Coins Worth? | BYLiveParty',
      desc: 'A Rose costs 1 coin on TikTok LIVE. See coin values from small to big gifts, convert coins to your own currency, and learn what creators really receive.',
      h1: 'TikTok gift prices: how much are coins and gifts worth?', short: 'TikTok gift prices and coin calculator',
      lead: 'A Rose costs <strong>1 coin</strong>, a Galaxy 1,000 and a Lion 29,999. What a coin costs in money depends on your country, so use the calculator with the price you see. This is what the sender pays, not what the creator receives.',
      sections: () => [
        ['Convert TikTok coins to your currency', `<p>Open ${out(COIN, 'TikTok’s coin page')}, pick any pack, and type in its price and number of coins. The example is the 1,400-coin pack in Thailand, in Thai baht.</p>${calc(true)}`],
        ['Coin values, from a Rose to a TikTok Universe', `${table('Coin values, from a Rose to a TikTok Universe', ['Gift', 'Coins', 'About, in Thai baht'], giftRows(true))}<p>Gifts and coin values differ by country and can change. <a href="/en/gifts/">See pictures and coin values for every gift in our list</a>.</p>`],
        ['Example: what coins cost in Thailand', `<p>These are the packs we saw on TikTok’s website in Thailand on 27 December 2026. Bigger packs are only slightly cheaper per coin.</p>${table('Coin packs in Thailand', ['Pack', 'Price', 'Per coin'], PACKS.map(([c, b]) => [`${num(c)} coins`, `${b.toLocaleString('en-US')} THB`, `${(b / c).toFixed(3)} THB`]))}<p>Topping up inside the phone app can cost more. TikTok’s website says buying there saves about 25%.</p>`],
        ['How much does the creator get?', `<p>Gifts turn into Diamonds in the creator’s account. ${out('https://www.tiktok.com/legal/page/global/virtual-items/en', 'TikTok’s policy')} says TikTok sets the conversion rate and can change it, and it gives no fixed number. Other websites often estimate that creators keep about half, but that is not an official figure.</p><p>To see your real balance in the TikTok app: Profile → Menu ☰ → Balance → LIVE rewards. ${out(DIAMONDS, 'Read about Diamonds on TikTok')}.</p>`],
        ['Make a 1-coin gift matter', '<p>A Rose is cheap, but it can still be the best moment of a stream if something happens in your game. BYLiveParty lets you choose which gift sends a ghost, brings a customer into your shop or gives you ammo. Put small gifts on light events, so new viewers dare to try.</p><p><a href="/en/guide/tiktok-live-gifts/">See how to make gifts control your game</a></p>'],
        ['Frequently asked questions', faq([
          ['How much is a Rose on TikTok LIVE?', `1 coin. In Thailand that was about ${baht(RATE)} baht on 27 December 2026. Use the calculator for your own currency.`],
          ['How old do you have to be to send or receive gifts?', `At least 18, or 19 in South Korea. ${out(LIVEGIFTS, 'Read TikTok’s LIVE Gift rules')}.`],
          ['Can I turn a gift back into coins?', 'No. TikTok’s policy says gifts cannot be exchanged for coins or cash.']
        ])]
      ]
    }
  },
  {
    slug: 'stream-pc-games-tiktok',
    th: {
      title: 'วิธีไลฟ์เกมในคอมลง TikTok ด้วย LIVE Studio | BYLiveParty',
      desc: 'ไลฟ์เกม PC ลง TikTok ต้องมีผู้ติดตามกี่คน ใช้คอมสเปกไหน ตั้งภาพและเสียงยังไง พร้อมวิธีแก้ไลฟ์ไม่มีเสียงเกม และไม่มีสิทธิ์เข้าถึง LIVE Studio',
      h1: 'วิธีไลฟ์เกมในคอมลง TikTok ทีละขั้น', short: 'วิธีไลฟ์เกมในคอมลง TikTok',
      lead: 'ใช้ TikTok LIVE Studio ซึ่งเป็นโปรแกรมของ TikTok เอง หน้านี้รวมเงื่อนไข สเปกคอม การตั้งภาพและเสียง และวิธีแก้ปัญหาที่เจอบ่อย ข้อมูลจากหน้าช่วยเหลือของ TikTok ที่เช็กวันที่ 27 ธันวาคม 2569',
      sections: () => [
        ['ต้องมีผู้ติดตามกี่คนถึงไลฟ์ในคอมได้?', `<p>TikTok บอกว่าในประเทศส่วนใหญ่ ใช้ LIVE Studio ได้เมื่อบัญชีมีอายุอย่างน้อย <strong>30 วัน</strong> และมีผู้ติดตาม <strong>50 คนขึ้นไป</strong> (${out(SETUP10, 'หน้าช่วยเหลือที่อัปเดต 26 พ.ย. 2569')}) เงื่อนไขต่างกันได้ตามประเทศ และต้องอายุ 18 ปีขึ้นไป</p><p>เช็กของบัญชีคุณเองได้แน่นอนที่สุด: เปิดแอป TikTok แตะ + เลื่อนไปที่ LIVE แล้วแตะขอสิทธิ์ไลฟ์ ข้อที่ยังไม่ผ่านจะเป็นสีเทา</p>`],
        ['คอมต้องแรงแค่ไหน?', `${table('สเปกคอมสำหรับ LIVE Studio', ['', 'ขั้นต่ำ', 'ไลฟ์เกม'], [
          ['CPU', 'Core i3 รุ่น 9 หรือ Ryzen 5 3000', 'Core i5 รุ่น 11 หรือ Ryzen 5 5000'],
          ['การ์ดจอ', 'GTX 10 Series หรือ AMD Radeon', 'RTX 30 Series หรือ RX 6000 Series'],
          ['แรม', '8 GB', '8 GB ขึ้นไป (แนะนำเผื่อไว้ให้เกมด้วย)'],
          ['ระบบ', 'Windows 10 64 บิตขึ้นไป', 'Windows 10 64 บิตขึ้นไป'],
          ['เน็ตขาขึ้น', '–', '7 Mbps ขึ้นไป สำหรับ 1080p']
        ])}<p>สเปกจาก ${out(STUDIO, 'หน้าดาวน์โหลดของ TikTok')} เกมกับโปรแกรมไลฟ์ทำงานพร้อมกัน คอมจึงต้องไหวทั้งสองอย่าง</p>`],
        ['ตั้งค่าไลฟ์เกมครั้งแรก', list([
          `<strong>ลง LIVE Studio</strong> จาก ${out(STUDIO, 'เว็บ TikTok')} แล้วล็อกอินบัญชีที่จะไลฟ์`,
          '<strong>เปิดเกมก่อน</strong> แล้วกดเพิ่มแหล่งภาพ (Add source) เลือกหน้าจอหรือหน้าต่างเกมมาวางในฉาก',
          '<strong>จัดภาพ</strong> ให้คนดูในมือถือเห็นชัด เลือกแนวตั้ง แนวนอน หรือสองแบบพร้อมกัน',
          '<strong>ตั้งเสียง</strong> ใน Audio mixer ให้มีทั้งไมค์และเสียงเกม แล้วเปิดตัวลดเสียงรบกวน',
          '<strong>ดูตัวอย่างแบบมือถือ</strong> (Mobile preview) และกดทดสอบเสียงก่อนทุกครั้ง',
          '<strong>ใส่ชื่อ หัวข้อ และภาพปก</strong> แล้วกดเริ่มไลฟ์'
        ], 'ol') + '<p>เริ่มที่ 1080p 30 FPS บิตเรต 4,000 kbps ตามที่ TikTok แนะนำ ถ้ากระตุกให้ลดเป็น 720p</p>'],
        ['ไลฟ์แล้วไม่มีเสียงเกม แก้ยังไง?', list([
          'เปิด Audio mixer ดูว่าเสียงคอมไม่ได้ปิดอยู่ และระดับเสียงไม่ต่ำเกินไป',
          'เช็กว่าเสียงเกมออกหูฟังหรือลำโพงตัวเดียวกับที่เลือกใน LIVE Studio',
          'ในตั้งค่า Audio เลือกจับเสียงเฉพาะโปรแกรมได้ ถ้าเลือกโปรแกรมอื่นไว้ เสียงเกมจะถูกปิด ให้เลือกเกมที่กำลังเล่น',
          'กดทดสอบเสียงอีกครั้งก่อนเริ่มไลฟ์'
        ]) + `<p>${out(SFAQ, 'อ่านคำตอบเรื่องเสียงจาก TikTok')}</p>`],
        ['ให้คนดูเล่นไปกับคุณ', '<p>LIVE Studio ส่งภาพและเสียง ส่วน BYLiveParty ทำให้ของขวัญ ไลก์ และการติดตามสั่งเหตุการณ์ในเกมได้ ใช้พร้อมกันได้ ไม่ต้องเปลี่ยนโปรแกรมไลฟ์ เช่น ส่งกุหลาบแล้วผีโผล่ใน Home Sweet Home EP2 หรือไลก์ครบแล้วได้อาหารใน Grounded 2</p><p><a href="/guide/tiktok-live-gifts/">ดูวิธีตั้งของขวัญให้สั่งเกม</a></p>'],
        ['คำถามที่พบบ่อย', faq([
          ['ขึ้นว่าไม่มีสิทธิ์เข้าถึง LIVE Studio ทำยังไง?', 'กดขอสิทธิ์ในโปรแกรมหรือในแอป แล้วดูข้อที่เป็นสีเทาว่าขาดอะไร เมื่อครบแล้วค่อยขอใหม่ บัญชีที่ได้สิทธิ์ทดลอง TikTok ให้ไลฟ์อย่างน้อย 25 นาที 2 ครั้งในสัปดาห์แรก ไม่อย่างนั้นสิทธิ์จะหมด'],
          ['ใช้ OBS แทนได้ไหม?', 'ได้ถ้าบัญชีของคุณมีสตรีมคีย์จาก TikTok ถ้าไม่มี ให้ใช้ LIVE Studio ซึ่งนำเข้าฉากจาก OBS ได้'],
          ['ไลฟ์แล้วเกมกระตุก?', `ปิดโปรแกรมที่ไม่ใช้ เลือกตัวเข้ารหัสของการ์ดจอ แล้วลดเป็น 720p ${out(TROUBLE, 'ดูวิธีแก้จาก TikTok')}`],
          ['BYLiveParty ใช้ไลฟ์แทน LIVE Studio ได้ไหม?', 'ไม่ได้ครับ BYLiveParty เชื่อมของขวัญกับเกมเท่านั้น คุณยังต้องใช้โปรแกรมไลฟ์ตามปกติ']
        ])]
      ]
    },
    en: {
      title: 'How to Stream PC Games on TikTok LIVE: Setup Guide | BYLiveParty',
      desc: 'Stream PC games to TikTok with LIVE Studio: follower and age rules, PC specs, video and audio setup, and fixes when viewers can’t hear your game.',
      h1: 'How to stream PC games on TikTok LIVE', short: 'How to stream PC games on TikTok LIVE',
      lead: 'Use TikTok LIVE Studio, TikTok’s own desktop app. This guide covers the access rules, PC specs, video and audio setup, and common problems. Facts are from TikTok’s help pages, checked on 27 December 2026.',
      sections: () => [
        ['How many followers do you need?', `<p>TikTok says that in most regions you can use LIVE Studio once your account is at least <strong>30 days old</strong> and has <strong>50 or more followers</strong> (${out(SETUP10, 'help page updated 26 November 2026')}). Rules differ by country, and you must be at least 18.</p><p>The surest check is your own account: open the TikTok app, tap +, swipe to LIVE and tap Get access to go LIVE. Anything you still need is shown in gray.</p>`],
        ['What PC do you need?', `${table('PC specs for LIVE Studio', ['', 'Minimum', 'Gaming LIVE'], [
          ['CPU', 'Core i3 9th Gen or Ryzen 5 3000', 'Core i5 11th Gen or Ryzen 5 5000'],
          ['Graphics', 'GTX 10 Series or AMD Radeon', 'RTX 30 Series or RX 6000 Series'],
          ['Memory', '8 GB', '8 GB or more (leave room for the game)'],
          ['System', '64-bit Windows 10 or newer', '64-bit Windows 10 or newer'],
          ['Upload speed', '–', '7 Mbps or more for 1080p']
        ])}<p>Specs from ${out(STUDIO, 'TikTok’s download page')}. The game and the stream run at the same time, so your PC has to handle both.</p>`],
        ['Set up your first game stream', list([
          `<strong>Install LIVE Studio</strong> from ${out(STUDIO, 'TikTok’s website')} and log in with the account you will stream from.`,
          '<strong>Start the game first.</strong> Then click Add source and place your screen or the game window in the scene.',
          '<strong>Arrange the picture</strong> for people watching on phones: portrait, landscape or dual layout.',
          '<strong>Set the sound</strong> in the audio mixer. You need both your microphone and the game. Turn on noise suppression.',
          '<strong>Check the mobile preview</strong> and run the audio test every time.',
          '<strong>Add a title, topic and cover</strong>, then go LIVE.'
        ], 'ol') + '<p>Start with 1080p, 30 FPS and 4,000 kbps, as TikTok recommends. If it stutters, drop to 720p.</p>'],
        ['Viewers can’t hear the game?', list([
          'Open the audio mixer. Make sure computer sound is not muted and the level is not too low.',
          'Check that the game plays through the same headphones or speakers you selected in LIVE Studio.',
          'In the audio settings you can capture sound from one app only. Everything else is then muted, so make sure your game is the one selected.',
          'Run the audio test again before you go LIVE.'
        ]) + `<p>${out(SFAQ, 'Read TikTok’s answers about sound')}</p>`],
        ['Let viewers play along', '<p>LIVE Studio sends the picture and sound. BYLiveParty lets gifts, likes and follows trigger events inside the game, and the two run side by side. A Rose can send a ghost in Home Sweet Home EP2, or a like goal can drop food in Grounded 2.</p><p><a href="/en/guide/tiktok-live-gifts/">See how to make gifts control your game</a></p>'],
        ['Frequently asked questions', faq([
          ['LIVE Studio says I don’t have access. What now?', 'Request access in the app and look for the requirements shown in gray. Apply again once you meet them. If you have trial access, TikTok asks you to go LIVE for at least 25 minutes, twice in the first week, or the access is removed.'],
          ['Can I use OBS instead?', 'Yes, if TikTok has given your account a stream key. If not, use LIVE Studio, which can import your OBS scenes.'],
          ['The game stutters while I stream', `Close apps you don’t need, use your graphics card’s encoder and drop to 720p. ${out(TROUBLE, 'See TikTok’s troubleshooting guide')}.`],
          ['Can BYLiveParty replace LIVE Studio?', 'No. BYLiveParty only connects gifts to the game. You still need your usual streaming app.']
        ])]
      ]
    }
  }
];

const GAMES = [['home-sweet-home-ep2', 'Home Sweet Home EP2'], ['grounded-2', 'Grounded 2'], ['resident-evil-4', 'Resident Evil 4 Remake'], ['hands-over', 'HANDS OVER'], ['pc-store-together', 'PC Store Together']];

function page(g, lang) {
  const t = g[lang], en = lang === 'en', pre = en ? '/en' : '', home = en ? '/en/' : '/', pth = `/guide/${g.slug}/`, url = SITE + pre + pth;
  const u = en
    ? { skip: 'Skip to content', nav: 'Main navigation', games: 'Supported games', gifts: 'Gifts', price: 'Pricing', how: 'How it works', dl: 'Download', lang: 'Language', crumb: 'Breadcrumb', home: 'Home', cta: 'Download BYLiveParty', more: 'Read next', setup: 'TikTok LIVE gift trigger setup guide', list: 'TikTok LIVE gift pictures and coins', by: 'Setup by game', terms: 'Terms of Service', privacy: 'Privacy Policy', h: '#en', foot: 'BYLiveParty is not affiliated with TikTok or the game developers.', share: 'You go LIVE. Viewers control the game. BYLiveParty' }
    : { skip: 'ข้ามไปเนื้อหา', nav: 'เมนูหลัก', games: 'เกมที่รองรับ', gifts: 'ของขวัญ', price: 'ราคา', how: 'วิธีใช้งาน', dl: 'ดาวน์โหลด', lang: 'ภาษา', crumb: 'เส้นทางหน้าเว็บ', home: 'หน้าแรก', cta: 'ดาวน์โหลด BYLiveParty', more: 'อ่านต่อ', setup: 'คู่มือตั้งของขวัญและไลก์ TikTok LIVE ให้สั่งเกม', list: 'รูปของขวัญ TikTok LIVE พร้อมจำนวนเหรียญ', by: 'วิธีตั้งค่าแยกตามเกม', terms: 'ข้อกำหนดการใช้งาน', privacy: 'นโยบายความเป็นส่วนตัว', h: '', foot: 'BYLiveParty ไม่ได้เป็นส่วนหนึ่งของ TikTok หรือผู้พัฒนาเกม', share: 'คุณไลฟ์ คนดูสั่งเกม BYLiveParty' };
  const org = { '@type': 'Organization', name: 'BYLiveParty', url: `${SITE}/`, logo: { '@type': 'ImageObject', url: `${SITE}/media/byliveparty-logo.webp` } };
  const img = `${SITE}/media/share-${lang}.jpg`;
  const article = { '@context': 'https://schema.org', '@type': 'Article', headline: t.h1, description: t.desc, image: img, datePublished: PUBLISHED, dateModified: CHECKED, inLanguage: lang, mainEntityOfPage: url, author: org, publisher: org };
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: u.home, item: SITE + home }, { '@type': 'ListItem', position: 2, name: t.short, item: url }] };
  const logo = (w, x) => `<img src="/media/byliveparty-logo-48.webp" srcset="/media/byliveparty-logo-96.webp 2x, /media/byliveparty-logo-144.webp 3x" width="${w}" height="${w}" alt=""${x}><span class="brand-name">BY<span>LiveParty</span></span>`;
  const other = guides.find(x => x !== g);
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">${en ? '<script src="/lang.js?v=1"></script>' : ''}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="th" href="${SITE}${pth}">
<link rel="alternate" hreflang="en" href="${SITE}/en${pth}">
<link rel="alternate" hreflang="x-default" href="${SITE}${pth}">
<meta property="og:type" content="article">
<meta property="og:locale" content="${en ? 'en_US' : 'th_TH'}">
<meta property="og:site_name" content="BYLiveParty">
<meta property="og:title" content="${esc(t.h1)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${u.share}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/media/byliveparty-logo-96.webp">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/cinematic.css?v=39">
<link rel="stylesheet" href="/game-page.css?v=2">
<script type="application/ld+json">${json(article)}</script>
<script type="application/ld+json">${json(crumbs)}</script>
<link rel="preload" href="/fonts/kanit-${en ? 'latin' : 'thai'}-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/kanit-${en ? 'latin' : 'thai'}-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/theme.css?v=4">
</head>
<body${en ? ' class="en-page"' : ''}>
<a class="skip" href="#main">${u.skip}</a>
<header class="site-header"><div class="shell nav"><a class="brand" href="${home}">${logo(48, '')}</a><nav aria-label="${u.nav}"><a href="${home}#games">${u.games}</a><a href="${pre}/gifts/">${u.gifts}</a><a class="nav-price" href="${pre}/pricing/">${u.price}</a><a href="${pre}/guide/tiktok-live-gifts/">${u.how}</a><a href="${home}#download">${u.dl}</a></nav><div class="language-switch" aria-label="${u.lang}"><a href="${pth}" lang="th" hreflang="th" aria-label="ภาษาไทย"${en ? '' : ' aria-current="page"'}>TH</a><span aria-hidden="true">/</span><a href="/en${pth}" lang="en" hreflang="en" aria-label="English"${en ? ' aria-current="page"' : ''}>EN</a></div></div></header>
<main id="main" class="shell game-page guide-long">
<nav class="game-crumbs" aria-label="${u.crumb}"><a href="${home}">${u.home}</a> <span aria-hidden="true">›</span> <span aria-current="page">${t.short}</span></nav>
<header><h1>${t.h1}</h1><p>${t.lead}</p></header>
${t.sections().map(([h, b]) => `<section><h2>${h}</h2>${b}</section>`).join('\n')}
<section><a class="btn solid" href="${home}#download">${u.cta}</a></section>
<section><h2>${u.more}</h2><ul><li><a href="${pre}/guide/tiktok-live-gifts/">${u.setup}</a></li><li><a href="${pre}/guide/${other.slug}/">${other[lang].short}</a></li><li><a href="${pre}/gifts/">${u.list}</a></li><li>${u.by}: ${GAMES.map(([s, n]) => `<a href="${pre}/games/${s}/">${n}</a>`).join(' · ')}</li></ul></section>
</main>
<footer class="site-footer"><div class="shell footer-inner"><a class="brand" href="${home}">${logo(39, ' loading="lazy"')}</a><p>${u.foot}</p></div><div class="shell" style="padding-block:.5rem"><a style="color:inherit;text-decoration:underline" href="${pre}/pricing/">${u.price}</a> · <a style="color:inherit;text-decoration:underline" href="/terms/${u.h}">${u.terms}</a> · <a style="color:inherit;text-decoration:underline" href="/privacy/${u.h}">${u.privacy}</a></div></footer>
${g.script ? g.script(en) + '\n' : ''}</body>
</html>
`;
}

for (const g of guides) for (const lang of ['th', 'en']) {
  const dir = path.join(dist, lang === 'en' ? 'en' : '', 'guide', g.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(g, lang));
  console.log('built', path.relative(dist, dir), '| title', g[lang].title.length, '| description', g[lang].desc.length);
}
