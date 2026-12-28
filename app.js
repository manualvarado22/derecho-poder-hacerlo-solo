// app.js: toda la lógica de la app. Sin frameworks, librerías ni paso de compilación.
//
// CÓMO FUNCIONA LA SINGLE-PAGE APP
// Solo existe un documento, index.html. Nunca se pide otra página al servidor:
//   1. Los enlaces apuntan a un fragmento, p. ej. href="#clave-registro/paso-3".
//   2. Al pulsarlos, el navegador cambia la URL sin recargar y lanza el evento "hashchange".
//   3. render() (abajo) lee el fragmento con parse() y decide qué pantalla toca.
//   4. cover(), step(), fin() o page() construyen un texto HTML y lo ponen en <main>.
//      La cabecera y el menú inferior no se redibujan.
//   5. Como no hay carga de página, el lector de pantalla no se entera solo del cambio:
//      render() mueve el foco al título (#foco), avisa en la región aria-live (#anuncios)
//      y actualiza el título de la pestaña.
// Gracias al fragmento, funcionan Atrás/Adelante, refrescar y guardar un enlace a un paso.
//
// RUTAS
//   (vacía) o #inicio     página principal con el índice de guías
//   #<guía>               portada de la guía
//   #<guía>/paso-N        paso N (empieza en 1)
//   #<guía>/fin           pantalla final
//   #<página>             entrada de window.PAGINAS
//
// DATOS (se cargan antes que este archivo, ver index.html)
//   window.GUIAS (guias/*.js), window.INDICE (guias/indice.js), window.PAGINAS (paginas.js),
//   window.OPCIONES (opciones.js)
//
// ESTADO
//   La pantalla sale de la URL. El modo ('visual' o 'lector') se guarda en sessionStorage.
//
// Todo va dentro de una función que se ejecuta sola, para no crear variables globales.
(function () {
  // Elementos fijos de index.html: donde se dibuja y donde se anuncia.
  var main = document.getElementById('contenido');
  var live = document.getElementById('anuncios');
  // Nombre con el que se guarda el modo en el navegador.
  // lastKey: última pantalla dibujada (distingue un cambio de pantalla de un simple redibujado).
  // curHash / prevHash: ruta actual y anterior, para saber desde dónde se abre cada página.
  var CLAVE_MODO = 'guia-modo';
  var lastKey = '', modo = leerModo(), curHash = '', prevHash = '';
  // origen[página] = ruta desde la que se abrió. Lo usa «Volver» (data-back). Guarda uno por
  // página para que ir de «Otras formas» a «Accesibilidad» y volver no forme un bucle.
  var origen = {};

  // sessionStorage sobrevive a refrescar y se borra al cerrar la pestaña. Solo guarda
  // 'visual' o 'lector', ningún dato personal. El try/catch es porque el navegador puede
  // bloquear el almacenamiento; en ese caso el modo dura hasta que se refresque.
  function leerModo() {
    try { return sessionStorage.getItem(CLAVE_MODO) === 'lector' ? 'lector' : 'visual'; }
    catch (e) { return 'visual'; }
  }
  // Cambiar siempre el modo con esta función, para que quede guardado.
  function cambiarModo(nuevo) {
    modo = nuevo;
    try { sessionStorage.setItem(CLAVE_MODO, nuevo); } catch (e) {}
  }

  // esc(): convierte un texto en HTML seguro (p. ej. «<» en «&lt;»). Usar con todo dato
  // que se inserte con innerHTML. $(): atajo de getElementById.
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  function $(id) { return document.getElementById(id); }
  // «·» separa visualmente; el lector de pantalla no debe leer «punto central», así que oye una coma.
  function punto(t) { return esc(t).split(' · ').join('<span aria-hidden="true"> · </span><span class="sr-only">, </span>'); }

  // Lee la ruta: "#clave-registro/paso-3" -> { id: 'clave-registro', fin: false, n: 3 }.
  // n = 0 (o NaN) significa que no es un paso.
  function parse() {
    var m = location.hash.replace('#', '').split('/');
    return { id: m[0], fin: m[1] === 'fin', n: m[1] ? parseInt(m[1].replace('paso-', ''), 10) : 0 };
  }
  // Número (desde 1) del paso con ese id; 0 si no existe. Los saltos usan ids para no
  // romperse al insertar o quitar pasos.
  function idx(g, pid) {
    for (var i = 0; i < g.pasos.length; i++) if (g.pasos[i].id === pid) return i + 1;
    return 0;
  }
  // «Cl@ve» se ve así, pero el lector de pantalla debe decir «Clave».
  function paraLector(t) { return String(t).replace(/Cl@ve/g, 'Clave'); }
  // Recorre los nodos de texto ya dibujados y sustituye cada «Cl@ve» por dos <span>:
  // uno visible oculto al lector y otro invisible (.sr-only) que dice «Clave».
  // Solo afecta al texto; los atributos (aria-label, alt) usan paraLector().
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
  // Guarda en la variable CSS --bar-h la altura de la barra fija, para que no tape el
  // elemento enfocado ni el pie (ver styles.css). Si la barra no está fija (modo lector,
  // pantallas muy bajas) vale 0.
  function medirBarra() {
    var b = main.querySelector('.bar'), h = 0;
    if (b && window.getComputedStyle(b).position === 'fixed') h = b.offsetHeight;
    document.documentElement.style.setProperty('--bar-h', h + 'px');
  }

  // Iconos dibujados en SVG (sin archivos ni librerías). Van siempre junto a un texto y
  // ocultos al lector de pantalla. Las guías los piden por su nombre (campo «icono»).
  var ICONOS = {
    volver: '<path d="M12 6l-6 6 6 6M6 12h15"/>',
    dni: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="10" r="2"/><path d="M4 16l1.5-2.5h5L12 16M14 10h5M14 14h5"/>',
    movil: '<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M10 5h4M11 19h2"/>',
    correo: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    luz: '<circle cx="12" cy="12" r="4"/><path d="M19 12h3M2 12h3M12 2v3M12 19v3M16.95 16.95l2.12 2.12M4.93 4.93l2.12 2.12M7.05 16.95l-2.12 2.12M19.07 4.93l-2.12 2.12"/>',
    info: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="7" r="1.17" fill="currentColor" stroke="none"/><path d="M12 11v6"/>',
    camara: '<rect x="2" y="6" width="20" height="15" rx="2"/><path d="M8 6l2-3h4l2 3"/><circle cx="12" cy="13" r="4"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    ojo: '<path d="M2 12l4-5 6-2 6 2 4 5-4 5-6 2-6-2z"/><circle cx="12" cy="12" r="3"/>',
    cascos: '<path d="M3 12a9 9 0 0 1 18 0"/><rect x="3" y="14" width="5" height="8" rx="2"/><rect x="16" y="14" width="5" height="8" rx="2"/>',
    dispositivo: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M2 21h20M9 17l-1 4M15 17l1 4"/>',
    carta: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    aviso: '<path d="M12 3L2 20h20z"/><path d="M12 9v5"/><circle cx="12" cy="17" r="1.17" fill="currentColor" stroke="none"/>',
    calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'
  };
  // HTML del icono n; si el nombre no existe (o falta), no dibuja nada.
  function icono(n) {
    return ICONOS[n] ? '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONOS[n] + '</svg>' : '';
  }

  // Un radio de elección de modo. v: valor; ico: icono; t: título (nombre accesible); d: descripción.
  function opcion(v, ico, t, d) {
    return '<label class="opt"><input type="radio" name="modo" value="' + v + '"' + (modo === v ? ' checked' : '') +
      ' aria-labelledby="modo-' + v + '-t" aria-describedby="modo-' + v + '-d">' + icono(ico) +
      '<span><strong id="modo-' + v + '-t">' + t + '</strong><span id="modo-' + v + '-d">' + d + '</span></span></label>';
  }

  // PORTADA de la guía g (#id). El orden pone la información importante antes de «Empezar».
  function cover(g, id) {
    main.innerHTML =
      '<a class="back" href="' + esc(g.volver ? g.volver.href : '#inicio') + '">' + icono('volver') + '<span>' + esc(g.volver ? g.volver.texto : 'Volver al inicio') + '</span></a>' +
      '<h2 id="foco" tabindex="-1">' + esc(g.titulo) + '</h2>' +
      '<p class="sub">' + punto(g.subtitulo) + '</p>' +
      '<div class="note"><p>' + esc(g.intro) + '</p></div>' +
      '<h3>Lo que necesitas para este trámite</h3>' +
      // role="list": algunos lectores dejan de anunciar la lista si no tiene viñetas.
      '<ul class="needs tarjetas" role="list">' + g.requisitos.map(function (r) {
        return '<li>' + icono(r.icono) + '<span>' + esc(r.texto) + '</span></li>';
      }).join('') + '</ul>' +
      (g.extra || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
      g.avisos.map(function (a) {
        return '<section class="warn"><div class="cab">' + icono(a.icono) + '<h3>' + esc(a.titulo) + '</h3></div>' +
          a.texto.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</section>';
      }).join('') +
      '<h3>La página oficial donde se hace este trámite es:</h3>' +
      '<a class="btn" href="' + esc(g.oficial) + '" target="_blank" rel="noopener noreferrer"><span>Abrir la página oficial (se abre en una pestaña nueva)</span></a>' +
      '<p class="url">' + esc(g.oficial.replace('https://', '')) + '</p>' +
      // La explicación va antes de las opciones para que se lea antes de llegar a ellas.
      // aria-describedby la asocia al grupo, para que el lector pueda anunciarla al entrar con Tab.
      '<fieldset class="modo" aria-describedby="modo-ayuda"><legend>¿Cómo quieres que te acompañemos?</legend>' +
      '<p id="modo-ayuda">Selecciona el modo de acompañamiento más apropiado para ti. Puedes cambiar de modo en cualquier paso de la guía.</p>' +
      opcion('visual', 'ojo', 'Con imágenes y texto', 'Verás una pantalla de ejemplo y las indicaciones con números.') +
      opcion('lector', 'cascos', 'Con lector de pantalla', 'Textos pensados para escucharse, sin referencias a imágenes ni círculos.') +
      '</fieldset>' +
      '<a class="btn primary" href="#' + id + '/paso-1" aria-label="Empezar esta guía">Empezar</a>' +
      (g.alternativas ? '<p><a href="' + esc(g.alternativas) + '">¿Prefieres no usar la cámara? Otras formas de registrarte en Cl@ve</a></p>' : '') +
      (g.nota ? '<p class="foot">' + esc(g.nota) + '</p>' : '');
    // innerHTML crea elementos nuevos: los eventos hay que conectarlos en cada dibujado.
    Array.prototype.forEach.call(main.querySelectorAll('input[name=modo]'), function (r) {
      r.addEventListener('change', function () { cambiarModo(r.value); });
    });
  }

  // PASO n de la guía g. Los campos de cada paso (s) se explican en NOTAS.md.
  // lector = true: usa el texto «ciegos», sin imagen y con los botones apilados.
  function step(g, id, n) {
    var s = g.pasos[n - 1], total = g.pasos.length, lector = modo === 'lector';
    var texto = lector ? s.ciegos : s.visual;
    var skip = s.saltarA ? idx(g, s.saltarA) : 0;
    // Imagen real si el paso la tiene; si no, un marcador de posición.
    var visual = s.imagen
      ? '<img class="shot" src="' + esc(s.imagen) + '" alt="' + esc(paraLector(s.alt || '')) + '">'
      : '<div class="ph" role="img" aria-label="' + esc(paraLector(s.alt || 'Imagen de ejemplo pendiente de añadir.')) + '">Aquí irá la imagen de este paso</div>';
    // Botones y aviso del final del paso. Se preparan aparte porque su ORDEN depende del modo.
    var botonDif = '<button type="button" class="btn" id="bDif" aria-expanded="false" aria-controls="dif">Mi pantalla es diferente</button>';
    var botonModo = '<button type="button" class="btn" id="bModo">Cambiar a ' + (lector ? 'imágenes y texto' : 'lector de pantalla') + '</button>';
    var avisoDif = '<div class="help" id="dif" hidden>' + (s.variacion ? esc(s.variacion) + ' ' : '') +
      (g.alternativas
        ? 'Si tu pantalla no se parece a la de esta guía, sigue las indicaciones de la aplicación Cl@ve, pide ayuda a una persona de confianza o mira otras formas de registrarte.'
        : 'Si tu pantalla no se parece a la de esta guía, sigue las indicaciones de la web oficial o pide ayuda a una persona de confianza.') +
      (g.alternativas ? ' <a href="' + esc(g.alternativas) + '">Otras formas de registrarte en Cl@ve</a>' : '') + '</div>';
    var volver = '<a class="btn" href="#' + (n === 1 ? id : id + '/paso-' + (n - 1)) + '" aria-label="' + (n === 1 ? 'Volver a la portada de la guía' : 'Volver al paso anterior') + '">Volver</a>';
    var continuar = '<a class="btn primary" href="#' + (n === total ? id + '/fin' : id + '/paso-' + (n + 1)) + '" aria-label="' + (n === total ? 'Terminar esta guía' : 'Continuar al paso siguiente') + '">' + (n === total ? 'Terminar' : 'Continuar') + '</a>';
    // El orden de estas líneas es el orden de lectura y del Tab. «Salir de la guía» va
    // justo después del título, que es donde queda el foco al cambiar de paso.
    main.innerHTML =
      '<div class="banner"><small>Estás en la guía</small><strong>' + esc(g.titulo) + '</strong></div>' +
      '<p style="margin:.75rem 0 0" >Paso ' + n + ' de ' + total + '</p>' +
      (n === total ? '<p style="margin:0"><strong>Último paso de esta guía</strong></p>' : '') +
      '<div class="progress" aria-hidden="true"><span style="width:' + (n / total * 100) + '%"></span></div>' +
      '<h2 id="foco" tabindex="-1">' + esc(s.titulo) + '</h2>' +
      '<a class="back" href="#' + id + '">Salir de la guía (volver a la portada)</a>' +
      (s.condicional ? '<p class="cond"><strong>Este paso solo aparece a veces.</strong> Si no te ha aparecido, ' + (skip ? 'usa el botón «No me ha aparecido».' : 'pulsa «Continuar».') + '</p>' : '') +
      (s.avisos || []).map(function (a) { return '<div class="warn"><p><strong>Aviso:</strong> ' + esc(a) + '</p></div>'; }).join('') +
      '<div class="demo' + (lector || s.sinImagen ? ' solo">' : '"><figure><figcaption>' + punto('Ejemplo · no es la pantalla oficial') + '</figcaption>' + visual + '</figure>') +
      '<div class="panel"><p>' + esc(texto) + '</p></div></div>' +
      (s.ayuda ? '<div class="help" id="ayuda"><h3>Ayuda</h3><p>' + esc(s.ayuda) + '</p></div>' : '') +
      // Guías de demostración: opciones que existen en la web oficial pero que la guía no sigue.
      // Son texto y no botones deshabilitados, para que se lean y no confundan al usar Tab.
      (s.noDisponibles ? '<h3>Otras opciones (no disponibles en esta demostración)</h3><ul class="guides" role="list">' +
        s.noDisponibles.opciones.map(function (o) { return '<li><span class="pendiente">' + esc(o) + '</span></li>'; }).join('') +
        '</ul><p>Esta guía todavía no está completa y sigue la opción «' + esc(s.noDisponibles.sigue) + '».</p>' : '') +
      (s.alternativa && g.alternativas ? '<div class="alt"><strong>¿Prefieres no usar la cámara?</strong><a class="btn" href="' + esc(g.alternativas) + '">Otras formas de registrarte en Cl@ve</a></div>' : '') +
      (skip ? '<a class="btn" href="#' + id + '/paso-' + skip + '">No me ha aparecido: ir al paso ' + skip + '</a>' : '') +
      // Modo lector: el aviso queda entre los dos botones (justo bajo el que lo abre) y
      // «Continuar» va encima de «Volver». Se cambia el orden en el HTML, no con CSS,
      // para que lo visual, el Tab y la lectura coincidan.
      (lector ? '<div class="row apilada">' + botonDif + avisoDif + botonModo + '</div>'
        : '<div class="row">' + botonDif + botonModo + '</div>' + avisoDif) +
      '<nav class="bar' + (lector ? ' en-flujo' : '') + '" aria-label="Navegación de la guía"><div>' +
      (lector ? continuar + volver : volver + continuar) + '</div></nav>';

    // Botón que muestra u oculta un bloque. aria-expanded hace que el lector diga
    // «expandido» o «contraído». El foco no se mueve y no hay lectura automática.
    function toggle(bid, pid) {
      var b = $(bid), h = $(pid);
      b.addEventListener('click', function () {
        var open = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', String(!open)); h.hidden = open;
      });
    }
    toggle('bDif', 'dif');

    // Cambiar de modo redibuja el mismo paso; como la ruta no cambia, el foco se pone aquí.
    $('bModo').addEventListener('click', function () {
      cambiarModo(lector ? 'visual' : 'lector'); render();
      $('foco').focus();
      live.textContent = modo === 'lector' ? 'Modo con lector de pantalla activado' : 'Modo con imágenes y texto activado';
    });
  }

  // PANTALLA FINAL (provisional), común a todas las guías.
  function fin(g, id) {
    main.innerHTML =
      '<h2 id="foco" tabindex="-1">Has finalizado la guía</h2>' +
      '<p class="sub">' + esc(g.titulo) + '</p>' +
      '<div class="warn"><p><strong>Página de prueba:</strong> todavía no tiene contenido real.</p></div>' +
      '<p>Antes de cerrar la aplicación, confirma que has obtenido lo que necesitabas de este trámite; por ejemplo, haberte registrado o haber conseguido un certificado.</p>' +
      '<p><a class="btn" href="#' + id + '/paso-' + g.pasos.length + '">Regresar a la guía</a></p>' +
      '<p><a class="btn primary" href="#inicio">Completar guía</a></p>';
  }

  // PÁGINA que no es guía. withList añade el índice de guías (solo en inicio).
  // p.html es HTML propio escrito en paginas.js, por eso no pasa por esc().
  function page(p, withList) {
    var list = '';
    if (withList) {
      list = '<ul class="guides">' + (window.INDICE || []).map(function (e) {
        var inner = '<strong>' + esc(e.titulo) + '</strong><span>' + punto(e.desc || '') + '</span>';
        return e.id
          ? '<li><a href="#' + e.id + '">' + inner + '</a></li>'
          // Sin guía todavía: es texto y no un enlace, para no ofrecer algo que no hace nada.
          : '<li><div class="pendiente">' + inner + '<span>Próximamente</span></div></li>';
      }).join('') + '</ul>';
    }
    main.innerHTML = '<h2 id="foco" tabindex="-1">' + esc(p.titulo) + '</h2>' + p.html + list;
    // [data-back]: vuelve a la pantalla desde la que se llegó; si no la hay, usa el href.
    Array.prototype.forEach.call(main.querySelectorAll('[data-back]'), function (l) {
      l.addEventListener('click', function (e) { e.preventDefault(); location.hash = origen[parse().id] || l.getAttribute('href'); });
    });
    // Página «Accesibilidad»: conecta sus radios (en las demás no hay ninguno que conectar).
    if (parse().id === 'opciones') window.OPCIONES.activar(main, function (m) { live.textContent = m; });
  }

  // El «enrutador»: se llama al cargar, en cada cambio de ruta y al cambiar de modo.
  // Una ruta desconocida muestra el inicio.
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
    // La clase .pasos activa en CSS el espacio reservado para la barra fija.
    document.body.classList.toggle('pasos', inStep);
    document.documentElement.classList.toggle('pasos', inStep);
    claveParaLector(main);
    medirBarra();
    // Marca en el menú inferior la sección actual (aria-current).
    Array.prototype.forEach.call(document.querySelectorAll('.site-footer a'), function (l) {
      var activo = l.getAttribute('data-id') === (g || (pag && pag.enInicio) ? 'inicio' : id);
      if (activo) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
    });
    // Solo si es una pantalla NUEVA: subir arriba, enfocar el título, anunciar y
    // renombrar la pestaña. Al cambiar de modo la clave no cambia y no se repite.
    var key = id + '/' + (p.fin ? 'fin' : p.n);
    if (key !== lastKey) {
      window.scrollTo(0, 0);
      $('foco').focus();
      live.textContent = paraLector(inStep ? 'Paso ' + p.n + ' de ' + g.pasos.length + (p.n === g.pasos.length ? '. Último paso de esta guía' : '') + ': ' + g.pasos[p.n - 1].titulo : titulo);
      document.title = titulo + ' · El derecho a poder hacerlo solo';
    }
    lastKey = key;
    if (curHash !== location.hash) {
      prevHash = curHash; curHash = location.hash;
      // Se anota de dónde se viene, salvo que se esté regresando de una página que se
      // abrió desde esta (su origen es la ruta actual).
      if (origen[prevHash.replace('#', '')] !== curHash) origen[id] = prevHash;
    }
    limpiarInicio();
  }

  // Quita «#inicio» de la barra de direcciones sin recargar. replaceState cambia la URL
  // de la entrada actual del historial y no lanza "hashchange".
  function limpiarInicio() {
    if (location.hash !== '#inicio' && location.hash !== '#') return;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  }

  // Si ya estamos en la portada con la URL limpia, pulsar «Inicio» o el título no debe
  // añadir otra entrada al historial. Se escucha en document para valer también con
  // enlaces dibujados más tarde.
  document.addEventListener('click', function (e) {
    var enlace = e.target.closest('a[href="#inicio"]');
    if (enlace && location.hash === '') e.preventDefault();
  });

  // «Saltar al contenido» usa href="#contenido", que aquí se tomaría como una ruta:
  // se cancela y solo se mueve el foco.
  var salto = document.querySelector('.skip');
  if (salto) salto.addEventListener('click', function (e) { e.preventDefault(); main.focus(); });
  window.addEventListener('resize', medirBarra);
  // Aquí arranca todo: redibujar en cada cambio de ruta, y una primera vez al cargar.
  window.addEventListener('hashchange', render);
  render();
})();
