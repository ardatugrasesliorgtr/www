/* Tema: kayıtlı tercih varsa onu, yoksa cihaz ayarını kullan. Sayfa çizilmeden önce çalışır. */
(function () {
  'use strict';
  try {
    var t = window.localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  } catch (e) { /* depolama kapalı olabilir */ }
})();
