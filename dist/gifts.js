// Search, filter, sort and download for /gifts/ and /en/gifts/. The full list is in the page, so it also works without this file.
(() => {
  const $ = id => document.getElementById(id);
  const list = $('gift-list'), q = $('gift-q'), sort = $('gift-sort'), count = $('gift-count'), more = $('gift-more');
  const ranges = [...document.querySelectorAll('.gift-range button')];
  const items = [...list.children].map((el, i) => {
    const name = el.querySelector('b').textContent, sub = el.querySelector('small');
    return { el, i, name, coins: Number(el.dataset.c), text: `${name} ${sub ? sub.textContent : ''}`.toLowerCase() };
  });
  const by = {
    low: (a, b) => a.coins - b.coins || a.i - b.i,
    high: (a, b) => b.coins - a.coins || a.i - b.i,
    name: (a, b) => a.name.localeCompare(b.name, document.documentElement.lang) || a.i - b.i
  };
  // Card size: l, m or s. The choice is remembered in this browser.
  const sizes = [...document.querySelectorAll('.gift-size button')];
  let size = 'l';
  try { size = localStorage.getItem('gift-size') || 'l'; } catch {}
  if (!sizes.some(b => b.dataset.size === size)) size = 'l';
  const step = () => size === 's' ? 120 : 60;
  let shown = step(), min = 0, max = Infinity;

  function draw() {
    const words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const hits = items.filter(x => x.coins >= min && x.coins <= max && words.every(w => x.text.includes(w))).sort(by[sort.value]);
    list.replaceChildren(...hits.slice(0, shown).map(x => x.el));
    count.textContent = hits.length ? count.dataset.found.replace('{n}', hits.length.toLocaleString('en-US')) : count.dataset.none;
    more.hidden = hits.length <= shown;
  }
  const restart = () => { shown = step(); draw(); };
  function resize() {
    list.dataset.size = size;
    for (const b of sizes) b.setAttribute('aria-pressed', b.dataset.size === size);
  }
  for (const b of sizes) b.addEventListener('click', () => {
    size = b.dataset.size;
    try { localStorage.setItem('gift-size', size); } catch {}
    shown = Math.max(shown, step()); resize(); draw();
  });

  q.addEventListener('input', restart);
  sort.addEventListener('change', restart);
  for (const b of ranges) b.addEventListener('click', () => {
    min = Number(b.dataset.min); max = Number(b.dataset.max);
    for (const x of ranges) x.setAttribute('aria-pressed', x === b);
    restart();
  });
  more.addEventListener('click', () => { shown += step(); draw(); });

  // Downloads. One gift is saved as a PNG, several as one ZIP file.
  const bar = $('gift-bar'), picked = $('gift-picked'), get = $('gift-get'), clear = $('gift-clear'), chosen = new Set();
  const fill = (t, o) => t.replace(/\{(\w)\}/g, (_, k) => o[k]);
  let busy = false;
  const showBar = () => { bar.hidden = !chosen.size; picked.textContent = fill(bar.dataset.picked, { n: chosen.size }); };

  async function load(url) {
    const r = await fetch(url, { referrerPolicy: 'no-referrer', credentials: 'omit' });
    if (!r.ok) throw new Error(r.status);
    return r.blob();
  }
  // TikTok sends some gifts only as WebP. Those are turned into PNG here.
  async function png(x) {
    const src = x.el.querySelector('img').src;
    let b = await load(src.replace(/~tplv-obj\.webp$/, '~tplv-obj.png')).catch(() => load(src));
    if (b.type === 'image/png') return b;
    const pic = await createImageBitmap(b), c = document.createElement('canvas');
    c.width = pic.width; c.height = pic.height; c.getContext('2d').drawImage(pic, 0, 0);
    b = await new Promise(done => c.toBlob(done, 'image/png'));
    if (!b) throw new Error('png');
    return b;
  }
  function save(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }

  const said = $('gift-said');
  let hide;

  const table = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ n >>> 1 : n >>> 1; return n; });
  const crc = u => { let c = ~0; for (const v of u) c = table[(c ^ v) & 255] ^ c >>> 8; return ~c >>> 0; };
  // Minimal ZIP without compression, because PNG files are already compressed. File names are plain ASCII.
  function zip(files) {
    const parts = [], dir = [], t = new Date(), time = t.getHours() << 11 | t.getMinutes() << 5 | t.getSeconds() >> 1, day = t.getFullYear() - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate();
    let at = 0, dirSize = 0;
    for (const [name, data] of files) {
      const n = new TextEncoder().encode(name), meta = new DataView(new ArrayBuffer(26));
      meta.setUint16(0, 20, true); meta.setUint16(6, time, true); meta.setUint16(8, day, true); meta.setUint32(10, crc(data), true);
      meta.setUint32(14, data.length, true); meta.setUint32(18, data.length, true); meta.setUint16(22, n.length, true);
      const tail = new DataView(new ArrayBuffer(14)); tail.setUint32(10, at, true);
      parts.push(new Uint8Array([80, 75, 3, 4]), meta, n, data);
      dir.push(new Uint8Array([80, 75, 1, 2, 20, 0]), meta, tail, n);
      at += 30 + n.length + data.length; dirSize += 46 + n.length;
    }
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, dirSize, true); end.setUint32(16, at, true);
    return new Blob([...parts, ...dir, end], { type: 'application/zip' });
  }

  const canCopy = !!(window.ClipboardItem && navigator.clipboard?.write);
  for (const x of items) {
    const en = x.el.querySelector('small[lang=en]')?.textContent || x.name;
    x.file = `${en.normalize('NFD').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'gift'}-${x.el.dataset.id}.png`;
    const label = document.createElement('label'), box = document.createElement('input'), one = document.createElement('button');
    label.className = 'gift-pick'; box.type = 'checkbox'; box.setAttribute('aria-label', `${list.dataset.pick} ${x.name}`); label.append(box);
    box.checked = false; box.autocomplete = 'off';
    box.addEventListener('change', () => { chosen[box.checked ? 'add' : 'delete'](x); showBar(); });
    one.className = 'gift-dl'; one.type = 'button'; one.title = one.ariaLabel = `${list.dataset.one} ${x.name}`; one.setAttribute('aria-label', one.title);
    one.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"/></svg>';
    one.addEventListener('click', async () => {
      if (one.dataset.state === 'busy') return;
      one.dataset.state = 'busy';
      try { save(await png(x), x.file); one.dataset.state = 'done'; } catch { one.dataset.state = 'fail'; }
      setTimeout(() => { delete one.dataset.state; }, 2500);
    });
    x.box = box; x.el.prepend(label); x.el.append(one);
    // The picture lies above the select area, so that right-click offers "Copy image". A click on it still selects.
    x.el.querySelector('img').addEventListener('click', () => box.click());
    if (!canCopy) continue;
    const copy = document.createElement('button');
    copy.className = 'gift-dl gift-copy'; copy.type = 'button'; copy.title = `${list.dataset.copy} ${x.name}`; copy.setAttribute('aria-label', copy.title);
    copy.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></svg>';
    copy.addEventListener('click', async () => {
      if (copy.dataset.state === 'busy') return;
      copy.dataset.state = 'busy';
      // The picture is handed over as a promise: the browser only allows the clipboard right at the click.
      try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': png(x) })]); copy.dataset.state = 'done'; said.textContent = fill(list.dataset.copied, { n: x.name }); }
      catch { copy.dataset.state = 'fail'; said.textContent = list.dataset.nocopy; }
      said.hidden = false;
      clearTimeout(hide); hide = setTimeout(() => { said.hidden = true; }, 2500);
      setTimeout(() => { delete copy.dataset.state; }, 2500);
    });
    x.el.append(copy);
  }
  clear.addEventListener('click', () => { for (const x of chosen) x.box.checked = false; chosen.clear(); showBar(); });
  get.addEventListener('click', async () => {
    if (busy || !chosen.size) return;
    busy = true; get.disabled = clear.disabled = true;
    const want = [...chosen], todo = [...want], got = new Map();
    let failed = 0;
    const tell = () => { picked.textContent = fill(bar.dataset.busy, { a: got.size, n: want.length }); };
    tell();
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let x; (x = todo.shift());) { try { got.set(x, new Uint8Array(await (await png(x)).arrayBuffer())); tell(); } catch { failed++; } }
    }));
    const files = want.filter(x => got.has(x)).map(x => [x.file, got.get(x)]);
    if (files.length === 1) save(new Blob([files[0][1]], { type: 'image/png' }), files[0][0]);
    else if (files.length) save(zip(files), `tiktok-gifts-${files.length}.zip`);
    // Keep only the failed ones selected, so pressing the button again retries them.
    for (const x of got.keys()) { x.box.checked = false; chosen.delete(x); }
    busy = false; get.disabled = clear.disabled = false; showBar();
    if (failed) picked.textContent = fill(bar.dataset.fail, { n: failed });
  });

  resize(); draw(); showBar();
  list.classList.add('ready');
})();
