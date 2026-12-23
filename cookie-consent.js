// Analytics consent banner. Shows on first visit (no stored choice), lets the
// visitor accept or decline Google Analytics, and can be reopened anytime via
// any element with class "js-cookie-prefs" (the footer link uses this).
(function () {
  var KEY = 'rr_consent';
  var scriptEl = document.currentScript;
  var privacyHref = (scriptEl && scriptEl.getAttribute('data-privacy-href')) || 'privacy.html';
  var banner = null;

  function getConsent() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function setConsent(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: value === 'granted' ? 'granted' : 'denied'
      });
    }
  }

  function injectStyles() {
    if (document.getElementById('rr-cc-style')) return;
    var style = document.createElement('style');
    style.id = 'rr-cc-style';
    style.textContent =
      '.rr-cc-banner{position:fixed;left:0;right:0;bottom:0;z-index:999;' +
      'background:#151a1f;border-top:1px solid #2a323b;color:#e7ebef;' +
      'font:15px/1.5 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;' +
      'padding:18px 20px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;' +
      'justify-content:space-between;}' +
      '.rr-cc-banner[hidden]{display:none;}' +
      '.rr-cc-text{flex:1 1 360px;margin:0;color:#9aa6b2;font-size:.92rem;}' +
      '.rr-cc-text a{color:#ef3b2d;}' +
      '.rr-cc-actions{display:flex;gap:10px;flex-wrap:wrap;}' +
      '.rr-cc-btn{font:600 .9rem Inter,system-ui,sans-serif;padding:10px 18px;' +
      'border:0;cursor:pointer;background:#ef3b2d;color:#111;' +
      'clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);}' +
      '.rr-cc-btn:hover{background:#ff6b5e;}' +
      '.rr-cc-btn.rr-cc-ghost{background:transparent;color:#e7ebef;border:1px solid #2a323b;' +
      'clip-path:none;padding:9px 17px;}' +
      '.rr-cc-btn.rr-cc-ghost:hover{border-color:#ef3b2d;}';
    document.head.appendChild(style);
  }

  function buildBanner() {
    var el = document.createElement('div');
    el.className = 'rr-cc-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Cookie preferences');
    el.hidden = true;
    el.innerHTML =
      '<p class="rr-cc-text">We use Google Analytics to understand how visitors use this site. ' +
      'No ads, and we never sell data. <a href="' + privacyHref + '">Privacy &amp; cookie policy</a></p>' +
      '<div class="rr-cc-actions">' +
        '<button type="button" class="rr-cc-btn rr-cc-ghost" data-rr-decline>Decline</button>' +
        '<button type="button" class="rr-cc-btn" data-rr-accept>Accept analytics</button>' +
      '</div>';
    document.body.appendChild(el);
    el.querySelector('[data-rr-accept]').addEventListener('click', function () {
      setConsent('granted');
      hide();
    });
    el.querySelector('[data-rr-decline]').addEventListener('click', function () {
      setConsent('denied');
      hide();
    });
    return el;
  }

  function show() { banner.hidden = false; }
  function hide() { banner.hidden = true; }

  function init() {
    injectStyles();
    banner = buildBanner();
    if (!getConsent()) show();
    document.querySelectorAll('.js-cookie-prefs').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        show();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
