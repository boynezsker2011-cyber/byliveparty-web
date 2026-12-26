'use strict';
(() => {
  const hero = document.getElementById('top');
  const controls = document.getElementById('hero-slide-controls');
  if (!hero || !controls) return;
  const layers = Array.from(hero.querySelectorAll('[data-hero-layer]'));
  const images = layers.map(layer => layer.querySelector('img'));
  if (layers.length === 0) return;
  const dots = Array.from(controls.querySelectorAll('[data-hero-index]'));
  const power = controls.querySelector('.hero-slide-power');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  let visible = true;
  let current = 0;
  let timer;
  let available = [0];
  const show = (index) => {
    current = index;
    hero.dataset.heroSlide = String(index);
    layers.forEach(layer => layer.classList.toggle('is-current', Number(layer.dataset.heroLayer) === index));
    dots.forEach((button, pos) => {
      if (pos === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  };
  const restart = () => {
    clearTimeout(timer);
    if (!paused && visible && !document.hidden) {
      timer = setTimeout(() => { show(available[(available.indexOf(current) + 1) % available.length]); restart(); }, 7000);
    }
  };
  const renderPower = () => {
    power.setAttribute('aria-label', paused ? power.dataset.play : power.dataset.pause);
    power.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
  };
  const start = () => {
    available = [0, ...layers.flatMap((layer, index) => images[index]?.naturalWidth ? [Number(layer.dataset.heroLayer)] : [])];
    if (available.length < 2) return;
    dots.forEach((button, index) => { button.hidden = !available.includes(index); });
    controls.hidden = false;
    show(0);
    renderPower();
    dots.forEach((button, index) => button.addEventListener('click', () => {
      show(index);
      restart();
    }));
    power.addEventListener('click', () => { paused = !paused; renderPower(); restart(); });
    reduced.addEventListener('change', (event) => { paused = event.matches; renderPower(); restart(); });
    document.addEventListener('visibilitychange', restart);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); }, {threshold:.15}).observe(hero);
    }
    restart();
  };
  Promise.all(images.map(image => {
    if (!image || image.complete) return Promise.resolve();
    return new Promise(resolve => {
      image.addEventListener('load', resolve, {once:true});
      image.addEventListener('error', resolve, {once:true});
    });
  })).then(start);
})();
