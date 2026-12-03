/* Portafolio: visor 3D (3Dmol.js) y tarjetas leídas de assets/proyectos.json. Requiere comun.js */
  // Carga la librería 3Dmol.js (local, en assets/lib)
  var _3dmolPromise = null;
  function cargar3Dmol() {
    if (window.$3Dmol) return Promise.resolve(window.$3Dmol);
    if (_3dmolPromise) return _3dmolPromise;
    _3dmolPromise = new Promise(function(resolve, reject) {
      var s = document.createElement('script');
      s.src = '/assets/lib/3Dmol-min.js';
      s.onload = function() { resolve(window.$3Dmol); };
      s.onerror = reject;
      document.head.appendChild(s);
    });
    return _3dmolPromise;
  }

  var LIG = { hetflag: true };
  var LIG_COLOR = { prop: 'elem', map: { C: 0xF2A7C6, N: 0x6f9bff, O: 0xff5a4f, S: 0xf5d547, H: 0xffffff } };

  var LIG = { hetflag: true };
  var LIG_COLOR = { prop: 'elem', map: { C: 0xF2A7C6, N: 0x6f9bff, O: 0xff5a4f, S: 0xf5d547, H: 0xffffff } };

  // Lee los REMARK del PDB (afinidad y tipo de corrida) para mostrarlos sin tener que escribirlos en el JSON
  function leerRemarks(pdb) {
    var info = {};
    var m = pdb.match(/Energia de afinidad:\s*([-−]?[\d.]+)\s*kcal\/mol/i);
    if (m) info.afinidad = m[1].replace('-', '−');
    var c = pdb.match(/REMARK\s+2\s+Corrida:\s*(.+)/);
    if (c) info.corrida = c[1].trim();
    return info;
  }

  function crearVisor(col, p) {
    var estructuras = p.estructuras;
    col.innerHTML =
      '<div class="visor-wrap">' +
        '<div class="visor-canvas"></div>' +
        '<div class="visor-msg">Cargando visor 3D…</div>' +
        '<div class="visor-info" style="display:none"></div>' +
        '<div class="visor-tools">' +
          '<button type="button" data-a="reset" title="Volver a centrar">Centrar</button>' +
          '<button type="button" data-a="full" title="Pantalla completa">⛶</button>' +
        '</div>' +
        '<div class="visor-toggles">' +
          '<button type="button" data-t="vista" class="on">Bolsillo</button>' +
          '<button type="button" data-t="residuos" class="on">Residuos cercanos</button>' +
          '<button type="button" data-t="etiquetas">Etiquetas</button>' +
          '<button type="button" data-t="superficie">Superficie</button>' +
          '<button type="button" data-t="giro">Girar</button>' +
        '</div>' +
      '</div>' +
      '<div class="visor-select">' +
        estructuras.map(function(e, i) {
          return '<button type="button" data-i="' + i + '">' + esc(e.nombre) + '</button>';
        }).join('') +
      '</div>';

    var wrap = col.querySelector('.visor-wrap');
    var canvas = col.querySelector('.visor-canvas');
    var msg = col.querySelector('.visor-msg');
    var infoBox = col.querySelector('.visor-info');
    var viewer = null, actual = -1, cache = {};
    var estado = { vista: true, residuos: true, etiquetas: false, superficie: false, giro: false };

    var CERCA = { within: { distance: 4.5, sel: LIG }, hetflag: false };

    function dibujar(zoom) {
      viewer.setStyle({}, { cartoon: { color: '#8a8a91', opacity: 0.9 } });
      viewer.setStyle(LIG, { stick: { radius: 0.22, colorscheme: LIG_COLOR }, sphere: { scale: 0.22, colorscheme: LIG_COLOR } });
      if (estado.residuos) {
        viewer.addStyle(CERCA, { stick: { radius: 0.13, colorscheme: 'grayCarbon' } });
      }
      viewer.removeAllLabels();
      if (estado.etiquetas) {
        viewer.addResLabels(CERCA, { font: 'Arial', fontSize: 11, fontColor: '#ffffff',
          backgroundColor: '#1d1d1f', backgroundOpacity: 0.7, showBackground: true });
      }
      viewer.removeAllSurfaces();
      if (estado.superficie) {
        viewer.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.45, color: '#AD4670' },
          { within: { distance: 9, sel: LIG }, hetflag: false });
      }
      viewer.spin(estado.giro ? 'y' : false);
      if (zoom) {
        if (estado.vista) { viewer.zoomTo(LIG); viewer.zoom(0.8); } else viewer.zoomTo({});
      }
      viewer.render();
    }

    function mostrar(i) {
      if (i === actual) return;
      actual = i;
      col.querySelectorAll('.visor-select button').forEach(function(b) {
        b.classList.toggle('activo', +b.getAttribute('data-i') === i);
      });
      var e = estructuras[i];
      msg.style.display = 'flex'; msg.textContent = 'Cargando ' + e.nombre + '…';
      var p1 = cache[e.archivo] ? Promise.resolve(cache[e.archivo]) :
        fetch(ruta(e.archivo)).then(function(r) { if (!r.ok) throw new Error(r.status); return r.text(); });
      p1.then(function(pdb) {
        cache[e.archivo] = pdb;
        if (actual !== i) return;
        var rem = leerRemarks(pdb);
        viewer.clear();
        viewer.addModel(pdb, 'pdb');
        dibujar(true);
        msg.style.display = 'none';
        var lineas = ['<b>' + esc(e.nombre) + '</b>'];
        if (rem.corrida) lineas.push(esc(rem.corrida));
        if (rem.afinidad) lineas.push('Afinidad (Vina): <b>' + esc(rem.afinidad) + ' kcal/mol</b>');
        if (e.nota) lineas.push(esc(e.nota));
        infoBox.innerHTML = lineas.join('<br>');
        infoBox.style.display = 'block';
      }).catch(function(err) {
        console.error('No se pudo cargar la estructura', e.archivo, err);
        msg.textContent = 'No se pudo cargar ' + e.nombre + '.';
      });
    }

    // Botones
    col.querySelector('.visor-select').addEventListener('click', function(ev) {
      var b = ev.target.closest('button'); if (b && viewer) mostrar(+b.getAttribute('data-i'));
    });
    col.querySelector('.visor-toggles').addEventListener('click', function(ev) {
      var b = ev.target.closest('button'); if (!b || !viewer) return;
      var t = b.getAttribute('data-t');
      estado[t] = !estado[t];
      b.classList.toggle('on', estado[t]);
      if (t === 'vista') b.textContent = estado.vista ? 'Bolsillo' : 'Receptor completo';
      dibujar(t === 'vista');
    });
    col.querySelector('.visor-tools').addEventListener('click', function(ev) {
      var b = ev.target.closest('button'); if (!b || !viewer) return;
      if (b.getAttribute('data-a') === 'reset') { dibujar(true); return; }
      if (document.fullscreenElement) document.exitFullscreen();
      else if (wrap.requestFullscreen) wrap.requestFullscreen();
    });
    document.addEventListener('fullscreenchange', function() {
      if (viewer) setTimeout(function() { viewer.resize(); viewer.render(); }, 80);
    });
    window.addEventListener('resize', function() { if (viewer) viewer.resize(); });

    // Se inicia solo cuando el visor entra en pantalla
    function iniciar() {
      cargar3Dmol().then(function($3Dmol) {
        viewer = $3Dmol.createViewer(canvas, { backgroundColor: '#000000', antialias: true });
        mostrar(0);
      }).catch(function() {
        msg.textContent = 'No se pudo cargar el visor 3D.';
      });
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting) { io.disconnect(); iniciar(); }
      }, { rootMargin: '200px' });
      io.observe(wrap);
    } else { iniciar(); }
  }

  if (document.getElementById('proyectos-grid')) fetch('/assets/proyectos.json')
    .then(function(r) { return r.json(); })
    .then(function(proyectos) {
      var grid = document.getElementById('proyectos-grid');
      var vacio = document.getElementById('proyectos-vacio');
      if (!proyectos || proyectos.length === 0) {
        vacio.style.display = 'block';
        return;
      }
      proyectos.forEach(function(p) {
        var conVisor = p.estructuras && p.estructuras.length > 0;
        var card = document.createElement('div');
        card.className = 'proyecto-card' + (conVisor ? ' con-visor' : '');

        var thumbHtml = (!conVisor && p.imagen) ? '<img class="thumb" src="' + esc(ruta(p.imagen)) + '" alt="' + esc(p.titulo) + '">' : '';
        var clienteHtml = p.cliente ? '<div class="cliente">' + esc(p.cliente) + '</div>' : '';
        var etiquetasHtml = '';
        if (p.etiquetas && p.etiquetas.length) {
          etiquetasHtml = '<div class="etiquetas">' + p.etiquetas.map(function(t) {
            return '<span class="etiqueta">' + esc(t) + '</span>';
          }).join('') + '</div>';
        }
        var hintHtml = conVisor ? '<p class="visor-hint">Arrastra para rotar, usa la rueda o pellizca para acercar y elige el complejo debajo del visor.</p>' : '';
        var enlaceHtml = p.enlace ? '<a class="enlace" href="' + esc(urlSegura(p.enlace)) + '" target="_blank" rel="noopener">Ver el proyecto en GitHub ›</a>' : '';

        card.innerHTML = (conVisor ? '<div class="visor-col"></div>' : thumbHtml) +
          '<div class="body">' +
            '<h3>' + esc(p.titulo) + '</h3>' +
            clienteHtml +
            '<p class="resumen">' + esc(p.resumen) + '</p>' +
            etiquetasHtml +
            hintHtml +
            enlaceHtml +
          '</div>';
        grid.appendChild(card);
        if (conVisor) crearVisor(card.querySelector('.visor-col'), p);
      });
    })
    .catch(function(err) {
      console.error('No se pudo cargar el portafolio de proyectos:', err);
      var vacio = document.getElementById('proyectos-vacio');
      if (location.protocol === 'file:') {
        // Abierto con doble clic: el navegador bloquea leer proyectos.json y los .pdb
        vacio.innerHTML = '<b>Vista local:</b> el portafolio no se puede cargar abriendo el archivo directamente. ' +
          'Cierra esta pestaña y abre <b>Ver sitio en local.bat</b> (en la carpeta del sitio). ' +
          'En GitHub Pages esto funciona sin hacer nada.';
      }
      vacio.style.display = 'block';
    });

