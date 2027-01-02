'use strict';
// "LIVE now" on the home pages: channels that are LIVE with the program. Nobody LIVE, or no answer: the section stays hidden.
(() => {
  const API = 'https://api.byliveparty.com';
  const section = document.querySelector('[data-live-now]');
  if (!section) return;
  const list = section.querySelector('[data-live-list]'), count = section.querySelector('[data-live-count]');
  const english = document.documentElement.lang === 'en';
  const GAMES = {
    'pc-store': ['PC Store Simulator'], 'hands-over': ['HANDS OVER'], 'home-sweet-home-2': ['Home Sweet Home EP2'], grounded2: ['Grounded 2'], 'resident-evil-4': ['Resident Evil 4'],
    'dead-by-daylight': ['Dead by Daylight'], repo: ['R.E.P.O.'], beachhead: ['BeachHead'], shieldwall: ['Shieldwall'],
    'supermarket-jaidee': ['ซูเปอร์ใจดี', 'Super Jaidee'], 'mooping-jaidee': ['หมูปิ้งใจดี', 'Moo Ping Jaidee'], 'rice-jaidee': ['ทำนาใจดี', 'Rice Jaidee'],
    'egg-jaidee': ['โจรไข่ใจดี', 'Egg Jaidee'], 'rubber-jaidee': ['กรีดยาง', 'Rubber Jaidee'], 'fish-jaidee': ['สับปลาใจดี', 'Fish Jaidee'],
  };
  const gameName = id => { const n = Object.hasOwn(GAMES, id) && GAMES[id]; return n ? n[english && n[1] ? 1 : 0] : english ? 'Playing with BYLiveParty' : 'เล่นกับ BYLiveParty'; };
  const lasted = s => {
    const m = Math.max(1, Math.floor(s / 60)), h = Math.floor(m / 60), r = m % 60;
    if (english) return h ? `LIVE for ${h} h ${r} min` : `LIVE for ${m} min`;
    return h ? `ไลฟ์มา ${h} ชม. ${r} นาที` : `ไลฟ์มา ${m} นาที`;
  };
  const make = (tag, name, text) => { const e = document.createElement(tag); if (name) e.className = name; if (text) e.textContent = text; return e; };
  const card = (row, now) => {
    const a = make('a', 'live-card'), face = make('span', 'live-face', row.channel.replace(/^[_.]+/, '').charAt(0).toUpperCase() || '@'), words = make('span', 'live-words');
    a.href = `https://www.tiktok.com/@${row.channel}/live`; a.target = '_blank'; a.rel = 'noopener nofollow';
    if (String(row.picture).startsWith(API + '/v2/notices?livepic=')) {
      const img = new Image(64, 64); img.alt = ''; img.decoding = 'async'; img.referrerPolicy = 'no-referrer'; img.onerror = () => img.remove(); img.src = row.picture; face.append(img);
    }
    words.append(make('b', '', '@' + row.channel), make('span', 'live-game', gameName(row.game)), make('small', '', lasted(now - row.since)));
    a.append(face, words, make('span', 'live-go', english ? 'Watch' : 'ดูไลฟ์'));
    const li = make('li'); li.append(a); return li;
  };
  let failed = 0, timer = 0;
  const draw = data => {
    const rows = data.live.filter(r => r && /^[A-Za-z0-9_.]{1,40}$/.test(r.channel) && Number.isFinite(r.since)).slice(0, 24);
    list.replaceChildren(...rows.map(r => card(r, data.server_time)));
    count.textContent = english ? `${rows.length} LIVE` : `${rows.length} ช่อง`;
    section.hidden = !rows.length;
  };
  const load = async () => {
    clearTimeout(timer);
    if (document.hidden) return;
    try {
      const r = await fetch(API + '/v2/notices?live=1', { credentials: 'omit', cache: 'no-store', signal: AbortSignal.timeout(8000) });
      const data = r.ok && await r.json();
      if (!data || !Array.isArray(data.live) || !Number.isFinite(data.server_time)) throw new Error('no list');
      failed = 0; draw(data);
    } catch { if (++failed > 1) section.hidden = true; }
    clearTimeout(timer); timer = setTimeout(load, 60000);
  };
  document.addEventListener('visibilitychange', load);
  load();
})();
