(function () {
  var button = document.querySelector('.lang-switch');
  if (!button) return;

  var targetLang = button.getAttribute('data-lang');
  button.addEventListener('click', function () {
    if (!targetLang) return;
    localStorage.setItem('lang', targetLang);

    var path = window.location.pathname;
    if (targetLang === 'en') {
      window.location.href = path.replace(/^\/ru\//, '/en/');
      return;
    }

    window.location.href = path.replace(/^\/en\//, '/ru/');
  });
})();
