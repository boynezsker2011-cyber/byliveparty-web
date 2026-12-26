// Loaded only by the English pages: visitors in Thailand get the same page in Thai.
// Opening English from inside the site (the TH / EN switch) is a choice, and it is remembered.
(function () {
  'use strict';
  var choice = null, zone = '', langs = [];
  function remember(v) { choice = v; try { localStorage.setItem('byl-lang', v); } catch (e) {} }
  try { choice = localStorage.getItem('byl-lang'); } catch (e) {}
  if (document.referrer.indexOf(location.origin + '/') === 0) remember('en');
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
  langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  if (choice !== 'en' && (zone === 'Asia/Bangkok' || /^th\b/i.test(langs[0]))) {
    location.replace(location.pathname.replace(/^\/en\//, '/') + location.search + location.hash);
    return;
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.language-switch a[hreflang="th"]')) remember('th');
  });
})();
