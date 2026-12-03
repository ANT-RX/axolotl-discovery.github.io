/* Carrusel de conferencias leído de assets/conferencias.json. Requiere comun.js */
  // ===================== CONFERENCIAS (carrusel de fotos) =====================
  // Las fotos se leen de assets/conferencias.json (ver README.md).
  if (document.getElementById('conferencias-carrusel')) fetch('/assets/conferencias.json')
    .then(function(r) { return r.json(); })
    .then(function(fotos) {
      var carrusel = document.getElementById('conferencias-carrusel');
      var vacio = document.getElementById('conferencias-vacio');
      var pista = document.getElementById('conferencias-pista');
      var puntos = document.getElementById('conferencias-puntos');
      fotos = (fotos || []).filter(function(f) { return f && f.imagen; });
      if (fotos.length === 0) { vacio.style.display = 'block'; return; }

      fotos.forEach(function(f, i) {
        var fig = document.createElement('figure');
        fig.className = 'car-slide';
        var pie = (f.titulo || f.descripcion)
          ? '<figcaption>' + (f.titulo ? '<b>' + esc(f.titulo) + '</b>' : '') + (f.descripcion ? '<span>' + esc(f.descripcion) + '</span>' : '') + '</figcaption>'
          : '';
        fig.innerHTML = '<img src="' + esc(ruta(f.imagen)) + '" alt="' + esc(f.alt || f.titulo || 'Foto de conferencia') + '"' + (i === 0 ? '' : ' loading="lazy"') + '>' + pie;
        pista.appendChild(fig);

        var dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Ir a la foto ' + (i + 1));
        dot.addEventListener('click', function() { irA(i); });
        puntos.appendChild(dot);
      });
      carrusel.style.display = 'block';

      var behavior = reduceMotion ? 'auto' : 'smooth';
      function actual() { return Math.round(pista.scrollLeft / pista.clientWidth); }
      function irA(i) {
        i = Math.max(0, Math.min(fotos.length - 1, i));
        pista.scrollTo({ left: i * pista.clientWidth, behavior: behavior });
      }
      function marcar() {
        var a = actual();
        Array.prototype.forEach.call(puntos.children, function(d, i) { d.classList.toggle('activo', i === a); });
      }
      document.getElementById('conferencias-prev').addEventListener('click', function() { irA(actual() - 1); });
      document.getElementById('conferencias-next').addEventListener('click', function() { irA(actual() + 1); });
      pista.addEventListener('scroll', marcar, { passive: true });
      pista.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); irA(actual() - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); irA(actual() + 1); }
      });
      if (fotos.length === 1) {
        document.getElementById('conferencias-prev').style.display = 'none';
        document.getElementById('conferencias-next').style.display = 'none';
        puntos.style.display = 'none';
      }
      marcar();
    })
    .catch(function(err) {
      console.error('No se pudieron cargar las fotos de conferencias:', err);
      document.getElementById('conferencias-vacio').style.display = 'block';
    });

