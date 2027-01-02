'use strict';
// Home page: the first-screen clip with gifts timed to it, and the phone download bar.
(() => {
  const video = document.querySelector('[data-hero-video]');
  if (!video) return;
  const stage = video.closest('.home-stage'), say = stage.querySelector('[data-hero-say]'), button = stage.querySelector('[data-hero-pause]');
  const english = document.documentElement.lang === 'en';
  // Seconds into the clip -> what is happening on screen at that moment.
  const lines = english
    ? [[0, 'A viewer sends a giant octopus'], [1.5, 'It grabs the knife'], [3.2, 'It squirts ink at the screen'], [4.4, 'Viewers send more gifts'], [5.6, 'The board fills with fish']]
    : [[0, 'คนดูส่งปลาหมึกยักษ์มา'], [1.5, 'หมึกยักษ์จับใบมีด!'], [3.2, 'พ่นหมึกใส่จอ'], [4.4, 'คนดูส่งของขวัญมาอีก'], [5.6, 'ปลาก็มาเต็มเขียง']];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let shown = -1, last = 0, stopped = motion.matches, visible = true;
  const drop = () => { stage.classList.remove('drop'); void stage.offsetWidth; stage.classList.add('drop'); };
  const tick = () => {
    const t = video.currentTime;
    let i = lines.length - 1;
    while (i && t < lines[i][0]) i--;
    if (i !== shown) {
      shown = i;
      say.textContent = lines[i][1];
      say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop');
    }
    // Gifts start falling just before the next fish arrive (4.8 s), and again when the clip loops.
    if (t < last || (last < 3.9 && t >= 3.9)) drop();
    last = t;
  };
  const apply = () => {
    if (!stopped && visible && !document.hidden) video.play().catch(() => {});
    else video.pause();
    button.textContent = stopped ? '▶' : 'Ⅱ';
    button.setAttribute('aria-label', stopped ? button.dataset.play : button.dataset.pause);
  };
  video.muted = true;
  video.addEventListener('timeupdate', tick);
  video.addEventListener('playing', () => { if (video.currentTime < .5) drop(); }, {once: true});
  button.hidden = false;
  button.addEventListener('click', () => { stopped = !stopped; apply(); });
  motion.addEventListener('change', () => { stopped = motion.matches; apply(); });
  document.addEventListener('visibilitychange', apply);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; apply(); }, {threshold: .2}).observe(video);
  apply();
})();
(() => {
  const bar = document.querySelector('[data-home-sticky]');
  const marks = [document.querySelector('.home-actions'), document.getElementById('download')].filter(Boolean);
  if (!bar || !marks.length) return;
  const seen = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target);
    bar.hidden = seen.size > 0;
  });
  marks.forEach(mark => observer.observe(mark));
})();
// Little hearts and gifts float up behind the first screen, like reactions on a LIVE.
(() => {
  const hero = document.querySelector('.home-hero');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'home-rise';
  layer.setAttribute('aria-hidden', 'true');
  const count = innerWidth < 720 ? 7 : 16;
  for (let i = 0; i < count; i++) {
    const item = document.createElement('i');
    item.textContent = i % 5 === 4 ? '✦' : '♥';
    item.style.cssText = `left:${(i * 61.8 % 100).toFixed(1)}%;font-size:${12 + i * 7 % 17}px;animation-duration:${9 + i * 5 % 8}s;animation-delay:-${i * 13 % 11}s;color:${['#ff5fd2', '#b96bff', '#6fe9ff', '#ff8fb8'][i % 4]}`;
    layer.append(item);
  }
  hero.prepend(layer);
  new IntersectionObserver(([entry]) => layer.classList.toggle('idle', !entry.isIntersecting)).observe(hero);
})();
