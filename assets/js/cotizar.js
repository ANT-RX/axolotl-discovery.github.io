/* Formulario de cotización (arma un mailto) y botones "Elegir". Requiere comun.js */
  // Botones "Elegir": preseleccionan el paquete y bajan al formulario
  document.querySelectorAll('.choose').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var pkg = btn.getAttribute('data-pkg');
      var select = document.getElementById('paquete');
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === pkg) { select.selectedIndex = i; break; }
      }
      document.getElementById('cotiza').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  // Botones "Agregar a mi cotización" (Rebozo Corto/Largo): preseleccionan el campo de DM
  document.querySelectorAll('.choose-dm').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var dm = btn.getAttribute('data-dm');
      var select = document.getElementById('dm');
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === dm) { select.selectedIndex = i; break; }
      }
      document.getElementById('cotiza').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  // Envío del formulario: arma un mailto con todos los datos
  var _qf = document.getElementById('quoteForm');
  if (_qf) _qf.addEventListener('submit', function(e) {
    e.preventDefault();
    var f = e.target;
    var nombre = f.nombre.value.trim();
    var correo = f.correo.value.trim();
    var telefono = f.telefono.value.trim();
    var paquete = f.paquete.value;
    var dm = f.dm.value;
    var dianas = f.dianas.value.trim();
    var ligandos = f.ligandos.value.trim();
    var notas = f.notas.value.trim();

    var subject = 'Solicitud de cotización — ' + paquete + (dm !== 'Ninguna' ? ' + ' + dm : '');
    var bodyLines = [
      'Nueva solicitud de cotización desde el sitio web:',
      '',
      'Nombre: ' + nombre,
      'Correo: ' + correo,
      'Teléfono: ' + (telefono || '(no proporcionado)'),
      'Paquete de interés: ' + paquete,
      'Validación por dinámica molecular: ' + (dm !== 'Ninguna' ? dm : 'No solicitada'),
      'Número aproximado de dianas: ' + (dianas || '(no especificado)'),
      'Número aproximado de ligandos: ' + (ligandos || '(no especificado)'),
      '',
      'Notas del proyecto:',
      notas || '(sin notas adicionales)'
    ];
    var body = bodyLines.join('\n');
    var mailto = 'mailto:contacto@axolotldiscovery.com' +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    window.location.href = mailto;
  });
