(function () {
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  var here = location.pathname.split('/').pop() || 'index.html';
  $$('nav a').forEach(function (a) {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
  $$('.card').forEach(function (c) {
    c.addEventListener('mouseenter', function () {
      var d = c.dataset.depth || '0';
      c.style.boxShadow = '0 0 18px rgba(79,195,247,' + (0.12 + d * 0.06) + ')';
    });
    c.addEventListener('mouseleave', function () { c.style.boxShadow = ''; });
  });
  var meter = document.getElementById('depth-meter');
  if (meter) {
    var target = 4000, start = null, dur = 4000;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      meter.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  console.log('Морские глубины: ' + document.title);
})();