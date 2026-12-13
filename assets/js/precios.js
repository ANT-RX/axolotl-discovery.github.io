/* Interruptor mensual / 1 año / 3 años de la tabla de precios del software */
(function() {
  var botones = document.querySelectorAll('.periodo button');
  if (!botones.length) return;
  var P = {
    mes:  { plus: ['$8', 'USD al mes · se cobra cada mes'], completo: ['$19.90', 'USD al mes · se cobra cada mes'], lab: ['$54.90', 'USD al mes · se cobra cada mes'] },
    uno:  { plus: ['$80', 'USD al año'], completo: ['$199', 'USD al año'], lab: ['$549', 'USD al año'] },
    tres: { plus: ['$192', 'USD por 3 años · equivale a $64 al año'], completo: ['$477.60', 'USD por 3 años · equivale a $159.20 al año'], lab: ['$1,317.60', 'USD por 3 años · equivale a $439.20 al año'] }
  };
  function poner(modo) {
    botones.forEach(function(b) { b.setAttribute('aria-pressed', b.getAttribute('data-modo') === modo ? 'true' : 'false'); });
    Object.keys(P[modo]).forEach(function(k) {
      var m = document.querySelector('[data-monto="' + k + '"]');
      var l = document.querySelector('[data-leyenda="' + k + '"]');
      if (m) m.textContent = P[modo][k][0];
      if (l) l.textContent = P[modo][k][1];
    });
  }
  botones.forEach(function(b) { b.addEventListener('click', function() { poner(b.getAttribute('data-modo')); }); });
})();
