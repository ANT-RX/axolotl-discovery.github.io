/* Átomos animados de la tabla de metales */
  // ===================== METALES: átomos animados =====================
  // Cada casilla dibuja su átomo (modelo de capas) con los electrones reales por capa (data-capas).
  (function() {
    var NS = 'http://www.w3.org/2000/svg';
    function el(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
    var casillas = document.querySelectorAll('.elemento');
    casillas.forEach(function(c) {
      var capas = c.getAttribute('data-capas').split(',').map(Number);
      var svg = el('svg', { viewBox: '0 0 200 200', 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMid meet' });
      var n = capas.length, rMin = 24, rMax = 96;
      capas.forEach(function(e, i) {
        var r = n === 1 ? rMax : rMin + i * (rMax - rMin) / (n - 1);
        var g = el('g', { 'class': 'orbita' + (i % 2 ? ' inv' : '') });
        g.style.animationDuration = (7 + i * 4) + 's';
        g.appendChild(el('circle', { cx: 100, cy: 100, r: r, fill: 'none', stroke: '#ffffff', 'stroke-opacity': 0.45, 'stroke-width': 0.6 }));
        var re = e > 20 ? 1.7 : (e > 10 ? 2.1 : 2.6);
        for (var k = 0; k < e; k++) {
          var t = (k / e) * Math.PI * 2 + i * 0.6;
          g.appendChild(el('circle', { cx: (100 + r * Math.cos(t)).toFixed(2), cy: (100 + r * Math.sin(t)).toFixed(2), r: re, fill: '#ffffff' }));
        }
        svg.appendChild(g);
      });
      svg.appendChild(el('circle', { cx: 100, cy: 100, r: 9, fill: '#ffffff', 'fill-opacity': 0.9 }));
      var cont = document.createElement('span');
      cont.className = 'atomo';
      cont.appendChild(svg);
      c.insertBefore(cont, c.firstChild);
      c.addEventListener('click', function() {
        casillas.forEach(function(o) { o.classList.toggle('activo', o === c); o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      });
    });
  })();

