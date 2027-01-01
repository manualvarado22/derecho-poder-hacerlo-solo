// Páginas que no son guías. La clave es la dirección: "acerca" → index.html#acerca
// "html" es HTML escrito por ti: puedes usar <p>, <h3>, <ul>, <a>, etc.
// Para una página nueva: añade aquí su entrada y un enlace en el <nav> de index.html.
// Se cargan antes que app.js, que las dibuja con page(). Campos: titulo (lo pone app.js
// como <h2>), html (contenido) y enInicio (marca «Inicio» en el menú).
window.PAGINAS = {
  inicio: {
    titulo: 'Te acompañamos paso a paso',
    // sinTitulo: el <h2 id="foco"> va escrito dentro de html, para ponerlo junto a la ilustración.
    sinTitulo: true,
    // alt="": la ilustración es decorativa y el lector de pantalla la omite.
    html: '<div class="hero"><div><h2 id="foco" tabindex="-1">Te acompañamos paso a paso</h2>' +
      '<div class="note"><p><strong>Tú haces el trámite en la página oficial. Nosotros te acompañamos.</strong></p></div>' +
      '<p>Lee, escucha y repite cada paso a tu ritmo.</p></div>' +
      '<img src="img/portada-acompanamos.webp" alt="" width="625" height="431"></div>' +
      '<h3>Guías para hacer trámites por tu cuenta</h3>' +
      // El aviso va antes de la búsqueda, para leerlo antes de usarla.
      '<div class="warn"><p><strong>Aviso.</strong> Las páginas oficiales pueden cambiar. Si no encuentras el trámite que buscas, utiliza el botón «Mostrar todos los trámites».</p></div>' +
      // .buscador es el recuadro visual: contiene el formulario y los resultados. Los resultados van
      // fuera del <form> para que la región «búsqueda» del lector solo incluya los controles.
      // app.js (buscador) conecta los eventos. novalidate: los mensajes son nuestros.
      '<div class="buscador"><form role="search" novalidate>' +
      // Instrucciones visibles; se leen con las flechas antes de llegar al campo.
      '<p id="buscar-ayuda">Escribe el nombre del trámite que buscas en la barra de búsqueda. Cuando lo hayas escrito, presiona el botón «Buscar».</p>' +
      '<label for="buscar">Buscar un trámite</label>' +
      // placeholder: texto de ejemplo visible. Se repite en #buscar-frase como descripción del campo
      // porque no todos los lectores leen el placeholder. «hidden» evita que se lea como una línea
      // más al recorrer con flechas; aria-describedby lo sigue leyendo al entrar en el campo.
      '<input type="search" id="buscar" placeholder="Escribe parte o el nombre completo del trámite deseado" aria-describedby="buscar-frase" autocomplete="off" enterkeyhint="search">' +
      '<span id="buscar-frase" hidden>Escribe parte o el nombre completo del trámite deseado</span>' +
      // Lupa decorativa, oculta al lector. Va escrita aquí porque ICONOS (app.js) aún no existe.
      '<button type="submit" class="btn primary"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>Buscar</button>' +
      '<p id="limpiar-ayuda">Para limpiar la búsqueda, presiona el botón «Mostrar todos los trámites».</p>' +
      '<button type="button" class="btn" id="bTodos" aria-describedby="limpiar-ayuda">Mostrar todos los trámites</button>' +
      '</form>' +
      // app.js escribe aquí el recuento y añade debajo la lista de trámites.
      '<p id="resultado"></p></div>'
  },
  acerca: {
    titulo: 'Acerca de',
    html: '<p>Escribe aquí quiénes sois y para qué sirve esta web.</p><h3>Nuestro objetivo</h3><p>Texto de ejemplo.</p>'
  },
  contacto: {
    titulo: 'Contacto',
    html: '<p>Escribe aquí cómo se puede contactar.</p><ul><li>Correo: <a href="mailto:ejemplo@ejemplo.org">ejemplo@ejemplo.org</a></li></ul>'
  },
  opciones: {
    titulo: 'Accesibilidad',
    // Los radios los genera opciones.js. data-back: «Volver» regresa a la pantalla anterior.
    html: '<p class="sub">Los cambios se aplican al momento. Si cierras esta pestaña, tendrás que elegirlos de nuevo.</p>' + window.OPCIONES.html() +
      '<a class="btn primary" href="#inicio" data-back>Volver</a>'
  }
};

// Alternativas de Cl@ve (demo). El HTML va en una sola línea entre comillas; las comillas
// interiores llevan \. data-back hace que «Volver» regrese al paso de origen.
window.PAGINAS['clave-alternativas'] = {"titulo": "Otras formas de registrarte en Cl@ve", "html": "<section class=\"warn\"><h3 style=\"margin-top:0\">Página de demostración</h3><p>Esta página es una demo y su contenido está incompleto. Los textos son provisionales y no son instrucciones oficiales.</p></section><p>Estas formas de registrarte en Cl@ve no necesitan cámara:</p><ul class=\"needs\"><li><strong>Carta de invitación (CSV)</strong><br>Contenido de ejemplo: aquí se explicará cómo pedirla y cómo usar el código que recibes.</li><li><strong>Certificado electrónico o DNI electrónico (DNIe)</strong><br>Contenido de ejemplo: aquí se explicará qué necesitas y cómo usarlo.</li><li><strong>En una oficina (presencial)</strong><br>Contenido de ejemplo: aquí se explicará cómo pedir cita y qué llevar.</li></ul><p class=\"url\">Página oficial: sede.agenciatributaria.gob.es</p><a class=\"btn primary\" href=\"#clave-registro\" data-back>Volver</a>"};

// Selección de método. La casilla es informativa: no bloquea ni se guarda.
window.PAGINAS['vida-laboral'] = {"titulo": "¿Cómo quieres identificarte?", "enInicio": true, "html": "<a class=\"back\" href=\"#inicio\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 6l-6 6 6 6M6 12h15\"/></svg><span>Volver al inicio</span></a><p class=\"sub\">Consultar la vida laboral</p><div class=\"warn\"><p><strong>Aviso:</strong> Para obtener el informe debes estar o haber estado de alta en la Seguridad Social. Si nunca lo has estado, no podrás completar el trámite.</p></div><label class=\"opt\"><input type=\"checkbox\"><span>Confirmo que he leído y entiendo que debo estar o haber estado de alta para finalizar todos los pasos de la guía</span></label><h3>Elige un método</h3><ul class=\"guides\"><li><a href=\"#vida-laboral-sms\"><strong>Vía código por SMS</strong></a></li><li><span class=\"pendiente\">Método pendiente 1</span></li><li><span class=\"pendiente\">Método pendiente 2</span></li><li><span class=\"pendiente\">Método pendiente 3</span></li></ul>"};
