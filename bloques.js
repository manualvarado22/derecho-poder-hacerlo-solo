// bloques.js: dibuja las guías escritas por bloques (las que tienen «bloques: true»).
// Hoy solo «Renovar mi demanda». Las demás guías no pasan por aquí.
// pintar(bloques, guia, id) devuelve HTML. Todo el texto se escapa; **así** sale en negrita.
window.BLOQUES = (function () {
  function esc(s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML.replace(/"/g, '&quot;'); }
  function rico(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  function lista(l) { return '<ul role="list">' + l.map(function (t) { return '<li>' + rico(t) + '</li>'; }).join('') + '</ul>'; }
  function img(g, src, alt, w, h) { return '<img src="' + g.carpeta + esc(src) + '" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '">'; }
  // Número de paso (desde 1) a partir de su id.
  function num(g, pid) { for (var i = 0; i < g.pasos.length; i++) if (g.pasos[i].id === pid) return i + 1; return 0; }
  // Destino de un botón: una ayuda, un paso o la portada.
  function ruta(g, id, o) {
    if (o.ayuda) return '#' + id + '/ayuda-' + o.ayuda;
    var n = num(g, o.destino);
    return '#' + id + (n ? '/paso-' + n : '');
  }
  var TIPOS = {
    parrafo: function (b) { return '<p>' + rico(b.texto) + '</p>'; },
    encabezado: function (b) { return '<h3>' + esc(b.texto) + '</h3>'; },
    lista: function (b) { return lista(b.elementos); },
    panel: function (b) {
      return '<div class="' + (b.tono === 'atencion' ? 'warn' : 'help') + '">' + (b.titulo ? '<h3>' + esc(b.titulo) + '</h3>' : '') +
        (b.texto ? '<p>' + rico(b.texto) + '</p>' : '') + (b.lista ? lista(b.lista) : '') + (b.final ? '<p>' + rico(b.final) + '</p>' : '') + '</div>';
    },
    pasos: function (b) {
      return '<ol class="instrucciones" role="list">' + b.elementos.map(function (p, i) {
        return '<li><span class="num">' + (i + 1) + '</span><div><strong>' + esc(p.titulo) + '</strong>' +
          (p.detalle ? '<span class="detalle">' + rico(p.detalle) + '</span>' : '') + '</div></li>';
      }).join('') + '</ol>';
    },
    // Capturas de Android y de iPhone juntas; si no caben, una debajo de otra (styles.css).
    moviles: function (b, g) {
      var m = b.medidas;
      function fig(src, alt, w, h, pie) { return '<figure>' + img(g, src, alt, w, h) + '<figcaption><strong>' + esc(pie) + '</strong></figcaption></figure>'; }
      return '<div class="moviles">' + fig('emi-' + b.nombre + '-android.webp', b.android, m[0], m[1], 'Android') +
        fig('emi-' + b.nombre + '-iphone.webp', b.iphone, m[2], m[3], 'iPhone') +
        (b.gesto ? fig(b.gesto.src, b.gesto.alt, b.gesto.ancho, b.gesto.alto, b.gesto.titulo) : '') +
        '</div><p class="foot">' + esc(b.nota || 'Capturas de referencia: Emprego Galicia. La apariencia puede variar según el móvil.') + '</p>';
    },
    ilustracion: function (b, g) {
      return '<h3>' + esc(b.titulo) + '</h3><p>' + rico(b.texto) + '</p><figure class="ejemplo">' + img(g, b.src, b.alt, b.ancho, b.alto) +
        '<figcaption>' + esc(b.pie || 'Ilustración orientativa de la guía. No es una pantalla oficial.') + '</figcaption></figure>';
    },
    tiendas: function (b, g) {
      return '<ul class="tiendas" role="list">' + (b.solo ? [b.solo] : ['android', 'iphone']).map(function (k) {
        var t = g.tiendas[k];
        return '<li><p><strong>' + t.nombre + '</strong>: EMi Emprego Galicia. Desarrollador: Xunta de Galicia.</p>' +
          (b.qr ? img(g, t.qr.src, 'Código QR que abre la ficha oficial de EMi en ' + t.tienda + '.', t.qr.ancho, t.qr.alto) : '') +
          '<a class="btn primary" href="' + esc(t.enlace) + '" target="_blank" rel="noopener noreferrer">' + esc(t.texto) + ' (se abre en una pestaña nueva)</a></li>';
      }).join('') + '</ul>';
    },
    // Casillas para repasar. No se guardan.
    comprobaciones: function (b) {
      return '<fieldset class="modo"><legend>' + esc(b.titulo) + '</legend>' + b.elementos.map(function (t) {
        return '<label class="opt"><input type="checkbox"><span>' + esc(t) + '</span></label>';
      }).join('') + '</fieldset>';
    },
    equivalencias: function (b) {
      return '<div class="help"><h3>' + esc(b.titulo) + '</h3>' + b.elementos.map(function (e) {
        return '<p><span lang="gl">«' + esc(e[0]) + '»</span> significa «' + esc(e[1]) + '».</p>';
      }).join('') + '</div>';
    },
    // Son enlaces (cambian la ruta), con aspecto de botón.
    botones: function (b, g, id) {
      return '<div class="botones">' + b.elementos.map(function (o) { return '<a class="btn" href="' + ruta(g, id, o) + '">' + esc(o.texto) + '</a>'; }).join('') + '</div>';
    }
  };
  return {
    pintar: function (bloques, g, id) { return bloques.map(function (b) { return TIPOS[b.tipo] ? TIPOS[b.tipo](b, g, id) : ''; }).join(''); }
  };
})();
