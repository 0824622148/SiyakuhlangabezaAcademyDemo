// Course detail tabs (front-end prototype only)
(function () {
  var tabs = document.querySelectorAll('[data-tab]'), panels = document.querySelectorAll('[data-panel]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      var i = t.getAttribute('data-tab');
      tabs.forEach(function (x) { var on = x === t; x.className = on ? 'dtab on' : 'dtab'; x.setAttribute('aria-selected', on); });
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== i; });
    });
  });
})();
