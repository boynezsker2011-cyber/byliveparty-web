(() => {
  const root = document.querySelector('[data-promo-carousel]');
  if (!root) return;
  const slides = [...root.querySelectorAll('[data-promo-slide]')];
  const tabs = [...root.querySelectorAll('[data-promo-pick]')];
  const count = root.querySelector('[data-promo-count]');
  const play = root.querySelector('[data-promo-play]');
  const live = root.querySelector('[data-promo-live]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, paused = reduce.matches, hovering = false, visible = false, timer;
  const select = (n, announce = false) => {
    current = (n + slides.length) % slides.length;
    slides.forEach((slide,i) => {
      slide.classList.toggle('is-current', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    tabs.forEach((button,i) => button.setAttribute('aria-pressed', String(i === current)));
    count.textContent = '0' + (current+1) + ' / 0' + slides.length;
    if (announce) live.textContent = tabs[current].textContent;
  };
  const restart = () => {
    clearTimeout(timer);
    play.textContent = paused ? '▶' : 'Ⅱ';
    play.setAttribute('aria-label', paused ? play.dataset.labelPlay : play.dataset.labelPause);
    if (!paused && !hovering && visible && !document.hidden && !root.contains(document.activeElement)) {
      timer = setTimeout(() => { select(current+1); restart(); }, 7500);
    }
  };
  const manual = n => { paused = true; select(n,true); restart(); };
  const fromHash = () => {
    if (location.hash === '#gift-promo') manual(1);
  };
  const stage = root.querySelector('.promo-carousel__stage');
  stage.addEventListener('mouseenter',()=>{hovering=true;restart();});
  stage.addEventListener('mouseleave',()=>{hovering=false;restart();});
  root.addEventListener('focusin',restart);
  root.addEventListener('focusout',()=>setTimeout(restart,0));
  document.addEventListener('visibilitychange',restart);
  addEventListener('hashchange',fromHash);
  tabs.forEach((tab,i)=>tab.addEventListener('click',()=>manual(i)));
  root.querySelector('[data-promo-next]').addEventListener('click',()=>manual(current+1));
  root.querySelector('[data-promo-prev]').addEventListener('click',()=>manual(current-1));
  play.addEventListener('click',()=>{paused=!paused;if(!paused)play.blur();restart();});
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;restart();},{threshold:.25}).observe(stage);
  } else { visible=true; }
  fromHash(); restart();
})();
