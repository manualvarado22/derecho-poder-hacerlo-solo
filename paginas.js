// Páginas que no son guías. La clave es la dirección: "acerca" → index.html#acerca
// "html" es HTML escrito por ti: puedes usar <p>, <h3>, <ul>, <a>, etc.
// Para una página nueva: añade aquí su entrada y un enlace en el <nav> de index.html.
// Se cargan antes que app.js, que las dibuja con page(). Campos: titulo (lo pone app.js
// como <h2>), html (contenido) y enInicio (marca «Inicio» en el menú).
window.PAGINAS = {
  inicio: {
    titulo: 'Guías para hacer trámites por tu cuenta',
    html: '<p class="sub">Elige un trámite. La guía te acompaña paso a paso y tú realizas el trámite.</p>'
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
