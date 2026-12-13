(function () {
  var ar = document.getElementById('site-ar');
  var en = document.getElementById('site-en');
  var buttons = document.querySelectorAll('.lang button');

  function setLang(lang) {
    var isAr = lang === 'ar';
    ar.classList.toggle('hide', !isAr);
    en.classList.toggle('hide', isAr);
    document.documentElement.lang = isAr ? 'ar' : 'en';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.body.classList.toggle('en', !isAr);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  document.querySelectorAll('.batchbtn').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = document.getElementById('batch-' + b.dataset.batch);
      if (d && d.showModal) { d.showModal(); d.focus(); }
    });
  });

  var q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'ar') setLang(q);
  if (new URLSearchParams(location.search).get('batch')) {
    var want = (q === 'en') ? 'en' : 'ar';
    var dlg = document.getElementById('batch-' + want);
    if (dlg && dlg.showModal) setTimeout(function () { dlg.showModal(); dlg.focus(); }, 300);
  }
})();
