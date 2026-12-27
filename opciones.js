// opciones.js: ajustes de la página «Accesibilidad» (tamaño del texto y contraste).
// Se carga antes que paginas.js (que dibuja los radios) y que app.js (que los activa).
// La forma de acompañamiento NO está aquí: se elige en cada guía (ver app.js).
//
// Los ajustes se guardan en sessionStorage: aguantan un refresco y se borran al cerrar la
// pestaña, para no dejarlos a la siguiente persona que use el dispositivo.
window.OPCIONES = (function () {
  var CLAVE = 'guia-ajustes';
  // Cada grupo es un bloque de radios. En cada valor: [dato guardado, texto visible].
  // El primer valor de cada grupo es el de partida.
  var GRUPOS = [
    { id: 'texto', titulo: 'Tamaño del texto', valores: [['100', 'Normal'], ['125', 'Grande'], ['150', 'Muy grande'], ['200', 'Máximo']] },
    { id: 'contraste', titulo: 'Contraste', valores: [['normal', 'Normal'], ['alto', 'Alto, con fondo claro'], ['oscuro', 'Alto, con fondo oscuro']] }
  ];
  var actual = { texto: '100', contraste: 'normal' };
  var seGuarda = true; // false si el navegador no deja guardar

  // Evita aplicar un valor desconocido (p. ej. datos guardados por otra versión).
  function valido(g, valor) {
    return g.valores.some(function (v) { return v[0] === valor; });
  }
  // Traduce los ajustes a CSS. El tamaño cambia la letra de <html>, y como styles.css
  // usa rem, todo crece a la vez. El contraste es una clase que cambia los colores.
  function aplicar() {
    var h = document.documentElement;
    h.style.fontSize = actual.texto + '%';
    h.classList.toggle('texto-grande', Number(actual.texto) >= 150);
    h.classList.toggle('contraste-alto', actual.contraste === 'alto');
    h.classList.toggle('contraste-oscuro', actual.contraste === 'oscuro');
  }

  try {
    var leido = JSON.parse(sessionStorage.getItem(CLAVE)) || {};
    GRUPOS.forEach(function (g) { if (valido(g, leido[g.id])) actual[g.id] = leido[g.id]; });
  } catch (e) {}
  aplicar(); // al cargar, antes de dibujar la primera pantalla

  return {
    // HTML de los radios. Los textos son fijos y propios, por eso no se escapan.
    html: function () {
      return GRUPOS.map(function (g) {
        return '<fieldset class="modo"><legend>' + g.titulo + '</legend>' + g.valores.map(function (v) {
          return '<label class="opt"><input type="radio" name="' + g.id + '" value="' + v[0] + '"><strong>' + v[1] + '</strong></label>';
        }).join('') + '</fieldset>';
      }).join('') + '<p id="sin-guardar" class="warn" hidden><strong>Aviso:</strong> tu navegador no permite guardar los ajustes. Se perderán al refrescar la página.</p>';
    },
    // Marca el valor actual y conecta los eventos. app.js la llama después de dibujar.
    // anunciar(mensaje) escribe en la región aria-live.
    activar: function (raiz, anunciar) {
      GRUPOS.forEach(function (g) {
        Array.prototype.forEach.call(raiz.querySelectorAll('input[name="' + g.id + '"]'), function (r) {
          r.checked = r.value === actual[g.id];
          r.addEventListener('change', function () {
            actual[g.id] = r.value;
            aplicar();
            try { sessionStorage.setItem(CLAVE, JSON.stringify(actual)); seGuarda = true; }
            catch (e) { seGuarda = false; }
            raiz.querySelector('#sin-guardar').hidden = seGuarda;
            anunciar(g.titulo + ': ' + r.parentNode.textContent + '. Cambio aplicado.');
          });
        });
      });
    }
  };
})();
