'use strict';

const thaiGameEvents = {
  beach: [
    ['ทหารบุกหาด', 'เรือทหารและพลร่มบุกเข้าฐาน', 'บุก'],
    ['รถถัง M48', 'รถถังขึ้นหาดมายิงฐาน', 'บุก'],
    ['เครื่องบินทิ้งระเบิด B-52', 'ทิ้งระเบิดใส่ฐาน', 'บุก'],
    ['หมอกหนา', 'บังสายตาคนยิง', 'แกล้ง'],
    ['มิสไซล์จากคนดู', 'มีชื่อและรูปคนส่งติดไปด้วย', 'ช่วย'],
    ['รถไฟหุ้มเกราะ', 'วิ่งมาช่วยยิงริมหาด', 'ช่วย']
  ],
  shield: [
    ['ส่งทหารบุก', 'ทหารติดชื่อและรูปคนส่ง', 'บุก'],
    ['จูเลียส ซีซาร์บุก', 'แม่ทัพดังลงสนามมาหาคุณ', 'บุก'],
    ['สปาร์ตาคัสมาช่วย', 'คนดังมารบข้างคุณ', 'ช่วย'],
    ['ย้ายไปกลางวงศัตรู', 'โดนย้ายไปอยู่กลางข้าศึก', 'แกล้ง'],
    ['เติมเลือดเต็ม', 'ฟื้นเลือดให้ผู้เล่น', 'ช่วย'],
    ['เลือกทีมจากแชต', 'พิมพ์คำเพื่อเข้าทีม แล้วส่งทหารให้ทีมตัวเอง', 'ทีม']
  ],
  dbd: [
    ['สั่งย่อ', 'เพิ่มจำนวนครั้งที่ต้องกดย่อเข้าคิว', 'แกล้ง'],
    ['หมุนวงล้อ', 'สุ่มจำนวนย่อจากช่องที่ตั้งไว้', 'ลุ้น'],
    ['สุ่ม Perk', 'สุ่ม Perk 4 ช่องให้ใส่เล่นเกมถัดไป', 'ลุ้น'],
    ['ล็อกปุ่มเดิน', 'ล็อก W A S D ตามจำนวนวินาทีที่ตั้งไว้', 'แกล้ง'],
    ['ลดคิว', 'คนดูช่วยลดจำนวนย่อที่เหลือ', 'ช่วย']
  ],
  repo: [
    ['เรียกมอนสเตอร์', 'มีชื่อและรูปคนส่งเหนือหัว', 'หลอน'],
    ['ฝนเป็ดยาง', 'เป็ดยางตกใส่ทันที', 'ป่วน'],
    ['ไฟดับ', 'ดับไฟให้ผู้เล่น', 'แกล้ง'],
    ['หุ่นขโมยของ', 'ต้องวิ่งไล่เอาของคืน', 'ป่วน'],
    ['หุ่นบอดี้การ์ด', 'มาช่วยสู้มอนสเตอร์', 'ช่วย'],
    ['เติมเลือดเต็ม', 'ฟื้นเลือดให้ผู้เล่น', 'ช่วย']
  ],
  grounded: [
    ['เสกแมงมุมใยกลม', 'เรียกแมงมุมมาป่วน', 'เสกสัตว์'],
    ['เสกแมงมุมตัวเล็ก', 'เพิ่มแมงมุมตัวเล็กในเกม', 'เสกสัตว์'],
    ['เสกมดงานแดง', 'เรียกมดงานแดงเข้ามา', 'เสกสัตว์'],
    ['เสกเต่าทอง', 'เรียกเต่าทองในพื้นที่เล่น', 'เสกสัตว์'],
    ['สุ่มแมงมุม', 'สุ่มชนิดแมงมุมที่รองรับ', 'สุ่ม'],
    ['สุ่มอาหาร', 'สุ่มไอเทมอาหารให้ผู้เล่น', 'สุ่ม'],
    ['เติมเลือดเต็ม', 'ช่วยฟื้นพลังชีวิต', 'ช่วยผู้เล่น'],
    ['ซ่อมอาวุธ', 'ซ่อมอาวุธรวมถึงที่ถืออยู่', 'ช่วยผู้เล่น'],
    ['เพิ่มแต้มวิทยาศาสตร์', 'เพิ่มแต้มให้ผู้เล่นใช้ในเกม', 'ช่วยผู้เล่น']
  ],
  hsh: [
    ['เสกผีชาวบ้าน', 'เรียกผีชาวบ้านมาป่วน', 'ส่งผี'],
    ['เสกราตรี A', 'เรียกราตรีแบบ A', 'ส่งผี'],
    ['เสกราตรี B', 'เรียกราตรีแบบ B', 'ส่งผี'],
    ['เสกเพชฌฆาต', 'เรียกผีเพชฌฆาต', 'ส่งผี'],
    ['เสกผีนักรบ', 'เรียกผีนักรบมาป่วน', 'ส่งผี'],
    ['เสกกระสือ', 'ส่งกระสือมากดดันผู้เล่น', 'ส่งผี'],
    ['ส่งเณรปราบผี', 'ปราบผีชนิดที่เปิดไว้ใน Monk Thunder', 'ช่วยผู้เล่น'],
    ['เพิ่มสมุนไพร', 'เพิ่มไอเทมสมุนไพร', 'ช่วยผู้เล่น'],
    ['เพิ่มตะปู', 'เพิ่มไอเทมตะปูในเกม', 'ช่วยผู้เล่น']
  ],
  hands: [
    ['เพิ่มจำนวนรอบ', 'เพิ่มรอบหมุนเครื่องชกมวย', 'BOX'],
    ['ลดจำนวนรอบ', 'ลดรอบหมุนเครื่องชกมวย', 'BOX'],
    ['เติมการ์ดสุ่ม', 'เพิ่มการ์ดแบบสุ่ม', 'การ์ด'],
    ['เติมการ์ดเลือกเอง', 'เพิ่มการ์ดตามชนิดที่ตั้งไว้', 'การ์ด'],
    ['สุ่มลบการ์ด', 'สุ่มนำการ์ดออกตามจำนวน', 'การ์ด'],
    ['สุ่มเปลี่ยนการ์ด', 'สลับการ์ดของผู้เล่นแบบสุ่ม', 'การ์ด'],
    ['เพิ่มปุ่มอันตราย', 'เพิ่มปุ่มเสี่ยงในโหมดขากรรไกร', 'JAWS'],
    ['ลดปุ่มอันตราย', 'ลดปุ่มเสี่ยงในโหมดขากรรไกร', 'JAWS'],
    ['รักษาตัวเอง', 'ลดจำนวนแผลในโหมดชกมวย', 'BOX']
  ],
  re4: [
    ["สุ่มศัตรู", "สุ่มเรียกศัตรูจากรายการในเกม", "ศัตรู"],
    ["สุ่มบอส", "สุ่มบอสจากรายการที่รองรับ", "บอส"],
    ["El Gigante", "เรียก El Gigante มาป่วนผู้เล่น", "บอส"],
    ["Verdugo", "เรียก Verdugo เข้ามาในเกม", "บอส"],
    ["Osmund Saddler ร่างกลายพันธุ์", "เรียกบอสในร่างกลายพันธุ์", "บอส"],
    ["สุ่มของแกล้ง", "สุ่มเหตุการณ์แกล้งจากรายการที่รองรับ", "แกล้ง"],
    ["Luis มาช่วยยิง", "ให้ Luis มาช่วยต่อสู้", "ตัวช่วย"],
    ["Ashley เดินตาม", "ให้ Ashley เดินตามตัวละคร", "ตัวช่วย"],
    ["ฟื้นฟู HP", "เติมพลังชีวิตลีออน", "ช่วย"],
    ["สเปรย์ปฐมพยาบาล 1 กระป๋อง", "เพิ่มสเปรย์ปฐมพยาบาลหนึ่งกระป๋อง", "ไอเทม"],
    ["กระสุนปืนพก 20 นัด", "เพิ่มกระสุนปืนพก 20 นัด", "ไอเทม"],
    ["สุ่มของช่วย", "สุ่มของช่วยจากรายการที่รองรับ", "ช่วย"]
  ],
  pc: [
    ['เรียกลูกค้า', 'ให้ลูกค้าเข้ามาที่ร้าน', 'หน้าร้าน'],
    ['โจรขโมยสินค้า', 'เรียกโจรมาป่วนร้าน', 'ป่วนร้าน'],
    ['เพิ่มเงิน', 'เพิ่มเงินในเกมให้ผู้เล่น', 'ช่วยร้าน'],
    ['ลดเงิน', 'ลดเงินในเกมของผู้เล่น', 'ป่วนร้าน'],
    ['เพิ่มเลเวลร้าน', 'เพิ่มเลเวลร้าน 1 ขั้น', 'ช่วยร้าน'],
    ['ลดเลเวลร้าน', 'ลดเลเวลร้าน 1 ขั้น', 'ป่วนร้าน'],
    ['ให้ลูกค้าเดินออก', 'ให้ลูกค้าที่เกิดจาก TikTok เดินออก', 'หน้าร้าน'],
    ['เปิดคิดเงินอัตโนมัติ', 'ให้ร้านคิดเงินอัตโนมัติ', 'ช่วยร้าน'],
    ['ปิดคิดเงินอัตโนมัติ', 'กลับมาคิดเงินด้วยตัวเอง', 'ป่วนร้าน']
  ]
};
const englishGameEvents = {
  beach: [
    ['Soldiers storm the beach', 'Boats and paratroopers head for your base.', 'Attack'],
    ['M48 tank', 'A tank comes ashore and fires.', 'Attack'],
    ['B-52 bomber', 'Bombs fall on your base.', 'Attack'],
    ['Thick fog', 'Hides the beach from you.', 'Prank'],
    ['Viewer missile', 'Carries the sender’s name and picture.', 'Help'],
    ['Armored train', 'Rolls in to fight beside you.', 'Help']
  ],
  shield: [
    ['Send soldiers', 'They wear the sender’s name and picture.', 'Attack'],
    ['Julius Caesar attacks', 'A famous commander comes for you.', 'Attack'],
    ['Spartacus joins you', 'A famous fighter at your side.', 'Help'],
    ['Into the enemy', 'You are moved into the middle of them.', 'Prank'],
    ['Full health', 'Restore your health.', 'Help'],
    ['Team from chat', 'Type a word to join, then send your team soldiers.', 'Team']
  ],
  dbd: [
    ['Add crouches', 'Add to the number of crouches you owe.', 'Prank'],
    ['Spin the wheel', 'Draw a number of crouches from your slices.', 'Luck'],
    ['Random perks', 'Draw four perk slots for your next match.', 'Luck'],
    ['Lock movement', 'Lock W A S D for the seconds you set.', 'Prank'],
    ['Shorten the queue', 'Viewers remove crouches for you.', 'Help']
  ],
  repo: [
    ['Summon a monster', 'With the sender’s name and picture above it.', 'Haunt'],
    ['Rubber duck rain', 'Ducks fall on you at once.', 'Disrupt'],
    ['Lights out', 'Switch off the player’s light.', 'Prank'],
    ['Thief robot', 'Chase it to get your loot back.', 'Disrupt'],
    ['Bodyguard robot', 'Fights monsters for you.', 'Help'],
    ['Full health', 'Restore the player’s health.', 'Help']
  ],
  grounded: [
    ['Spawn an orb weaver', 'Send an orb weaver to disrupt the run.', 'Creature'],
    ['Spawn a spiderling', 'Add a small spider to the game.', 'Creature'],
    ['Spawn a red worker ant', 'Send in a red worker ant.', 'Creature'],
    ['Spawn a ladybug', 'Bring a ladybug into the area.', 'Creature'],
    ['Random spider', 'Spawn one of the supported spider types.', 'Random'],
    ['Random food', 'Give the player a random food item.', 'Random'],
    ['Restore health', 'Refill the player’s health.', 'Help'],
    ['Repair weapons', 'Repair weapons, including the one in hand.', 'Help'],
    ['Add Raw Science', 'Give the player extra Raw Science.', 'Help']
  ],
  hsh: [
    ['Spawn a villager ghost', 'Send a villager ghost into the game.', 'Haunt'],
    ['Spawn Ratri A', 'Summon the first Ratri variant.', 'Haunt'],
    ['Spawn Ratri B', 'Summon the second Ratri variant.', 'Haunt'],
    ['Spawn an executioner', 'Send in the executioner ghost.', 'Haunt'],
    ['Spawn a warrior ghost', 'Bring in a warrior ghost.', 'Haunt'],
    ['Spawn a Krasue', 'Send the floating Thai ghost after the player.', 'Haunt'],
    ['Summon a novice monk', 'Defeat one of the ghost types enabled in Monk Thunder.', 'Help'],
    ['Add herbs', 'Give the player a healing item.', 'Help'],
    ['Add nails', 'Give the player more nails.', 'Help']
  ],
  hands: [
    ['Add cranks', 'Increase the boxing machine’s crank count.', 'BOX'],
    ['Remove cranks', 'Reduce the boxing machine’s crank count.', 'BOX'],
    ['Add random cards', 'Add randomly selected cards.', 'Cards'],
    ['Add selected cards', 'Add the card type you choose.', 'Cards'],
    ['Remove random cards', 'Remove a set number of cards at random.', 'Cards'],
    ['Shuffle cards', 'Randomly change the player’s cards.', 'Cards'],
    ['Add dangerous buttons', 'Make more buttons dangerous in JAWS mode.', 'JAWS'],
    ['Remove dangerous buttons', 'Reduce the number of dangerous buttons in JAWS mode.', 'JAWS'],
    ['Heal yourself', 'Reduce the player’s injuries in BOX mode.', 'BOX']
  ],
  re4: [
    ["Random enemy", "Summon a random enemy from the available list.", "Enemy"],
    ["Random boss", "Choose a random supported boss.", "Boss"],
    ["El Gigante", "Summon El Gigante to challenge the player.", "Boss"],
    ["Verdugo", "Bring Verdugo into the game.", "Boss"],
    ["Mutated Osmund Saddler", "Summon the mutated form of Osmund Saddler.", "Boss"],
    ["Random prank", "Choose a random supported disruptive effect.", "Prank"],
    ["Luis joins the fight", "Bring Luis in to help fight.", "Companion"],
    ["Ashley follows", "Have Ashley follow the player.", "Companion"],
    ["Restore health (HP)", "Restore Leon’s health.", "Help"],
    ["First aid spray ×1", "Give the player one first aid spray.", "Item"],
    ["Handgun ammo ×20", "Give the player 20 handgun rounds.", "Item"],
    ["Random support", "Choose a random supported helpful event.", "Help"]
  ],
  pc: [
    ['Call in a customer', 'Send a customer to the shop.', 'Customers'],
    ['Spawn a shoplifter', 'Send a thief to disrupt the shop.', 'Disrupt'],
    ['Add cash', 'Give the player more in-game cash.', 'Help'],
    ['Remove cash', 'Take away some in-game cash.', 'Disrupt'],
    ['Level up the shop', 'Raise the shop level by one.', 'Help'],
    ['Lower the shop level', 'Reduce the shop level by one.', 'Disrupt'],
    ['Send customers away', 'Make customers from TikTok LIVE leave.', 'Customers'],
    ['Enable auto checkout', 'Switch on automatic checkout.', 'Help'],
    ['Disable auto checkout', 'Make the player handle checkout manually.', 'Disrupt']
  ]
};
const english = document.documentElement.lang === 'en';
const gameEvents = english ? englishGameEvents : thaiGameEvents;
const eventDialog = document.getElementById('event-dialog');
const eventTitle = document.getElementById('event-title');
const eventImage = document.getElementById('event-image');
const eventList = document.getElementById('event-list');
const eventCount = document.getElementById('event-count');
let eventOpener;
// Games that have a finished clip play it, muted, beside the event list.
const gameClips = {beach: '/media/video/beachhead-popup.mp4', repo: '/media/video/repo-popup.mp4'};
function showEventClip(game, title) {
  eventDialog.querySelector('.event-clip')?.remove();
  eventDialog.classList.toggle('has-clip', !!gameClips[game]);
  if (!gameClips[game]) return;
  const video = document.createElement('video');
  video.className = 'event-clip';
  video.muted = video.loop = video.playsInline = true;
  video.disablePictureInPicture = true;
  video.setAttribute('aria-label', english ? title + ' gameplay clip, no sound' : 'คลิปตัวอย่างเกม ' + title + ' ไม่มีเสียง');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) video.controls = true;
  else video.autoplay = true;
  video.src = gameClips[game];
  eventDialog.append(video);
}
function openEvents(button, opener = button) {
    eventOpener = opener;
    eventTitle.textContent = button.querySelector('h3').textContent;
    eventImage.src = button.querySelector('img').getAttribute('src');
    const examples = gameEvents[button.dataset.game];
    eventCount.textContent = english ? examples.length + ' example events' : 'ตัวอย่าง ' + examples.length + ' เหตุการณ์';
    eventList.replaceChildren(...examples.map(([name, summary, category]) => {
      const li = document.createElement('li');
      const badge = document.createElement('span');
      badge.className = 'event-symbol';
      badge.textContent = category;
      const title = document.createElement('strong');
      const note = document.createElement('p');
      title.textContent = name;
      note.textContent = summary;
      li.append(badge, title, note);
      return li;
    }));
    showEventClip(button.dataset.game, eventTitle.textContent);
    if (!eventDialog.open) eventDialog.showModal();
    eventDialog.scrollTop = 0;
}
const gameButtons = Array.from(document.querySelectorAll('.game-trigger'));
for (const button of gameButtons) button.addEventListener('click', () => openEvents(button));
eventDialog.addEventListener('close', () => {
  if (!eventDialog.open) eventDialog.querySelector('.event-clip')?.remove();
  eventOpener?.focus();
});

const showcase = document.querySelector('#showcase.showcase');
if (showcase) {
  const stage = document.getElementById('showcase-stage');
  const frames = [...showcase.querySelectorAll('.showcase-slide')];
  const thumbs = [...showcase.querySelectorAll('.showcase-thumb')];
  const gameTitle = document.getElementById('showcase-title');
  const gameGenre = document.getElementById('showcase-genre');
  const gameCopy = document.getElementById('showcase-copy');
  const count = document.getElementById('showcase-count');
  const announcement = document.getElementById('showcase-live');
  const next = document.getElementById('showcase-next');
  const previous = document.getElementById('showcase-prev');
  const pause = document.getElementById('showcase-play');
  const eventButton = document.getElementById('showcase-events');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, interval, visible = true, hovering = false, touch = null;
  let playing = !motionPreference.matches;

  function select(index, announce = false) {
    current = (index + thumbs.length) % thumbs.length;
    const { title, genre, copy } = thumbs[current].dataset;
    frames.forEach((frame, i) => {
      frame.classList.toggle('is-current', i === current);
      frame.setAttribute('aria-hidden', String(i !== current));
    });
    thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === current)));
    gameTitle.textContent = title;
    gameGenre.textContent = genre;
    gameCopy.textContent = copy;
    count.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(thumbs.length).padStart(2, '0');
    if (announce) announcement.textContent = english ? title + ', slide ' + (current + 1) + ' of ' + thumbs.length : title + ' ภาพที่ ' + (current + 1) + ' จาก ' + thumbs.length;
  }
  function restart() {
    clearInterval(interval);
    const label = english ? (playing ? 'Pause slideshow' : 'Play slideshow') : (playing ? 'หยุดภาพเลื่อนอัตโนมัติ' : 'เล่นภาพเลื่อนอัตโนมัติ');
    pause.textContent = playing ? 'Ⅱ' : '▶';
    pause.setAttribute('aria-label', label);
    pause.title = label;
    if (playing) interval = setInterval(() => {
      if (visible && !document.hidden && !hovering && !touch && !showcase.contains(document.activeElement) && !document.querySelector('dialog[open]')) select(current + 1);
    }, 6200);
  }
  function switchTo(index) { select(index, true); restart(); }
  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => switchTo(i)));
  previous.addEventListener('click', () => switchTo(current - 1));
  next.addEventListener('click', () => switchTo(current + 1));
  pause.addEventListener('click', () => { playing = !playing; restart(); });
  showcase.addEventListener('mouseenter', () => { hovering = true; });
  showcase.addEventListener('mouseleave', () => { hovering = false; restart(); });
  showcase.addEventListener('focusout', event => { if (!showcase.contains(event.relatedTarget)) restart(); });
  showcase.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    switchTo(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  stage.addEventListener('touchstart', event => { if (event.touches.length === 1) touch = [event.touches[0].clientX, event.touches[0].clientY]; }, {passive:true});
  stage.addEventListener('touchend', event => {
    if (!touch) return;
    const [x, y] = touch;
    touch = null;
    const point = event.changedTouches[0];
    if (!point) return;
    const dx = point.clientX - x, dy = point.clientY - y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)*1.3) switchTo(current + (dx < 0 ? 1 : -1));
  }, {passive:true});
  stage.addEventListener('touchcancel', () => {touch = null;}, {passive:true});
  eventButton.addEventListener('click', () => {
    const game = gameButtons.find(button => button.dataset.game === thumbs[current].dataset.game);
    if (game) openEvents(game, eventButton);
  });
  motionPreference.addEventListener('change', event => { if (event.matches) { playing = false; restart(); } });
  if ('IntersectionObserver' in window) {
    const visibility = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }, {threshold:.1});
    visibility.observe(showcase);
  }
  restart();
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const item of entries) if (item.isIntersecting) {
      item.target.classList.add('is-seen');
      reveal.unobserve(item.target);
    }
  }, {threshold:.12});
  document.querySelectorAll('.reveal').forEach(section => reveal.observe(section));
}
