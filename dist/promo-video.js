// Mini game chooser. Without this script all games are shown one below the other.
(() => {
  const bar = document.querySelector('[data-mini-tabs]'), panels = [...document.querySelectorAll('[data-mini-panel]')];
  if (!bar || !panels.length) return;
  const tabs = [...bar.querySelectorAll('button')];
  const show = (n, focus) => {
    tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === n); t.tabIndex = i === n ? 0 : -1; panels[i].hidden = i !== n; });
    if (focus) tabs[n].focus();
  };
  bar.setAttribute('role', 'tablist');
  tabs.forEach((t, i) => {
    t.setAttribute('role', 'tab');
    t.id = panels[i].id + '-tab';
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', t.id);
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show((i + d + tabs.length) % tabs.length, true); } });
  });
  bar.hidden = false;
  show(0);
})();
(() => {
  // The page ships the video with preload="none" and no autoplay: nothing downloads until play() runs on scroll.
  const videos = [...document.querySelectorAll('[data-arcade-video]')];
  if (!videos.length) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Map(videos.map(video => [video, false]));
  const update = video => {
    video.muted = true;
    video.defaultMuted = true;
    video.controls = false;
    if (motion.matches || document.hidden || !visible.get(video)) {
      video.pause();
    } else {
      const playing = video.play();
      if (playing && typeof playing.catch === 'function') playing.catch(() => {});
    }
  };
  for (const video of videos) {
    // The muted source has no audio track. Playback begins when the section comes into view.
    video.autoplay = false;
    video.controls = false;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        visible.set(entry.target, entry.isIntersecting);
        update(entry.target);
      }
    }, {threshold: 0.12});
    videos.forEach(video => observer.observe(video));
  } else {
    videos.forEach(video => {visible.set(video, true);update(video);});
  }
  document.addEventListener('visibilitychange', () => videos.forEach(update));
  if (typeof motion.addEventListener === 'function') motion.addEventListener('change', () => videos.forEach(update));
})();
