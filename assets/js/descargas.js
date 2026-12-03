/* Tarjetas de software leídas de assets/educacion.json. Requiere comun.js */
  // ===================== AXOLOTL FOR EDUCATION =====================
  // Las herramientas educativas se leen de assets/educacion.json (ver README.md).
  if (document.getElementById('educacion-grid')) fetch('/assets/educacion.json')
    .then(function(r) { return r.json(); })
    .then(function(herramientas) {
      var grid = document.getElementById('educacion-grid');
      var vacio = document.getElementById('educacion-vacio');
      if (!herramientas || herramientas.length === 0) {
        vacio.style.display = 'block';
        return;
      }
      herramientas.forEach(function(h) {
        var card = document.createElement('div');
        card.className = 'proyecto-card edu-card';
        var thumbHtml = h.imagen ? '<img class="thumb" src="' + esc(ruta(h.imagen)) + '" alt="' + esc(h.titulo) + '">' : '';
        var nivelHtml = h.nivel ? '<div class="nivel">' + esc(h.nivel) + '</div>' : '';
        var etiquetasHtml = '';
        if (h.etiquetas && h.etiquetas.length) {
          etiquetasHtml = '<div class="etiquetas">' + h.etiquetas.map(function(t) {
            return '<span class="etiqueta">' + esc(t) + '</span>';
          }).join('') + '</div>';
        }
        var abrirHtml = h.enlace ? '<a class="abrir" href="' + esc(urlSegura(h.enlace)) + '"' + (h.descarga || /^mailto:/i.test(h.enlace) ? '' : ' target="_blank" rel="noopener"') + '>' + esc(h.boton || 'Abrir herramienta') + '</a>' : '';
        if (h.descargas && h.descargas.length) {
          // Varias descargas (una por sistema): la del sistema del visitante va rellena, las demás con borde.
          var ua = navigator.userAgent || '';
          var so = /iPhone|iPad|Android/.test(ua) ? '' : /Mac/.test(ua) ? 'mac' : /Win/.test(ua) ? 'windows' : /Linux|X11/.test(ua) ? 'linux' : '';
          var prin = h.descargas.filter(function(d) { return !d.secundario; });
          var hayMatch = prin.some(function(d) { return d.so === so; });
          abrirHtml = prin.map(function(d, i) {
            var lleno = hayMatch ? d.so === so : i === 0;
            return '<a class="abrir' + (lleno ? '' : ' alt') + '" href="' + esc(urlSegura(d.enlace)) + '">' + esc(d.boton) + '</a>';
          }).join('');
          var sec = h.descargas.filter(function(d) { return d.secundario; });
          if (sec.length) abrirHtml += '<span class="otras">' + sec.map(function(d) {
            return '<a href="' + esc(urlSegura(d.enlace)) + '">' + esc(d.boton) + '</a>';
          }).join(' · ') + '</span>';
        }
        var notaHtml = h.nota ? '<span class="nota">' + esc(h.nota) + '</span>' : '';
        var codigoHtml = h.codigo ? '<a class="enlace" href="' + esc(urlSegura(h.codigo)) + '" target="_blank" rel="noopener">Código fuente ›</a>' : '';
        card.innerHTML = thumbHtml +
          '<div class="body">' +
            '<h3>' + esc(h.titulo) + '</h3>' +
            nivelHtml +
            '<p class="resumen">' + esc(h.descripcion) + '</p>' +
            etiquetasHtml +
            '<div class="acciones">' + abrirHtml + codigoHtml + notaHtml + '</div>' +
          '</div>';
        grid.appendChild(card);
      });
    })
    .catch(function(err) {
      console.error('No se pudieron cargar las herramientas educativas:', err);
      document.getElementById('educacion-vacio').style.display = 'block';
    });

