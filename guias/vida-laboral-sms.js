// Guía: Consultar la vida laboral, vía código por SMS.
// DATOS de una guía: aquí no hay lógica. app.js los dibuja (cover y step).
// window.GUIAS es un objeto compartido: cada archivo añade su guía con su id, que es
// también la ruta (#id). El formato de los campos está en NOTAS.md, «Modelo de datos».
// En «visual» y «ciegos», cada salto de línea (\n) separa bloques: «> » es un párrafo suelto y el
// resto, instrucciones numeradas (ver instrucciones() en app.js).
// En cada paso: visual = texto del modo con imágenes; ciegos = modo lector de pantalla.
// saltarA apunta al id de otro paso. No cambiar textos sin que se pida expresamente.
window.GUIAS = window.GUIAS || {};
window.GUIAS['vida-laboral-sms'] = {
  "titulo": "Consultar la vida laboral",
  "icono": "carta",
  "subtitulo": "Por medio de la vía SMS",
  "intro": "Te acompañamos para consultar y guardar tu informe. Tú haces el trámite en la web oficial de la Seguridad Social.",
  "oficial": "https://portal.seg-social.gob.es",
  "volver": {
    "href": "#vida-laboral",
    "texto": "Volver a la selección de método"
  },
  "requisitos": [
    { "icono": "dni", "texto": "DNI o NIE, con la letra." },
    { "icono": "dispositivo", "texto": "Un dispositivo con conexión a internet." },
    { "icono": "calendario", "texto": "Tu fecha de nacimiento." },
    { "icono": "movil", "texto": "El móvil registrado en la Seguridad Social." },
    { "icono": "carta", "texto": "Estar o haber estado de alta en la Seguridad Social." }
  ],
  "extra": [
    "Si tu móvil no está registrado en la Seguridad Social, puedes llamar a la Tesorería al 91 541 02 91.",
    "En la web oficial también puedes usar «Recibir informe en mi domicilio», en la página del informe, para que te lo envíen por correo postal."
  ],
  "avisos": [],
  "pasos": [
    // ---- Paso 1 ----
    {
      "id": "p1",
      // Muestra las líneas de «visual» y «ciegos» como lista en «Tener en cuenta para este paso».
      "tenerEnCuenta": true,
      "titulo": "Cómo funciona la vía SMS",
      "visual": "> Usarás la web oficial de la Seguridad Social.\n> La Seguridad Social te enviará un mensaje de texto con un código.\n> Lo pedirás más adelante.\n> Pulsa «Continuar».",
      "ciegos": "> Usarás la web oficial de la Seguridad Social.\n> Esta guía sigue la vía SMS.\n> Más adelante recibirás en el móvil un código de un solo uso.\n> Lo escribirás en la web de la Seguridad Social.\n> Activa «Continuar» en la guía.",
      "ayuda": "Para este recorrido no necesitas Cl@ve ni certificado digital.",
      "avisos": [
        "La guía nunca te pedirá tus datos ni el código."
      ],
      "sinImagen": true
    },
    // ---- Paso 2 ----
    {
      "id": "p2",
      "titulo": "Abre el portal de la Tesorería",
      "visual": "> Abre tu navegador.\nEn la barra de direcciones, círculo 1, escribe portal.seg-social.gob.es y pulsa Intro o la tecla para ir.\nComprueba que la dirección empieza por portal.seg-social.gob.es.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "Activa la barra de direcciones del navegador.\nEscribe portal punto seg guion social punto gob punto es, sin espacios.\nConfirma con la tecla Ir o Intro.\nComprueba que tu lector lee una dirección que empieza por portal punto seg guion social punto gob punto es. Si oyes otra, no escribas ningún dato.\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "Dirección de referencia sin enlace: portal.seg-social.gob.es. Puede aparecer una barra y más texto después de «es». Para alternar entre la guía y el navegador, usa el selector de aplicaciones o de pestañas.",
      "avisos": [
        "Si la dirección no empieza por portal.seg-social.gob.es, no escribas ningún dato."
      ],
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 3 ----
    {
      "id": "p3",
      "titulo": "Busca «Vida laboral e informes»",
      "visual": "Si aparece el aviso de cookies, puedes pulsar «Rechazar todas», círculo 1.\nPulsa «Vida laboral e informes», círculo 2.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "Si se presenta el aviso de cookies y prefieres rechazarlas, activa el botón «Rechazar todas».\nActiva el enlace «Vida laboral e informes». Para llegar antes, avanza por encabezados con tu lector. Comprueba que tu lector anuncia el encabezado «Vida laboral e informes».\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "Las cookies guardan información en el dispositivo. Si ya elegiste tus preferencias, es posible que no aparezca el aviso.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 4 ----
    {
      "id": "p4",
      "titulo": "Accede al servicio guiado",
      "visual": "En «Vida laboral e informes», pulsa «Acceder al servicio guiado», círculo 1. El servicio se abre en otra pestaña.\n> Cuando se abra, vuelve a la guía y pulsa «Continuar».\n> Al regresar al navegador, sigue en esa pestaña nueva.",
      "ciegos": "Activa el botón «Acceder al servicio guiado». El servicio se abre en una pestaña nueva del navegador.\nBusca el encabezado «Antes de iniciar el servicio guiado».\n> Vuelve a la guía y activa «Continuar».\n> Cuando regreses al navegador, sigue en esa pestaña nueva.",
      "ayuda": "También existe un acceso directo al informe. En este recorrido utilizamos el servicio guiado, que orienta mediante preguntas.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 5 ----
    {
      "id": "p5",
      "titulo": "Inicia el servicio guiado",
      "visual": "Pulsa «Iniciar servicio guiado», círculo 1.\n> Cuando aparezca la primera pregunta, vuelve a la guía y pulsa «Continuar».",
      "ciegos": "Activa «Iniciar servicio guiado».\nLocaliza la pregunta sobre si estás o has estado de alta en la Seguridad Social.\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "El servicio guiado sigue en la pestaña nueva que se abrió en el paso anterior. Puedes dejar abierta la otra pestaña.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 6 ----
    {
      "id": "p6",
      "titulo": "¿Estás o has estado de alta?",
      "visual": "Responde según tu situación. El círculo 1 muestra «Sí» como ejemplo.\nPulsa «Continuar» en la web, círculo 2.\n> Si has elegido «Sí», vuelve a la guía y pulsa «Continuar».\n> Si elegiste «No», consulta la ayuda de este paso.",
      "ciegos": "Selecciona «Sí» o «No» según tu situación. Comprueba que tu lector anuncia tu respuesta como marcada o seleccionada.\nActiva «Continuar» en la web.\n> Si respondiste «Sí», vuelve a la guía y activa «Continuar».\n> Si respondiste «No», escucha la ayuda de este paso.",
      "ayuda": "Si nunca has estado de alta, no podrás obtener este informe y la guía termina aquí en tu caso. Si tienes dudas sobre tu situación, puedes llamar al 91 541 02 91. Mientras no elijas una respuesta, el botón «Continuar» de la web no está disponible y tu lector puede anunciarlo así.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 7 ----
    {
      "id": "p7",
      "titulo": "Elige «Mi vida laboral»",
      "visual": "En «¿Qué información te gustaría obtener?», selecciona «Mi vida laboral», círculo 1.\nPulsa «Continuar» en la web, círculo 2.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "Busca la pregunta «¿Qué información te gustaría obtener?».\nSelecciona «Mi vida laboral». Comprueba que tu lector anuncia tu respuesta como marcada o seleccionada.\nActiva «Continuar» en la web.\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "Si te equivocas, pulsa «Volver» en la página oficial para revisar tu respuesta anterior. Si «Continuar» no está disponible, comprueba la selección.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 8 ----
    {
      "id": "p8",
      "titulo": "Indica qué necesitas",
      "visual": "Selecciona «Descargar mi informe de vida laboral», círculo 1.\nPulsa «Continuar» en la web, círculo 2.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "En «¿Qué necesitas?», selecciona «Descargar mi informe de vida laboral». Comprueba que tu lector anuncia tu respuesta como marcada o seleccionada.\nActiva «Continuar» en la web.\nBusca el título «Informe de tu vida laboral».\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "El informe recoge los periodos en los que has estado de alta.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 9 ----
    {
      "id": "p9",
      "titulo": "Consulta tu propia vida laboral",
      "visual": "En «Informe de tu vida laboral», pulsa «Consultar vida laboral», círculo 1.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "Localiza el encabezado «Informe de tu vida laboral».\nActiva «Consultar vida laboral».\n> Cuando se abra la selección de identificación, vuelve a la guía y activa «Continuar».",
      "ayuda": "«Consultar como apoderado» es para actuar en nombre de otra persona con autorización.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 10 ----
    {
      "id": "p10",
      "titulo": "Elige el método de identificación",
      "visual": "En «Elige tu método de identificación», selecciona la opción que incluye «Vía SMS», círculo 1.\nPulsa «Continuar» en la web, círculo 2.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "Busca el encabezado «Elige tu método de identificación». Si tu lector no lo anuncia, avanza con él hasta encontrarlo.\nComprueba que está marcada la opción que empieza por «Tengo Cl@ve Permanente» y termina en «Vía SMS». Si no lo está, selecciónala.\nActiva «Continuar» en la web.\n> Cuando tu lector anuncie el encabezado «Identifícate», vuelve a la guía y activa «Continuar».",
      "ayuda": "La opción reúne varios métodos. Podrás elegir «Vía SMS» aunque no tengas Cl@ve.",
      "avisos": [
        "No elijas «Ninguno de los anteriores»: ese camino pide hacerte un selfi y una foto del documento."
      ],
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 11 ----
    {
      "id": "p11",
      "titulo": "Espera a que se abra la identificación",
      "visual": "Si aparece «Generando solicitud de identidad del acceso», espera.\n> Cuando veas «Identifícate», pulsa «Continuar» una sola vez en la guía.",
      "ciegos": "Si se está preparando la identificación, espera.\n> Cuando localices el encabezado «Identifícate», activa «Continuar» una sola vez en la guía.",
      "ayuda": "Si ya has llegado a «Identifícate» sin esperar, en la guía puedes elegir «No me ha aparecido» en lugar de «Continuar».",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir.",
      "condicional": true,
      "saltarA": "p12"
    },
    // ---- Paso 12 ----
    {
      "id": "p12",
      "titulo": "Selecciona «Vía SMS»",
      "visual": "En «Identifícate», pulsa «Vía SMS», círculo 1.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "Busca el botón «Acceder a Vía SMS» y actívalo. Tu lector también puede leer la descripción «Datos de cotejo de afiliación».\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "El orden de los métodos puede variar. Busca la opción por su nombre.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 13 ----
    {
      "id": "p13",
      "titulo": "Espera a que se abra el formulario",
      "visual": "Si aparece «Redirigiendo para la autenticación», espera. Si la página no avanza y aparece «Redirigir manualmente», pulsa esa opción.\n> Cuando llegues a «Accede vía SMS», pulsa «Continuar» en la guía.",
      "ciegos": "Espera a que se abra «Accede vía SMS».\nSi la página no avanza, busca el botón que tu lector anuncia como «Botón Redirección» y actívalo. En pantalla se llama «Redirigir manualmente».\n> Cuando localices el formulario, vuelve a la guía y activa «Continuar».",
      "ayuda": "Si el formulario ya está abierto, puedes elegir «No me ha aparecido» en la guía. Durante la espera no tienes que escribir datos.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir.",
      "condicional": true,
      "saltarA": "p14"
    },
    // ---- Paso 14 ----
    {
      "id": "p14",
      "titulo": "Escribe tu documento",
      "visual": "Escribe tu DNI o NIE, círculo 1.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "En la web oficial, activa el campo «DNI o NIE» y escribe tu documento con la letra.\n> Vuelve a la guía y activa «Continuar».",
      "avisos": [
        "Antes de escribir datos, comprueba que estás en «Accede vía SMS». La guía nunca te pedirá tus datos."
      ],
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 15 ----
    {
      "id": "p15",
      "titulo": "Escribe tu fecha de nacimiento",
      "visual": "Introduce el día, el mes y el año de nacimiento, círculo 2.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "Escribe el día en el campo «Día de la fecha de nacimiento».\nEscribe el mes en el campo «Mes de la fecha de nacimiento».\nEscribe el año en el campo «Año de la fecha de nacimiento».\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "Después del año hay un campo llamado «Date» y un botón del calendario. No hace falta usarlos: sáltalos.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 16 ----
    {
      "id": "p16",
      "titulo": "Escribe tu móvil",
      "visual": "Comprueba el prefijo y escribe tu móvil, círculo 3.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "> El campo «Prefijo» ya trae +34, el prefijo de España.\n> Si tu móvil es español, no lo cambies.\nEscribe tu móvil en el campo «Número de teléfono».\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "Escribe el móvil que tienes registrado en la Seguridad Social. Si no está registrado, puedes llamar a la Tesorería al 91 541 02 91.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 17 ----
    {
      "id": "p17",
      "titulo": "Pide el código por SMS",
      "visual": "Para solicitar el código, pulsa «Entrar», círculo 4.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "Para pedir el código, activa el botón que tu lector anuncia como «Acción enviar formulario». En pantalla se llama «Entrar».\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "Si aparece un error, escucha o lee el mensaje completo. Revisa el documento, la fecha y el móvil, y vuelve a enviar el formulario. Si tienes dudas, puedes llamar a la Tesorería al 91 541 02 91.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 18 ----
    {
      "id": "p18",
      "titulo": "Confirma el código recibido",
      "visual": "Si recibes el mensaje, vuelve a la web y escribe el código, círculo 1.\nPulsa «Entrar», círculo 2.\nSi no llega el mensaje, pulsa «No recibo el SMS», círculo 3, si está disponible.\n> Avanza en la guía cuando la web acepte el código.",
      "ciegos": "Si recibes el SMS, escucha el código en privado.\nVuelve al navegador sin cerrar el trámite.\nActiva el campo del código, escribe las cifras y activa «Entrar».\nSi no llega el mensaje, busca «No recibo el SMS» y activa esa opción si está disponible.\n> Cuando la web acepte el código, activa «Continuar» en la guía.",
      "ayuda": "Elige la indicación que corresponde a tu caso. Si no llega, revisa la cobertura y el número registrado. Si aparece un error al escribir el código, escucha o lee el mensaje completo antes de repetir. Puedes llamar al 91 541 02 91.",
      "avisos": [
        "No compartas el código."
      ],
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 19 ----
    {
      "id": "p19",
      "titulo": "Espera a que se abra tu vida laboral",
      "visual": "Si aparece «Redirigiendo al Prestador de Servicios», espera.\n> Cuando se abra «Tu vida laboral», pulsa «Continuar» en la guía.",
      "ciegos": "Espera mientras el navegador vuelve al servicio.\n> Cuando localices «Tu vida laboral», vuelve a la guía y activa «Continuar».",
      "ayuda": "Si ya estás en «Tu vida laboral», puedes elegir «No me ha aparecido». Si aparece un error, consulta el mensaje antes de repetir el acceso.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir.",
      "condicional": true,
      "saltarA": "p20"
    },
    // ---- Paso 20 ----
    {
      "id": "p20",
      "titulo": "Descarga tu informe",
      "visual": "En «Tu vida laboral», pulsa «Descargar vida laboral», círculo 1. El informe puede abrirse en otra pestaña o guardarse en tu dispositivo.\n> Vuelve a la guía y pulsa «Continuar».",
      "ciegos": "Avanza con tu lector hasta el final de la página y activa el botón «Descargar vida laboral». El navegador puede abrir el informe o guardarlo. Si te pregunta dónde guardarlo, elige una carpeta que puedas localizar.\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "«Rectificar error» sirve para pedir una revisión de datos. Para obtener el PDF utiliza la descarga.",
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 21 ----
    {
      "id": "p21",
      "titulo": "Abre y comprueba el informe",
      "visual": "> Abre el PDF.\nComprueba el título «INFORME DE VIDA LABORAL», tu nombre y los días de alta, círculo 1.\nEn «Situaciones», círculo 2, revisa tus periodos. Si solo se abrió una vista previa, guarda una copia.\n> En la guía pulsa «Continuar».",
      "ciegos": "Abre el informe.\nBusca «INFORME DE VIDA LABORAL» y comprueba tu nombre y los días de alta.\nEn «Situaciones», revisa los periodos de trabajo.\nSi quieres conservarlo, guarda el archivo.\n> Vuelve a la guía y activa «Continuar».",
      "ayuda": "Si no lo localizas, consulta Descargas. Si el lector no accede al PDF, puedes revisar los datos en la web. Eso no confirma que hayas guardado una copia.",
      "avisos": [
        "Protege el archivo porque contiene información personal."
      ],
      "alt": "Ejemplo orientativo de la pantalla de este paso. Imagen pendiente de añadir."
    },
    // ---- Paso 22 ----
    {
      "id": "p22",
      "titulo": "¿Has conseguido tu informe?",
      "visual": "Si abriste y comprobaste el informe, pulsa «Terminar».\nSi todavía necesitas ayuda, pulsa «Volver».",
      "ciegos": "Si has conseguido tu informe, activa «Terminar esta guía».\nSi todavía necesitas ayuda, activa «Volver al paso anterior».",
      "ayuda": "Si encuentras algún dato incorrecto, puedes pedir a la Seguridad Social que lo revise. Esta demostración no incluye ese recorrido. Si solo practicaste, la guía no ha solicitado tu informe.",
      "sinImagen": true
    }
  ]
};
