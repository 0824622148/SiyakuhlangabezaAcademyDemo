// Mobile menu for small screens
(function () {
  var btn = document.querySelector('.menu-btn'), links = document.querySelector('.navlinks');
  if (!btn || !links) return;
  var panel = document.createElement('div');
  panel.className = 'mobile-menu'; panel.id = 'mobile-menu'; panel.hidden = true;
  links.querySelectorAll('a').forEach(function (a) { panel.appendChild(a.cloneNode(true)); });
  var login = document.createElement('a'); login.href = 'learn.html'; login.textContent = 'Login'; panel.appendChild(login);
  var reg = document.createElement('a'); reg.href = 'index.html#membership'; reg.textContent = 'Register Now'; reg.className = 'mobile-cta'; panel.appendChild(reg);
  btn.closest('header').appendChild(panel);
  btn.setAttribute('aria-controls', 'mobile-menu'); btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', function () {
    panel.hidden = !panel.hidden;
    btn.setAttribute('aria-expanded', String(!panel.hidden));
    btn.setAttribute('aria-label', panel.hidden ? 'Open menu' : 'Close menu');
  });
  panel.addEventListener('click', function (e) { if (e.target.tagName === 'A') { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
})();
