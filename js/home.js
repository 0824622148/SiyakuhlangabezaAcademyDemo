// Home page FAQ accordion (front-end prototype only)
(function () {
  var OPEN = 'M6 6l12 12M18 6 6 18', CLOSED = 'M12 5v14M5 12h14', open = 0;
  var qs = document.querySelectorAll('.faq-q');
  function render() {
    qs.forEach(function (b) {
      var i = +b.getAttribute('data-i'), on = i === open;
      b.setAttribute('aria-expanded', on);
      b.querySelector('.faq-icon').setAttribute('d', on ? OPEN : CLOSED);
      document.querySelector('[data-a="' + i + '"]').hidden = !on;
    });
  }
  qs.forEach(function (b) { b.addEventListener('click', function () { var i = +b.getAttribute('data-i'); open = open === i ? -1 : i; render(); }); });
  render();
})();
