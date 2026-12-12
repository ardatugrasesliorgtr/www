(function () {
  'use strict';

  var LANGS = ['tr', 'en'];
  var STORAGE_KEY = 'preferred_lang';
  var T = window.TRANSLATIONS || {};
  var body = document.body;

  /* ---------- Dil ---------- */
  function readLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) { /* depolama kapalı olabilir */ }
    var nav = String(navigator.language || '').slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) !== -1 ? nav : 'en';
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1 || !T[lang]) lang = 'tr';
    var dict = T[lang];
    document.documentElement.lang = lang;

    // Yalnızca textContent kullanılır; HTML hiçbir zaman yorumlanmaz.
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (typeof v === 'string') el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-label')];
      if (typeof v === 'string') el.setAttribute('aria-label', v);
    });
    var titleKey = body.getAttribute('data-title-key');
    if (titleKey && typeof dict[titleKey] === 'string') {
      document.title = dict[titleKey] + ' · Arda Tuğra Sesli';
    }
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-checked', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* yok say */ }
  }

  setLang(readLang());

  /* ---------- Mobil menü ---------- */
  var burger = document.getElementById('burger');
  var closeNav = document.getElementById('closeNav');
  var scrim = document.getElementById('scrim');

  function openSidebar() {
    body.classList.add('nav-open');
    burger.setAttribute('aria-expanded', 'true');
  }
  function closeSidebar() {
    body.classList.remove('nav-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', openSidebar);
  closeNav.addEventListener('click', closeSidebar);
  scrim.addEventListener('click', closeSidebar);

  /* ---------- Dil menüsü (mini pencere) ---------- */
  var langs = document.querySelectorAll('.lang');
  function closeLangMenus(except) {
    langs.forEach(function (wrap) {
      if (wrap === except) return;
      wrap.querySelector('.lang-menu').hidden = true;
      wrap.querySelector('.lang-btn').setAttribute('aria-expanded', 'false');
    });
  }
  langs.forEach(function (wrap) {
    var btn = wrap.querySelector('.lang-btn');
    var menu = wrap.querySelector('.lang-menu');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.hidden;
      closeLangMenus(wrap);
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var cur = menu.querySelector('[aria-checked="true"]');
        if (cur) cur.focus();
      }
    });
    menu.addEventListener('click', function (e) { e.stopPropagation(); });
    menu.querySelectorAll('[data-lang]').forEach(function (item) {
      item.addEventListener('click', function () {
        setLang(item.getAttribute('data-lang'));
        closeLangMenus();
        btn.focus();
      });
    });
  });
  document.addEventListener('click', function () { closeLangMenus(); });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeLangMenus();
    if (body.classList.contains('nav-open')) { closeSidebar(); burger.focus(); }
  });

  /* ---------- Bağış penceresi ---------- */
  var dialog = document.getElementById('donateDialog');
  document.getElementById('donateBtn').addEventListener('click', function () {
    closeSidebar();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  });
  document.getElementById('donateClose').addEventListener('click', function () {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  });
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog && typeof dialog.close === 'function') dialog.close();
  });

  /* ---------- Metin kopyalama (yazılar) ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var target = document.getElementById(btn.getAttribute('data-copy'));
    if (!target || !navigator.clipboard) { btn.hidden = true; return; }
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(target.innerText.trim()).then(function () {
        btn.textContent = btn.getAttribute('data-done') || label;
        setTimeout(function () { btn.textContent = label; }, 2000);
      });
    });
  });

  /* ---------- Geri sayım (yazılar) ---------- */
  document.querySelectorAll('[data-deadline]').forEach(function (el) {
    var end = Date.parse(el.getAttribute('data-deadline'));
    if (isNaN(end)) return;
    el.textContent = String(Math.max(0, Math.ceil((end - Date.now()) / 86400000)));
  });

  /* ---------- Tema düğmesi ---------- */
  function currentTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.querySelectorAll('.theme-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { window.localStorage.setItem('theme', next); } catch (e) { /* yok say */ }
    });
  });
})();
