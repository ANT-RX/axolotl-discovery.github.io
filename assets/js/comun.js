/* Axolotl Discovery — utilidades comunes a todas las páginas */
var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

(function() {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function(c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

// Las rutas de los JSON se escriben como "./assets/..." o "assets/..." (relativas a la raíz del sitio).
// Como ahora hay páginas en subcarpetas, se convierten a rutas absolutas del sitio.
function ruta(u) {
  var t = String(u == null ? '' : u).trim();
  return /^(\.\/)?assets\//i.test(t) ? '/' + t.replace(/^\.\//, '') : t;
}

// Solo deja pasar enlaces http(s), mailto o rutas del propio sitio.
// esc() escapa HTML pero no impide esquemas como javascript: en un href.
function urlSegura(u) {
  var t = ruta(u);
  return /^(https?:\/\/|mailto:|\/|#)/i.test(t) ? t : '#';
}

// ===== Menú móvil =====
  (function() {
    var nav = document.getElementById('nav');
    var btn = document.getElementById('menuBtn');
    btn.addEventListener('click', function() {
      var abierto = nav.classList.toggle('abierto');
      btn.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
    document.getElementById('menu').addEventListener('click', function(e) {
      if (e.target.closest('a')) { nav.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); }
    });
  })();

