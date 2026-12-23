(function () {
  var main = document.getElementById('contenido');
  var live = document.getElementById('anuncios');
  var lastKey = '', modo = 'visual', curHash = '', prevHash = '';

  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  function $(id) { return document.getElementById(id); }
  // «·» separa visualmente; el lector de pantalla no debe leer «punto central», así que oye una coma.
  function punto(t) { return esc(t).split(' · ').join('<span aria-hidden="true"> · </span><span class="sr-only">, </span>'); }

  function parse() {
    var m = location.hash.replace('#', '').split('/');
    return { id: m[0], fin: m[1] === 'fin', n: m[1] ? parseInt(m[1].replace('paso-', ''), 10) : 0 };
  }
  function idx(g, pid) {
    for (var i = 0; i < g.pasos.length; i++) if (g.pasos[i].id === pid) return i + 1;
    return 0;
  }
  // «Cl@ve» se ve así, pero el lector de pantalla debe decir «Clave».
  function paraLector(t) { return String(t).replace(/Cl@ve/g, 'Clave'); }
  function claveParaLector(raiz) {
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null), nodos = [], n;
    while ((n = w.nextNode())) if (n.nodeValue.indexOf('Cl@ve') !== -1) nodos.push(n);
    nodos.forEach(function (t) {
      var padre = t.parentNode, cs = window.getComputedStyle(padre);
      // En contenedores flex/grid (botones) cada trozo sería una columna y se perderían los espacios.
      if ((cs.display.indexOf('flex') !== -1 || cs.display.indexOf('grid') !== -1) && !padre.hasAttribute('data-cl')) {
        var envoltorio = document.createElement('span');
        envoltorio.setAttribute('data-cl', '1');
        while (padre.firstChild) envoltorio.appendChild(padre.firstChild);
        padre.appendChild(envoltorio);
        padre = envoltorio;
      }
      var partes = t.nodeValue.split('Cl@ve'), frag = document.createDocumentFragment();
      partes.forEach(function (txt, i) {
        if (i > 0) {
          var vis = document.createElement('span'); vis.className = 'palabra-clave-visible'; vis.setAttribute('aria-hidden', 'true'); vis.textContent = 'Cl@ve';
          var oculto = document.createElement('span'); oculto.className = 'sr-only'; oculto.textContent = 'Clave';
          frag.appendChild(vis); frag.appendChild(oculto);
        }
        if (txt) frag.appendChild(document.createTextNode(txt));
      });
      padre.replaceChild(frag, t);
    });
  }
  function medirBarra() {
    var b = main.querySelector('.bar'), h = 0;
    if (b && window.getComputedStyle(b).position === 'fixed') h = b.offsetHeight;
    document.documentElement.style.setProperty('--bar-h', h + 'px');
  }

  function opcion(v, t, d) {
    return '<label class="opt"><input type="radio" name="modo" value="' + v + '"' + (modo === v ? ' checked' : '') +
      ' aria-labelledby="modo-' + v + '-t" aria-describedby="modo-' + v + '-d">' +
      '<span><strong id="modo-' + v + '-t">' + t + '</strong><span id="modo-' + v + '-d">' + d + '</span></span></label>';
  }

  function cover(g, id) {
    main.innerHTML =
      '<a class="back" href="' + esc(g.volver ? g.volver.href : '#inicio') + '"><span aria-hidden="true">← </span>' + esc(g.volver ? g.volver.texto : 'Volver al inicio') + '</a>' +
      '<h2 id="foco" tabindex="-1">' + esc(g.titulo) + '</h2>' +
      '<p class="sub">' + punto(g.subtitulo) + '</p>' +
      '<div class="note"><p>' + esc(g.intro) + '</p></div>' +
      '<h3>Lo que necesitas para este trámite</h3>' +
      '<ul class="needs">' + g.requisitos.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
      (g.extra || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
      g.avisos.map(function (a) {
        return '<section class="warn"><h3 style="margin-top:0">' + esc(a.titulo) + '</h3>' +
          a.texto.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</section>';
      }).join('') +
      '<h3>La página oficial donde se hace este trámite es:</h3>' +
      '<a class="btn" href="' + esc(g.oficial) + '" target="_blank" rel="noopener noreferrer"><span>Abrir la página oficial (se abre en una pestaña nueva)</span></a>' +
      '<p class="url">' + esc(g.oficial.replace('https://', '')) + '</p>' +
      '<fieldset class="modo"><legend>¿Cómo quieres que te acompañemos?</legend>' +
      opcion('visual', 'Con imágenes y texto', 'Verás una pantalla de ejemplo y las indicaciones con números.') +
      opcion('lector', 'Con lector de pantalla', 'Textos pensados para escucharse, sin referencias a imágenes ni círculos.') +
      '</fieldset>' +
      '<a class="btn primary" href="#' + id + '/paso-1">Empezar</a>' +
      (g.alternativas ? '<p><a href="' + esc(g.alternativas) + '">¿Prefieres no usar la cámara? Otras formas de registrarte en Cl@ve</a></p>' : '') +
      (g.nota ? '<p class="foot">' + esc(g.nota) + '</p>' : '');
    Array.prototype.forEach.call(main.querySelectorAll('input[name=modo]'), function (r) {
      r.addEventListener('change', function () { modo = r.value; });
    });
  }

  function step(g, id, n) {
    var s = g.pasos[n - 1], total = g.pasos.length, lector = modo === 'lector';
    var texto = lector ? s.ciegos : s.visual;
    var skip = s.saltarA ? idx(g, s.saltarA) : 0;
    var visual = s.imagen
      ? '<img class="shot" src="' + esc(s.imagen) + '" alt="' + esc(paraLector(s.alt || '')) + '">'
      : '<div class="ph" role="img" aria-label="' + esc(paraLector(s.alt || 'Imagen de ejemplo pendiente de añadir.')) + '">Aquí irá la imagen de este paso</div>';
    main.innerHTML =
      '<div class="banner"><small>Estás en la guía</small><strong>' + esc(g.titulo) + '</strong></div>' +
      '<p style="margin:.75rem 0 0" >Paso ' + n + ' de ' + total + '</p>' +
      (n === total ? '<p style="margin:0"><strong>Último paso de esta guía</strong></p>' : '') +
      '<div class="progress" aria-hidden="true"><span style="width:' + (n / total * 100) + '%"></span></div>' +
      '<h2 id="foco" tabindex="-1">' + esc(s.titulo) + '</h2>' +
      '<span class="tag">En esta guía</span>' +
      (s.condicional ? '<p class="cond"><strong>Este paso solo aparece a veces.</strong> Si no te ha aparecido, ' + (skip ? 'usa el botón «No me ha aparecido».' : 'pulsa «Continuar».') + '</p>' : '') +
      (s.avisos || []).map(function (a) { return '<div class="warn"><p><strong>Aviso:</strong> ' + esc(a) + '</p></div>'; }).join('') +
      '<div class="demo' + (lector || s.sinImagen ? ' solo">' : '"><figure><figcaption>' + punto('Ejemplo · no es la pantalla oficial') + '</figcaption>' + visual + '</figure>') +
      '<div class="panel"><p>' + esc(texto) + '</p></div></div>' +
      (s.ayuda ? '<div class="help" id="ayuda"><h3>Ayuda</h3><p>' + esc(s.ayuda) + '</p></div>' : '') +
      (s.alternativa && g.alternativas ? '<div class="alt"><strong>¿Prefieres no usar la cámara?</strong><a class="btn" href="' + esc(g.alternativas) + '">Otras formas de registrarte en Cl@ve</a></div>' : '') +
      (skip ? '<a class="btn" href="#' + id + '/paso-' + skip + '">No me ha aparecido: ir al paso ' + skip + '</a>' : '') +
      '<div class="row"><button type="button" class="btn" id="bDif" aria-expanded="false" aria-controls="dif">Mi pantalla es diferente</button>' +
      '<button type="button" class="btn" id="bModo">Cambiar a ' + (lector ? 'imágenes y texto' : 'lector de pantalla') + '</button></div>' +
      '<div class="help" id="dif" hidden>' + (s.variacion ? esc(s.variacion) + ' ' : '') +
      (g.alternativas
        ? 'Si tu pantalla no se parece a la de esta guía, sigue las indicaciones de la aplicación Cl@ve, pide ayuda a una persona de confianza o mira otras formas de registrarte.'
        : 'Si tu pantalla no se parece a la de esta guía, sigue las indicaciones de la web oficial o pide ayuda a una persona de confianza.') +
      (g.alternativas ? ' <a href="' + esc(g.alternativas) + '">Otras formas de registrarte en Cl@ve</a>' : '') + '</div>' +
      '<nav class="bar" aria-label="Navegación de la guía"><div>' +
      '<a class="btn" href="#' + (n === 1 ? id : id + '/paso-' + (n - 1)) + '" aria-label="' + (n === 1 ? 'Volver a la portada de la guía' : 'Volver al paso anterior') + '">Volver</a>' +
      '<a class="btn primary" href="#' + (n === total ? id + '/fin' : id + '/paso-' + (n + 1)) + '" aria-label="' + (n === total ? 'Terminar esta guía' : 'Continuar al paso siguiente') + '">' + (n === total ? 'Terminar' : 'Continuar') + '</a></div></nav>';

    function toggle(bid, pid) {
      var b = $(bid), h = $(pid);
      b.addEventListener('click', function () {
        var open = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', String(!open)); h.hidden = open;
      });
    }
    toggle('bDif', 'dif');

    $('bModo').addEventListener('click', function () {
      modo = lector ? 'visual' : 'lector'; render();
      $('foco').focus();
      live.textContent = modo === 'lector' ? 'Modo con lector de pantalla activado' : 'Modo con imágenes y texto activado';
    });
  }

  // Pantalla final, común a todas las guías (#<guía>/fin).
  function fin(g, id) {
    main.innerHTML =
      '<h2 id="foco" tabindex="-1">Has finalizado la guía</h2>' +
      '<p class="sub">' + esc(g.titulo) + '</p>' +
      '<div class="warn"><p><strong>Página de prueba:</strong> todavía no tiene contenido real.</p></div>' +
      '<p>Antes de cerrar la aplicación, confirma que has obtenido lo que necesitabas de este trámite; por ejemplo, haberte registrado o haber conseguido un certificado.</p>' +
      '<p><a class="btn" href="#' + id + '/paso-' + g.pasos.length + '">Regresar a la guía</a></p>' +
      '<p><a class="btn primary" href="#inicio">Completar guía</a></p>';
  }

  function page(p, withList) {
    var list = '';
    if (withList) {
      list = '<ul class="guides">' + (window.INDICE || []).map(function (e) {
        var inner = '<strong>' + esc(e.titulo) + '</strong><span>' + punto(e.desc || '') + '</span>';
        return e.id
          ? '<li><a href="#' + e.id + '">' + inner + '</a></li>'
          : '<li><a href="#" class="muerto" aria-disabled="true">' + inner + '<span>Próximamente</span></a></li>';
      }).join('') + '</ul>';
    }
    main.innerHTML = '<h2 id="foco" tabindex="-1">' + esc(p.titulo) + '</h2>' + p.html + list;
    Array.prototype.forEach.call(main.querySelectorAll('.muerto'), function (l) {
      l.addEventListener('click', function (e) { e.preventDefault(); });
    });
    Array.prototype.forEach.call(main.querySelectorAll('[data-back]'), function (l) {
      l.addEventListener('click', function (e) { e.preventDefault(); location.hash = prevHash || l.getAttribute('href'); });
    });
  }

  function render() {
    var p = parse(), id = p.id || 'inicio';
    var g = (window.GUIAS || {})[id], pag = (window.PAGINAS || {})[id];
    var inStep = false, titulo;
    if (g && p.fin) {
      fin(g, id);
      titulo = 'Guía finalizada';
    } else if (g) {
      inStep = p.n >= 1 && p.n <= g.pasos.length;
      if (inStep) step(g, id, p.n); else cover(g, id);
      titulo = inStep ? 'Paso ' + p.n + ' · ' + g.titulo : g.titulo;
    } else {
      if (!pag) { id = 'inicio'; pag = window.PAGINAS.inicio; }
      page(pag, id === 'inicio');
      titulo = pag.titulo;
    }
    document.body.classList.toggle('pasos', inStep);
    document.documentElement.classList.toggle('pasos', inStep);
    claveParaLector(main);
    medirBarra();
    Array.prototype.forEach.call(document.querySelectorAll('.site-footer a'), function (l) {
      var activo = l.getAttribute('data-id') === (g || (pag && pag.enInicio) ? 'inicio' : id);
      if (activo) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
    });
    var key = id + '/' + (p.fin ? 'fin' : p.n);
    if (key !== lastKey) {
      window.scrollTo(0, 0);
      $('foco').focus();
      live.textContent = paraLector(inStep ? 'Paso ' + p.n + ' de ' + g.pasos.length + (p.n === g.pasos.length ? '. Último paso de esta guía' : '') + ': ' + g.pasos[p.n - 1].titulo : titulo);
      document.title = titulo + ' · El derecho a poder hacerlo solo';
    }
    lastKey = key;
    if (curHash !== location.hash) { prevHash = curHash; curHash = location.hash; }
  }

  var salto = document.querySelector('.skip');
  if (salto) salto.addEventListener('click', function (e) { e.preventDefault(); main.focus(); });
  window.addEventListener('resize', medirBarra);
  window.addEventListener('hashchange', render);
  render();
})();
