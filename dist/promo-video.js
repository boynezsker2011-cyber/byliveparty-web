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
