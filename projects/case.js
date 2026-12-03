/* Shared behaviour for every project case study page. Nothing here needs editing. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* theme: same saved setting as the main page */
  try { var saved = localStorage.getItem('theme'); if (saved) root.setAttribute('data-theme', saved); } catch (e) {}
  document.getElementById('theme').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  document.getElementById('yr').textContent = new Date().getFullYear();

  /* stats that count themselves: plant tags and work items on this page */
  function setCount(name, n) {
    var el = document.querySelector('[data-count="' + name + '"]');
    if (el) el.textContent = String(n).padStart(2, '0');
  }
  setCount('plants', document.querySelectorAll('.plants li').length);
  setCount('works', document.querySelectorAll('.works li').length);

  /* photos: count the ones that actually loaded */
  var shots = document.querySelectorAll('.gallery img');
  var loaded = 0, settled = 0;
  function done() { if (++settled === shots.length) setCount('photos', loaded); }
  shots.forEach(function (img) {
    function ok() { loaded++; done(); }
    function bad() { img.remove(); done(); }
    if (img.complete) { img.naturalWidth ? ok() : bad(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', bad); }
  });
  if (!shots.length) setCount('photos', 0);

  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = lb.querySelector('img');
  document.querySelector('.gallery').addEventListener('click', function (e) {
    if (e.target.tagName !== 'IMG') return;
    lbImg.src = e.target.src; lbImg.alt = e.target.alt; lb.classList.add('open');
    lb.querySelector('button').focus();
  });
  function close() { lb.classList.remove('open'); lbImg.removeAttribute('src'); }
  lb.addEventListener('click', function (e) { if (e.target !== lbImg) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('open')) close(); });

  /* reveal on scroll */
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
