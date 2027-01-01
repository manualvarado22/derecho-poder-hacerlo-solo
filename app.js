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
  // Último paso o portada visto: a él vuelve una ayuda. Si se abre la ayuda directamente, no hay.
  var desde = null;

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
    // ayuda: nombre de la subpantalla en «#guía/ayuda-nombre».
    return { id: m[0], ayuda: /^ayuda-/.test(m[1] || '') ? m[1].slice(6) : '', fin: m[1] === 'fin', n: m[1] ? parseInt(m[1].replace('paso-', ''), 10) : 0 };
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
  // Iconos dibujados en SVG (sin archivos ni librerías). Van siempre junto a un texto y
  // ocultos al lector de pantalla. Las guías los piden por su nombre (campo «icono»).
  var ICONOS = {
    llave: '<circle cx="8" cy="15" r="5"/><path d="M11.5 11.5L21 2M16 7l3 3"/>',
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
    calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    siguiente: '<path d="M9 6l6 6-6 6"/>',
    pregunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7"/><circle cx="12" cy="17" r="1.17" fill="currentColor" stroke="none"/>'
  };
  // HTML del icono n; si el nombre no existe (o falta), no dibuja nada.
  function icono(n) {
    return ICONOS[n] ? '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONOS[n] + '</svg>' : '';
  }

  // Fila superior de cada paso: enlace para salir y etiqueta con la guía y el paso.
  function cabeceraPaso(g, id, etiqueta) {
    return '<div class="paso-cab"><a class="back" href="#' + id + '">' + icono('volver') + '<span>Salir de la guía (volver a la portada)</span></a>' +
      '<p class="pastilla">' + punto(g.titulo + ' · ' + etiqueta) + '</p></div>';
  }

  // Convierte el texto de un paso en párrafos y tarjetas numeradas. En guias/ cada salto de
  // línea separa bloques: con «> » delante es un párrafo suelto; sin él, una instrucción
  // (su primera frase sale en negrita).
  // Número de la tarjeta: en modo visual, si cita un «círculo N», usa N para que coincida
  // con la imagen; en los demás casos sigue al número anterior.
  function instrucciones(texto, visual) {
    var html = '', abierta = false, n = 0;
    texto.split('\n').forEach(function (linea) {
      if (linea.indexOf('> ') === 0) {
        if (abierta) { html += '</ol>'; abierta = false; }
        html += '<p>' + esc(linea.slice(2)) + '</p>';
        return;
      }
      var c = visual && linea.match(/círculo (\d+)/);
      n = c ? Number(c[1]) : n + 1;
      // Corta tras el primer punto seguido de mayúscula (o de comillas y signos de apertura).
      var f = linea.match(/^(.*?[.!?]»?)\s+(?=[A-ZÁÉÍÓÚÑ¿¡«])(.*)$/);
      // role="list": algunos lectores dejan de anunciar la lista si no tiene viñetas.
      if (!abierta) { html += '<ol class="instrucciones" role="list">'; abierta = true; }
      // El número es texto real para que también lo diga el lector de pantalla.
      html += '<li value="' + n + '"><span class="num">' + n + '</span><div><strong>' + esc(f ? f[1] : linea) + '</strong>' +
        (f ? '<span class="detalle">' + esc(f[2]) + '</span>' : '') + '</div></li>';
    });
    return html + (abierta ? '</ol>' : '');
  }

  // Avisos de seguridad de un paso, todos en un solo recuadro. Con uno es un párrafo (así el
  // lector no anuncia «lista de 1 elemento»); con dos o más, una lista.
  function avisosPaso(avisos) {
    if (!avisos.length) return '';
    var varios = avisos.length > 1;
    return '<div class="warn aviso-paso"><h3>' + (varios ? 'Avisos' : 'Aviso') + '</h3>' +
      (varios ? '<ul role="list">' + avisos.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>'
        : '<p>' + esc(avisos[0]) + '</p>') + '</div>';
  }

  // Pasos con «tenerEnCuenta»: cada línea del texto es un punto de una lista dentro de un recuadro,
  // en lugar de párrafos sueltos. Se quita la marca «> » porque aquí no se distingue.
  function tenerEnCuenta(texto) {
    return '<div class="help"><h3>Tener en cuenta para este paso</h3><ul role="list">' +
      texto.split('\n').map(function (l) { return '<li>' + esc(l.replace(/^> /, '')) + '</li>'; }).join('') +
      '</ul></div>';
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
      '<div class="titulo-portada">' + icono(g.icono) + '<div><h2 id="foco" tabindex="-1">' + esc(g.titulo) + '</h2>' +
      '<p class="sub">' + punto(g.subtitulo) + '</p></div></div>' +
      '<div class="note"><p>' + esc(g.intro) + '</p></div>' +
      '<h3>Lo que necesitas para este trámite</h3>' +
      // role="list": algunos lectores dejan de anunciar la lista si no tiene viñetas.
      '<ul class="needs" role="list">' + g.requisitos.map(function (r) {
        return '<li>' + icono(r.icono) + '<span>' + esc(r.texto) + '</span></li>';
      }).join('') + '</ul>' +
      (g.extra || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
      g.avisos.map(function (a) {
        return '<section class="warn con-icono">' + icono(a.icono) + '<div><h3>' + esc(a.titulo) + '</h3>' +
          a.texto.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div></section>';
      }).join('') +
      // Sin web oficial (el trámite se hace en una aplicación) no se dibuja este bloque.
      (g.oficial ? '<h3>La página oficial donde se hace este trámite es:</h3>' +
      '<a class="btn" href="' + esc(g.oficial) + '" target="_blank" rel="noopener noreferrer"><span>Abrir la página oficial (se abre en una pestaña nueva)</span></a>' +
      '<p class="url">' + esc(g.oficial.replace('https://', '')) + '</p>' : '') +
      // La explicación va antes de las opciones para que se lea antes de llegar a ellas.
      // aria-describedby la asocia al grupo, para que el lector pueda anunciarla al entrar con Tab.
      '<fieldset class="modo" aria-describedby="modo-ayuda"><legend>¿Cómo quieres que te acompañemos?</legend>' +
      '<p id="modo-ayuda">Selecciona el modo de acompañamiento más apropiado para ti. Puedes cambiar de modo en cualquier paso de la guía.</p><div class="modos">' +
      opcion('visual', 'ojo', 'Con imágenes y texto', 'Verás una pantalla de ejemplo y las indicaciones con números.') +
      opcion('lector', 'cascos', 'Con lector de pantalla', 'Textos pensados para escucharse, sin referencias a imágenes ni círculos.') +
      '</div></fieldset>' +
      '<a class="btn primary empezar" href="#' + id + '/paso-1" aria-label="Empezar esta guía">Empezar' + icono('siguiente') + '</a>' +
      (g.ayudasPortada ? window.BLOQUES.pintar(g.ayudasPortada, g, id) : '') +
      (g.alternativas ? '<p><a href="' + esc(g.alternativas) + '">¿Prefieres no usar la cámara? Otras formas de registrarte en Cl@ve</a></p>' : '') +
      (g.nota ? '<p class="foot">' + esc(g.nota) + '</p>' : '');
    // innerHTML crea elementos nuevos: los eventos hay que conectarlos en cada dibujado.
    Array.prototype.forEach.call(main.querySelectorAll('input[name=modo]'), function (r) {
      r.addEventListener('change', function () { cambiarModo(r.value); });
    });
  }

  // PASO n de la guía g. Los campos de cada paso (s) se explican en NOTAS.md.
  // lector = true: usa el texto «ciegos», sin imagen y con los botones apilados.
  // El orden sigue el diseño: salir, etiqueta, título, imagen, instrucciones, ayuda y botones.
  function step(g, id, n) {
    var s = g.pasos[n - 1], total = g.pasos.length, lector = modo === 'lector';
    // Guías por bloques: el contenido lo dibuja bloques.js; avisos y ayuda dependen del modo.
    var texto = g.bloques ? '' : lector ? s.ciegos : s.visual;
    var avisos = (g.bloques && lector ? s.avisosCiegos : s.avisos) || [];
    var ayuda = g.bloques ? (lector ? s.ayudaCiegos : s.ayuda) : (s.ayuda ? [s.ayuda] : []);
    var titulo = (lector && s.tituloCiegos) || s.titulo;
    var skip = s.saltarA ? idx(g, s.saltarA) : 0;
    // Imagen real si el paso la tiene; si no, un marcador de posición.
    var visual = s.imagen
      ? '<img class="shot" src="' + esc(s.imagen) + '" alt="' + esc(paraLector(s.alt || '')) + '">'
      : '<div class="ph" role="img" aria-label="' + esc(paraLector(s.alt || 'Imagen de ejemplo pendiente de añadir.')) + '">Aquí irá la imagen de este paso</div>';
    // Botones y aviso del final del paso. Se preparan aparte porque su ORDEN depende del modo.
    var botonDif = '<button type="button" class="btn" id="bDif" aria-expanded="false" aria-controls="dif">' + icono('pregunta') + 'Mi pantalla es diferente</button>';
    var botonModo = '<button type="button" class="btn" id="bModo">Cambiar a ' + (lector ? 'imágenes y texto' : 'lector de pantalla') + '</button>';
    var avisoDif = '<div class="help" id="dif" hidden>' + (s.variacion ? esc(s.variacion) + ' ' : '') +
      (g.diferente ? g.diferente : g.alternativas
        ? 'Si tu pantalla no se parece a la de esta guía, sigue las indicaciones de la aplicación Cl@ve, pide ayuda a una persona de confianza o mira otras formas de registrarte.'
        : 'Si tu pantalla no se parece a la de esta guía, sigue las indicaciones de la web oficial o pide ayuda a una persona de confianza.') +
      (g.alternativas ? ' <a href="' + esc(g.alternativas) + '">Otras formas de registrarte en Cl@ve</a>' : '') + '</div>';
    // Si el texto del paso nombra el botón «Volver», se llama así para que coincidan;
    // en los demás pasos es «Anterior», como en el diseño.
    var atras = texto.indexOf('«Volver') !== -1 ? 'Volver' : 'Anterior';
    // El aria-label empieza por el texto visible, para que funcione el control por voz.
    var destino = n === 1 ? 'a la portada de la guía' : 'al paso anterior';
    var volver = '<a class="btn" href="#' + (n === 1 ? id : id + '/paso-' + (n - 1)) + '" aria-label="' +
      (atras === 'Volver' ? 'Volver ' : 'Anterior: volver ') + destino + '">' + icono('volver') + atras + '</a>';
    var continuar = '<a class="btn primary" href="#' + (n === total ? id + '/fin' : id + '/paso-' + (n + 1)) + '" aria-label="' + (n === total ? 'Terminar esta guía' : 'Continuar al paso siguiente') + '">' + (n === total ? 'Terminar' : 'Continuar') + icono('siguiente') + '</a>';
    // El orden de estas líneas es el orden de lectura y del Tab. «Salir de la guía» va
    // encima del título (como en el diseño): desde el título se llega con Mayús+Tab.
    main.innerHTML =
      cabeceraPaso(g, id, 'Paso ' + n + ' de ' + total) +
      (n === total ? '<p><strong>Último paso de esta guía</strong></p>' : '') +
      '<h2 id="foco" tabindex="-1">' + esc(titulo) + '</h2>' +
      (s.condicional ? '<p class="cond"><strong>Este paso solo aparece a veces.</strong> Si no te ha aparecido, ' + (skip ? 'usa el botón «No me ha aparecido».' : 'pulsa «Continuar».') + '</p>' : '') +
      avisosPaso(avisos) +
      (g.bloques ? window.BLOQUES.pintar(lector ? s.ciegos : s.visual, g, id) +
        '<p><strong>' + esc(lector ? g.cierreCiegos : g.cierre) + '</strong></p>' : '') +
      (g.bloques || lector || s.sinImagen ? '' : '<figure class="ejemplo">' + visual + '<figcaption>' + punto('Ejemplo · no es la pantalla oficial') + '</figcaption></figure>') +
      (g.bloques ? '' : s.tenerEnCuenta ? tenerEnCuenta(texto) : instrucciones(texto, !lector)) +
      (ayuda.length ? '<div class="help" id="ayuda"><h3>Ayuda</h3>' + ayuda.map(function (a) { return '<p>' + esc(a) + '</p>'; }).join('') + '</div>' : '') +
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
      '<nav class="bar' + (lector ? ' en-flujo' : '') + '" aria-label="Navegación de la guía">' +
      (lector ? continuar + volver : volver + continuar) + '</nav>';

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
      cabeceraPaso(g, id, 'Fin') +
      '<h2 id="foco" tabindex="-1">Has finalizado la guía</h2>' +
      // Con «final» propio se muestra ese contenido; si no, la página de prueba.
      (g.final ? window.BLOQUES.pintar(g.final, g, id) : '<div class="warn"><p><strong>Página de prueba:</strong> todavía no tiene contenido real.</p></div>' +
      '<div class="note"><p>Antes de cerrar la aplicación, confirma que has obtenido lo que necesitabas de este trámite; por ejemplo, haberte registrado o haber conseguido un certificado.</p></div>') +
      '<div class="bar"><a class="btn" href="#' + id + '/paso-' + g.pasos.length + '">Regresar a la guía</a>' +
      '<a class="btn primary" href="#inicio">Completar guía</a></div>';
  }

  // AYUDA: subpantalla de una guía por bloques. «Volver» regresa al paso desde el que se abrió.
  function ayudaGuia(g, id, a) {
    var ruta = desde && desde.id === id ? desde.n : 0;
    if (!desde || desde.id !== id) {
      g.pasos.forEach(function (s, i) { if (s.id === a.origen) ruta = i + 1; });
    }
    var enlace = '<a class="btn primary" href="#' + id + (ruta ? '/paso-' + ruta : '') + '">' + (ruta ? 'Volver al paso ' + ruta : 'Volver a la portada de la guía') + '</a>';
    main.innerHTML = cabeceraPaso(g, id, 'Ayuda') + '<h2 id="foco" tabindex="-1">' + esc(a.titulo) + '</h2>' +
      window.BLOQUES.pintar(modo === 'lector' ? a.ciegos : a.visual, g, id) +
      '<p><strong>Cuando termines esta ayuda, vuelve al paso que estabas haciendo.</strong></p>' + enlace;
  }

  // Una guía del índice (window.INDICE) como elemento de lista.
  function entrada(e) {
    var inner = '<strong>' + esc(e.titulo) + '</strong><span>' + punto(e.desc || '') + '</span>';
    return e.id
      ? '<li><a href="#' + e.id + '">' + inner + '</a></li>'
      // Sin guía todavía: es texto y no un enlace, para no ofrecer algo que no hace nada.
      : '<li><div class="pendiente">' + inner + '<span>Próximamente</span></div></li>';
  }

  // Deja un texto comparable: sin mayúsculas ni tildes, y «@» como «a» («Cl@ve» = «clave»).
  function normalizar(t) {
    return String(t).toLowerCase().replace(/@/g, 'a').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  // Se vacía la región y se escribe un instante después, para que un mensaje repetido
  // se vuelva a anunciar.
  var espera;
  function anunciar(mensaje) {
    clearTimeout(espera);
    live.textContent = '';
    espera = setTimeout(function () { live.textContent = paraLector(mensaje); }, 150);
  }

  // Buscador del inicio. Busca solo al pulsar «Buscar» o Intro (no al escribir, para no
  // llenar de anuncios al lector) y no mueve el foco. Al volver al inicio la pantalla se
  // redibuja, así que empieza vacío y con todos los trámites.
  function buscador() {
    var campo = $('buscar'), resultado = $('resultado');
    var todas = window.INDICE || [];
    var lista = document.createElement('ul');
    lista.className = 'guides';
    lista.setAttribute('role', 'list');
    // La lista va dentro del recuadro de búsqueda, debajo del recuento.
    main.querySelector('.buscador').appendChild(lista);
    lista.innerHTML = todas.map(entrada).join('');
    var textoTodos = 'Se muestran todos los trámites: ' + todas.length + '.';
    resultado.textContent = textoTodos;

    // Redibuja la lista y el recuento. Solo aquí se llama a claveParaLector: en el primer
    // dibujado ya lo hace render().
    function mostrar(guias, mensaje) {
      lista.innerHTML = guias.map(entrada).join('');
      lista.hidden = !guias.length;
      resultado.textContent = mensaje;
      claveParaLector(lista);
      claveParaLector(resultado);
      anunciar(mensaje);
    }

    main.querySelector('.buscador form').addEventListener('submit', function (e) {
      e.preventDefault();
      var consulta = campo.value.trim();
      // Campo vacío (o solo espacios): se muestran todos, sin recargar la página.
      if (!consulta) {
        campo.value = '';
        mostrar(todas, textoTodos);
        return;
      }
      // Deben aparecer todas las palabras escritas, en el título o en la descripción.
      var palabras = normalizar(consulta).split(/\s+/);
      var hay = todas.filter(function (g) {
        var texto = normalizar(g.titulo + ' ' + (g.desc || ''));
        return palabras.every(function (p) { return texto.indexOf(p) !== -1; });
      });
      mostrar(hay, !hay.length ? 'No se encontraron trámites para «' + consulta + '». Prueba con otras palabras.'
        : hay.length + (hay.length === 1 ? ' trámite encontrado' : ' trámites encontrados') + ' para «' + consulta + '».');
    });
    $('bTodos').addEventListener('click', function () {
      campo.value = '';
      mostrar(todas, textoTodos);
    });
  }

  // PÁGINA que no es guía. withList añade el buscador y el índice de guías (solo en inicio).
  // p.html es HTML propio escrito en paginas.js, por eso no pasa por esc().
  function page(p, withList) {
    main.innerHTML = (p.sinTitulo ? '' : '<h2 id="foco" tabindex="-1">' + esc(p.titulo) + '</h2>') + p.html;
    if (withList) buscador();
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
    var ayuda = g && g.ayudas && g.ayudas[p.ayuda];
    if (ayuda) {
      ayudaGuia(g, id, ayuda);
      titulo = ayuda.titulo;
    } else if (g && p.fin) {
      fin(g, id);
      titulo = 'Guía finalizada';
    } else if (g) {
      inStep = p.n >= 1 && p.n <= g.pasos.length;
      if (inStep) step(g, id, p.n); else cover(g, id);
      desde = { id: id, n: inStep ? p.n : 0 };
      titulo = inStep ? 'Paso ' + p.n + ' · ' + g.titulo : g.titulo;
    } else {
      if (!pag) { id = 'inicio'; pag = window.PAGINAS.inicio; }
      page(pag, id === 'inicio');
      titulo = pag.titulo;
    }
    claveParaLector(main);
    // Marca en el menú inferior la sección actual (aria-current).
    Array.prototype.forEach.call(document.querySelectorAll('.site-footer a'), function (l) {
      var activo = l.getAttribute('data-id') === (g || (pag && pag.enInicio) ? 'inicio' : id);
      if (activo) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
    });
    // Solo si es una pantalla NUEVA: subir arriba, enfocar el título, anunciar y
    // renombrar la pestaña. Al cambiar de modo la clave no cambia y no se repite.
    var key = id + '/' + (p.fin ? 'fin' : ayuda ? 'ayuda-' + p.ayuda : p.n);
    if (key !== lastKey) {
      window.scrollTo(0, 0);
      // En la primera carga se espera a que la página termine (ver enfocarAlCargar).
      if (lastKey) $('foco').focus(); else enfocarAlCargar();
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

  // Primera carga: enfoca el título cuando la página ya ha terminado de cargar. Intento de
  // arreglo para Orca + Firefox: tras refrescar, Mayús+Tab salía a la barra del navegador.
  // Si la persona ya ha movido el foco, no se le quita.
  function enfocarAlCargar() {
    window.addEventListener('load', function () {
      setTimeout(function () {
        if (document.activeElement === document.body) $('foco').focus();
      }, 100);
    });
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
  // Aquí arranca todo: redibujar en cada cambio de ruta, y una primera vez al cargar.
  window.addEventListener('hashchange', render);
  render();
})();
