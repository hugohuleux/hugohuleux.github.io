(function () {
  var nav = document.getElementById('mainNav');
  if (!nav) return;
  var home = document.body.classList.contains('home');
  function update() { nav.classList.toggle('scrolled', !home || window.scrollY > 40); }
  update();
  window.addEventListener('scroll', update);
})();
