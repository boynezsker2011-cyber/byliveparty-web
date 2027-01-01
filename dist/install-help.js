'use strict';
// Install steps shown when a visitor clicks an installer link. The program has no code signature,
// so Windows warns before running it. The click is not cancelled: the download starts as usual.
(() => {
  const en = document.documentElement.lang === 'en';
  const t = en ? {
    title: 'How to install: if Windows warns you',
    lead: 'Your download has started. ByLiveParty does not have a digital signature yet, so Windows may say the publisher is unknown.',
    open: 'Open the file you downloaded:',
    sample: 'Example picture, not a real button',
    blue1: 'A blue window appears. Click <b>More info</b>',
    blue2: 'Then click <b>Run anyway</b>',
    yellowTitle: 'If a window with a yellow bar appears, click <b>Yes</b>',
    blueHead: 'Windows protected your PC',
    blueText: 'Microsoft Defender SmartScreen prevented an unrecognized app from starting.',
    more: 'More info', dont: "Don't run", run: 'Run anyway',
    app: 'App', publisher: 'Publisher', unknown: 'Unknown publisher',
    uacHead: 'User Account Control',
    uacText: 'Do you want to allow this app from an unknown publisher to make changes to your device?',
    yes: 'Yes', no: 'No',
    warnTitle: 'Continue only if the file came from byliveparty.com.',
    warn: 'If Windows or your antivirus says it found a virus or a threat, stop and contact us. Do not turn your antivirus off.',
    close: 'Got it', x: 'Close'
  } : {
    title: 'วิธีติดตั้ง: ถ้า Windows ขึ้นเตือน ให้กดตามนี้',
    lead: 'เริ่มดาวน์โหลดแล้ว โปรแกรม ByLiveParty ยังไม่มีลายเซ็นดิจิทัล Windows จึงอาจขึ้นเตือนว่าไม่รู้จักผู้เผยแพร่',
    open: 'เปิดไฟล์ที่ดาวน์โหลดมา:',
    sample: 'ภาพตัวอย่าง ปุ่มในภาพกดไม่ได้',
    blue1: 'ขึ้นหน้าต่างสีน้ำเงิน ให้กด <b>ข้อมูลเพิ่มเติม (More info)</b>',
    blue2: 'แล้วกด <b>เรียกใช้ต่อไป (Run anyway)</b>',
    yellowTitle: 'ถ้ามีหน้าต่างแถบเหลืองขึ้นมา ให้กด <b>ใช่ (Yes)</b>',
    blueHead: 'Windows protected your PC',
    blueText: 'Microsoft Defender SmartScreen prevented an unrecognized app from starting.',
    more: 'More info', dont: "Don't run", run: 'Run anyway',
    app: 'App', publisher: 'Publisher', unknown: 'Unknown publisher',
    uacHead: 'User Account Control',
    uacText: 'Do you want to allow this app from an unknown publisher to make changes to your device?',
    yes: 'Yes', no: 'No',
    warnTitle: 'กดต่อเฉพาะไฟล์ที่โหลดจาก byliveparty.com เท่านั้น',
    warn: 'ถ้า Windows หรือโปรแกรมแอนตี้ไวรัสแจ้งว่าพบไวรัสหรือภัยคุกคาม ให้หยุดแล้วติดต่อแอดมิน ไม่ต้องปิดแอนตี้ไวรัส',
    close: 'เข้าใจแล้ว', x: 'ปิด'
  };
  const hi = text => `<span class="ih-hi">${text}</span>`;
  let dialog;

  function build() {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = '/install-help.css?v=1';
    document.head.append(css);
    dialog = document.createElement('dialog');
    dialog.className = 'ih-dialog';
    dialog.setAttribute('aria-labelledby', 'ih-title');
    dialog.innerHTML = `
<button type="button" class="ih-x" aria-label="${t.x}">×</button>
<h2 id="ih-title">${t.title}</h2>
<p>${t.lead}</p>
<p class="ih-file">${t.open} <code></code></p>
<ol class="ih-steps">
<li><p>${t.blue1}</p><div class="ih-win ih-blue" aria-hidden="true"><strong>${t.blueHead}</strong><span>${t.blueText}</span><span>${hi(t.more)}</span><div class="ih-btns"><i>${t.dont}</i></div></div></li>
<li><p>${t.blue2}</p><div class="ih-win ih-blue" aria-hidden="true"><strong>${t.blueHead}</strong><span>${t.app}: <em class="ih-name"></em><br>${t.publisher}: ${t.unknown}</span><div class="ih-btns"><i>${hi(t.run)}</i><i>${t.dont}</i></div></div></li>
<li><p>${t.yellowTitle}</p><div class="ih-win ih-uac" aria-hidden="true"><b>${t.uacHead}</b><div><span>${t.uacText}</span><strong class="ih-name"></strong><span>${t.publisher}: Unknown</span><div class="ih-btns"><i>${hi(t.yes)}</i><i>${t.no}</i></div></div></div></li>
</ol>
<p class="ih-note">${t.sample}</p>
<p class="ih-warn"><strong>${t.warnTitle}</strong> ${t.warn}</p>
<button type="button" class="btn solid ih-ok">${t.close}</button>`;
    for (const b of dialog.querySelectorAll('.ih-x, .ih-ok')) b.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    document.body.append(dialog);
  }

  document.addEventListener('click', e => {
    const link = e.target.closest && e.target.closest('a[href$=".exe"]');
    if (!link || typeof HTMLDialogElement !== 'function') return;
    if (!dialog) build();
    const file = decodeURIComponent(link.href.split('/').pop());
    dialog.querySelector('code').textContent = file;
    for (const el of dialog.querySelectorAll('.ih-name')) el.textContent = file;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  });
})();
