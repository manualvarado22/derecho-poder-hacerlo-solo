// DATOS de una guía: aquí no hay lógica. app.js los dibuja (cover y step).
// window.GUIAS es un objeto compartido: cada archivo añade su guía con su id, que es
// también la ruta (#id). El formato de los campos está en NOTAS.md, «Modelo de datos».
// En «visual» y «ciegos», cada salto de línea (\n) separa bloques: «> » es un párrafo suelto y el
// resto, instrucciones numeradas (ver instrucciones() en app.js).
// En cada paso: visual = texto del modo con imágenes; ciegos = modo lector de pantalla.
// saltarA apunta al id de otro paso. No cambiar textos sin que se pida expresamente.
window.GUIAS = window.GUIAS || {};
window.GUIAS["clave-registro"] = {
 "titulo": "Registrarse en Cl@ve",
 "icono": "dni",
 "subtitulo": "Agencia Tributaria · Registro básico por videoidentificación",
 "intro": "Te acompañamos para que te registres en Cl@ve. Antes de empezar, comprueba que tienes lo necesario.",
 "oficial": "https://sede.agenciatributaria.gob.es",
 "alternativas": "#clave-alternativas",
 "requisitos": [
  { "icono": "dni", "texto": "Tu DNI español original, en vigor y sin funda." },
  { "icono": "movil", "texto": "Un móvil con cámara, micrófono y buena conexión a internet." },
  { "icono": "correo", "texto": "Tu número de móvil personal y un correo electrónico que consultes." },
  { "icono": "luz", "texto": "Un lugar tranquilo, con buena luz y el rostro descubierto." }
 ],
 "avisos": [
  {
   "icono": "info",
   "titulo": "Quién puede usar esta vía",
   "texto": [
    "Personas con DNI español en vigor que aún no estén registradas en Cl@ve."
   ]
  },
  {
   "icono": "camara",
   "titulo": "La cámara y tu DNI",
   "texto": [
    "Tendrás que mostrar las dos caras de tu DNI y tu rostro a la cámara.",
    "Si lo necesitas, una persona de confianza puede ayudarte a orientar la cámara."
   ]
  },
  {
   "icono": "aviso",
   "titulo": "Un paso puede ser difícil sin ver la pantalla",
   "texto": [
    "Durante la grabación puede aparecer una comprobación de seguridad (CAPTCHA, con números en pantalla) y avisos escritos de encuadre.",
    "Aún no se ha confirmado que haya una alternativa sonora para el CAPTCHA ni que el lector de pantalla anuncie esos avisos. Si no puedes seguirlos, pide ayuda o elige otra forma de registrarte."
   ]
  },
  {
   "icono": "reloj",
   "titulo": "Antes de empezar: hay un paso con tiempo limitado",
   "texto": [
    "Esta guía no tiene límite de tiempo, pero el código SMS caduca en poco tiempo.",
    "Ten el móvil cargado y a mano. Si el código caduca, pide otro."
   ]
  }
 ],
 "nota": "Contenido provisional basado en las páginas oficiales. Las imágenes son marcadores de posición y las pantallas pueden ser distintas.",
 "pasos": [
  // ---- Paso 1 ----
  {
   "id": "p1",
   "titulo": "Busca la guía en Google",
   "visual": "> Bienvenido a esta guía.\n> Para realizar este trámite tendrás que utilizar la cámara del móvil y mostrar tu documento de identidad y tu rostro.\n> Si prefieres registrarte sin cámara, pulsa el enlace «Otras formas de registrarte en Cl@ve» de esta guía.\nSi deseas continuar por videoidentificación, abre el navegador de internet, escribe «registrarse en cl@ve» en el campo de búsqueda de Google, señalado con el círculo 1, y pulsa el botón «Buscar» (o la lupa de tu teclado), indicado con el círculo 2.",
   "ciegos": "> Para realizar este trámite tendrás que utilizar la cámara del móvil y mostrar ambas caras de tu documento de identidad y tu rostro.\n> Comprobar que ambos están correctamente encuadrados puede resultar difícil si no dispones de referencias sonoras.\n> Si lo deseas, puedes contar con el apoyo de una persona de tu confianza para orientar la cámara, o bien elegir otra forma de registrarte en Cl@ve activando el enlace «Otras formas de registrarte en Cl@ve» de esta guía.\nSi prefieres continuar por esta vía, abre tu navegador, activa el campo de edición de búsqueda de Google, escribe «registrarse en cl@ve» y activa la tecla o el botón «Buscar».",
   "ayuda": "Cl@ve es un sistema oficial gratuito para identificarte por internet. La videoidentificación confirma tu identidad mediante un vídeo. Esta guía es gratuita, no te pide datos personales y no recoge ni guarda ninguno. La carta de invitación (CSV), el certificado electrónico o DNIe y la oficina presencial no requieren cámara.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": true
  },
  // ---- Paso 2 ----
  {
   "id": "p2",
   "titulo": "Abre la ayuda de la Agencia Tributaria",
   "visual": "> Localiza en los resultados de Google el enlace titulado «Cómo registrarse en Cl@ve» que pertenece a la dirección oficial «sede.agenciatributaria.gob.es».\nPulsa sobre ese enlace, señalado con el círculo 1, para acceder a la página oficial donde encontrarás el enlace seguro de descarga de la aplicación.",
   "ciegos": "Recorre los enlaces de resultados de búsqueda hasta localizar el encabezado o enlace titulado «Cómo registrarse en Cl@ve», verificando que pertenece al dominio oficial «sede.agenciatributaria.gob.es».\nActiva ese enlace para abrir la guía oficial de la Agencia Tributaria, desde donde podrás descargar la aplicación oficial con seguridad.",
   "ayuda": "",
   "avisos": [
    "Comprueba el dominio oficial antes de descargar la aplicación."
   ],
   "variacion": "El orden y los títulos de los resultados pueden variar.",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false
  },
  // ---- Paso 3 ----
  {
   "id": "p3",
   "titulo": "Prepara todo lo necesario",
   "visual": "Antes de empezar, prepara lo necesario para registrarte en Cl@ve: tu DNI español original, en vigor y en buen estado (sin funda, sin plastificar y sin fotocopias); un móvil con cámara, micrófono y buena conexión a internet; tu número de móvil personal, y una dirección de correo electrónico que consultes.\n> Busca un lugar tranquilo, bien iluminado y con un fondo liso.\n> Deja tu cara descubierta, sin gafas de sol, gorro ni mascarilla.\n> La grabación debe hacerse de una vez, sin interrupciones, y tienes que aparecer tú, la persona titular del DNI.",
   "ciegos": "Antes de empezar, prepara lo necesario para registrarte en Cl@ve: tu DNI español original, en vigor y en buen estado (sin funda, sin plastificar y sin fotocopias); un móvil con cámara, micrófono y buena conexión a internet; tu número de móvil personal, y una dirección de correo electrónico que consultes.\n> Busca un lugar tranquilo, bien iluminado y con un fondo liso.\n> Deja tu cara descubierta, sin gafas de sol, gorro ni mascarilla. La grabación debe hacerse de una vez, sin interrupciones, y tienes que aparecer tú, la persona titular del DNI.\n> Tendrás que mostrar tu DNI y tu cara a la cámara.\n> Si lo necesitas, una persona de tu confianza puede ayudarte a orientar la cámara.\n> También puedes activar el enlace «Otras formas de registrarte en Cl@ve» de esta guía para elegir una forma sin cámara.",
   "ayuda": "Esta vía está destinada a personas españolas con DNI en vigor que aún no estén registradas. La persona titular debe aparecer en la grabación. La aplicación se instala en el paso 4.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": true
  },
  // ---- Paso 4 ----
  {
   "id": "p4",
   "titulo": "Abre la aplicación Cl@ve",
   "visual": "> Si ya tienes la aplicación Cl@ve en tu móvil, ábrela.\nSi aún no la tienes, busca en la página de la Agencia Tributaria el apartado «Descarga de la APP Cl@ve» y pulsa el enlace «APP Cl@ve», señalado con el círculo 1. Desde ahí llegarás a la tienda de aplicaciones de tu móvil (Google Play en Android o App Store en iPhone). Pulsa «Instalar» u «Obtener» y, al terminar, pulsa «Abrir».",
   "ciegos": "> Si ya tienes instalada la aplicación Cl@ve, ábrela en tu teléfono.\nSi necesitas instalarla, localiza el encabezado «Descarga de la APP Cl@ve» y activa el enlace «APP Cl@ve». Desde ahí llegarás a la tienda de aplicaciones de tu móvil. Activa «Instalar» u «Obtener» y, cuando termine la descarga, activa «Abrir».",
   "ayuda": "",
   "avisos": [
    "Introduce tus datos únicamente en la aplicación oficial Cl@ve."
   ],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false
  },
  // ---- Paso 5 ----
  {
   "id": "p5",
   "titulo": "Si aparece la presentación, sáltala",
   "visual": "> La primera vez que abras la aplicación puede salir una presentación titulada «¡Novedad! Videoidentificación».\nPulsa «SALTAR INTRODUCCIÓN», círculo 1, o «SIGUIENTE», círculo 2, si quieres leerla.",
   "ciegos": "Si aparece la presentación «¡Novedad! Videoidentificación», localiza y activa «SALTAR INTRODUCCIÓN» para continuar, o «SIGUIENTE» si quieres consultarla. Si no aparece, sigue con el paso siguiente.",
   "ayuda": "",
   "avisos": [],
   "variacion": "Esta presentación puede variar según la versión y si ya has abierto la aplicación anteriormente.",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false,
   "condicional": true
  },
  // ---- Paso 6 ----
  {
   "id": "p6",
   "titulo": "Indica tu DNI y la fecha que te piden",
   "visual": "Escribe los 8 números y la letra de tu DNI seguidos, sin espacios ni guiones, en el campo «DNI/NIE», señalado con el círculo 1.\nDespués, escribe en el campo «Fecha del DNI o Nº de soporte», señalado con el círculo 2, la fecha de validez de tu DNI, por ejemplo, 23-10-2030. Si tu DNI es permanente y pone 01-01-9999, escribe la fecha de expedición.\nPor último, pulsa «CONTINUAR», círculo 3.",
   "ciegos": "Localiza y activa el campo de edición «DNI/NIE» y escribe los 8 números y la letra seguidos, sin espacios ni guiones.\nDespués, activa el campo de la fecha, que puede anunciarse como «Fecha del DNI o Nº de soporte», e introduce la fecha de validez de tu DNI: día, mes y año, por ejemplo 23-10-2030. Si tu DNI es permanente y su validez es 01-01-9999, escribe la fecha de expedición.\nPor último, activa el botón «CONTINUAR».",
   "ayuda": "La fecha de validez es la fecha de caducidad; la de expedición es el día en que se emitió el DNI. La aplicación tiene un enlace que explica cómo encontrarla.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false
  },
  // ---- Paso 7 ----
  {
   "id": "p7",
   "titulo": "Elige cómo registrarte",
   "visual": "> La aplicación mostrará «No estás registrado en Cl@ve.» y cuatro formas de registrarte.\nPulsa el botón «MEDIANTE VIDEOIDENTIFICACIÓN», señalado con el círculo 1.\nSi prefieres un método sin cámara, puedes elegir cualquiera de las otras opciones oficiales en pantalla o consultar los detalles en el enlace «Otras formas de registrarte en Cl@ve» de esta guía.",
   "ciegos": "> La aplicación mostrará «No estás registrado en Cl@ve.» y cuatro opciones.\n> La videoidentificación usa la cámara.\n> Si prefieres evitarla, puedes activar «CON CERTIFICADO ELECTRÓNICO», «CON DNI ELECTRÓNICO» o «PRESENCIALMENTE», o consultar el enlace «Otras formas de registrarte en Cl@ve» de esta guía.\nPara seguir con la videoidentificación, activa «MEDIANTE VIDEOIDENTIFICACIÓN».",
   "ayuda": "Si ya estás registrado, la aplicación puede llevarte a la activación de Cl@ve Móvil sin repetir la videoidentificación. Las otras vías de registro no necesitan cámara.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": true
  },
  // ---- Paso 8 ----
  {
   "id": "p8",
   "titulo": "Indica tu número de móvil",
   "visual": "Comprueba que en «Prefijo telefónico», círculo 1, aparece «+34 España». Si tu móvil es de otro país, elige tu país.\nEscribe tu número de móvil personal en «Número de teléfono móvil», círculo 2.\nComprueba que «Confirma prefijo telefónico», círculo 3, tiene el mismo prefijo y repite tu número en «Confirma tu número de teléfono móvil», círculo 4.\nPulsa «CONTINUAR», círculo 5.",
   "ciegos": "Localiza el desplegable «Prefijo telefónico» y comprueba que indica «+34 - España».\nSi tu móvil es de otro país, actívalo y elige tu país. Activa «Número de teléfono móvil» y escribe tu número personal.\nComprueba que «Confirma prefijo telefónico» tiene el mismo prefijo.\nActiva «Confirma tu número de teléfono móvil» y vuelve a escribirlo. Por último, activa «CONTINUAR».\n> Recibirás un SMS con un código.",
   "ayuda": "Puedes usar un móvil español o extranjero.",
   "avisos": [
    "Usa tu número personal: si ya está asociado a otra persona en Cl@ve, esa persona quedará sin teléfono asociado y tendrá que actualizarlo."
   ],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false
  },
  // ---- Paso 9 ----
  {
   "id": "p9",
   "titulo": "Confirma tu número con el SMS",
   "visual": "> Espera unos segundos hasta recibir un mensaje de texto (SMS) en tu móvil con un código numérico.\nPuedes ver el número en la notificación superior de la pantalla o abriendo tu aplicación de «Mensajes». Regresa a Cl@ve (usando el botón de aplicaciones recientes de tu móvil), escribe el código en «Código de verificación», señalado con el círculo 1 y pulsa el botón «CONTINUAR», indicado con el círculo 2.\n> El código tiene un tiempo límite que se muestra con una cuenta atrás.",
   "ciegos": "> El código tiene un tiempo límite.\nEspera unos segundos a recibir la notificación del mensaje de texto SMS con el código numérico.\n> Puedes escuchar el código abriendo el panel de notificaciones o entrando en tu aplicación de «Mensajes» sin cerrar Cl@ve.\n> Después, regresa a la aplicación Cl@ve desde el selector de aplicaciones recientes, activa el campo de edición «Código de verificación» (o utiliza la sugerencia automática de tu teclado si te la ofrece), escribe las cifras y activa el botón «CONTINUAR».",
   "ayuda": "Un SMS es un mensaje de texto que puede recibirse sin internet. El código temporal confirma tu número. Si no llega el SMS, activa «¿No recibes el SMS con el código de verificación?».",
   "avisos": [
    "No lo compartas ni lo introduzcas en esta guía."
   ],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false
  },
  // ---- Paso 10 ----
  {
   "id": "p10",
   "titulo": "Escribe tu correo electrónico",
   "visual": "Escribe tu dirección de correo electrónico en el campo señalado con el círculo 1.\nDespués, vuelve a escribir exactamente la misma dirección en el campo «Repite tu correo electrónico», indicado con el círculo 2 (asegúrate de que no quede ningún espacio en blanco al final).\nPor último, pulsa el botón «CONTINUAR», señalado con el círculo 3.",
   "ciegos": "Localiza y activa el campo de edición «Correo electrónico» y escribe tu dirección completa, comprobando que no se añada un espacio en blanco al final.\nA continuación, desplázate al campo de edición «Repite tu correo electrónico», actívalo y vuelve a escribir la misma dirección.\nRevisa con el lector que ambos campos coincidan y activa el botón «CONTINUAR» para pasar a la revisión de tus datos.",
   "ayuda": "Utiliza una cuenta que consultes habitualmente. Si las direcciones no coinciden, comprueba los caracteres y los espacios finales.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false
  },
  // ---- Paso 11 ----
  {
   "id": "p11",
   "titulo": "Revisa tus datos y las condiciones",
   "visual": "> Comprueba tu teléfono y correo.\n> Si hay un error, usa la flecha de retroceso para corregirlo.\nLee las condiciones de uso y privacidad, círculo 1.\nSi estás de acuerdo, activa «He leído y acepto las condiciones», círculo 2.\nPulsa «INICIAR VIDEOIDENTIFICACIÓN», círculo 3.",
   "ciegos": "Revisa con tu lector el teléfono y el correo.\nSi hay un error, activa el control para volver.\nLee las condiciones de uso y privacidad: es un texto largo dentro de la misma pantalla.\nLocaliza el interruptor «He leído y acepto las condiciones».\nSi estás de acuerdo, actívalo y comprueba su estado con el lector.\nActiva «INICIAR VIDEOIDENTIFICACIÓN».\nSi prefieres evitar la cámara, consulta la opción de esta guía.",
   "ayuda": "Si algún dato está mal, usa el control para volver y corrígelo antes de empezar la grabación.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": true
  },
  // ---- Paso 12 ----
  {
   "id": "p12",
   "titulo": "Ten preparado el DNI",
   "visual": "> Aparece un aviso: «Vas a comenzar el proceso de videoidentificación, para ello necesitas tener disponible tu Documento Nacional de Identidad (DNI).».\n> Ten tu DNI original fuera de su funda.\nCuando estés preparado, pulsa «CONTINUAR», círculo 1.",
   "ciegos": "> A continuación comenzará la grabación con la cámara para mostrar ambas caras de tu DNI y tu rostro.\n> Si lo deseas, puedes contar con el apoyo de una persona de tu confianza para orientar la cámara o activar el enlace «Otras formas de registrarte en Cl@ve» de esta guía.\nSi estás preparado con tu DNI original sin funda en la mano, localiza y activa el botón «CONTINUAR».",
   "ayuda": "Evita reflejos y deja el rostro descubierto. Escucha las instrucciones antes de comenzar la captura.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": true
  },
  // ---- Paso 13 ----
  {
   "id": "p13",
   "titulo": "Pulsa «Comenzar»",
   "visual": "> Si aparece «¿Qué necesitas?», encontrarás los recordatorios «Documento original», «Luz adecuada» y «Conexión estable».\nCuando lo tengas todo, pulsa «Comenzar», círculo 1.",
   "ciegos": "> Si aparece «¿Qué necesitas?», comprueba que tienes el documento original, luz adecuada y conexión estable.\nCuando estés preparado, activa «Comenzar».",
   "ayuda": "Después pueden solicitarse permisos de cámara y micrófono.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false
  },
  // ---- Paso 14 ----
  {
   "id": "p14",
   "titulo": "Pulsa «Pedir permisos»",
   "visual": "Si aparece «Permisos de cámara y micrófono», pulsa «Pedir permisos», círculo 1.\nDespués el móvil te pedirá las autorizaciones.",
   "ciegos": "Si la aplicación muestra «Permisos de cámara y micrófono», localiza y activa «Pedir permisos».\nDespués el móvil puede solicitar las autorizaciones.",
   "ayuda": "Si no aparece, sigue las indicaciones de Cl@ve.",
   "avisos": [],
   "variacion": "Esta pantalla puede variar según la versión y los permisos ya concedidos.",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false,
   "condicional": true,
   "saltarA": "p17"
  },
  // ---- Paso 15 ----
  {
   "id": "p15",
   "titulo": "Permite el uso del micrófono",
   "visual": "Si tu móvil te pide permiso para usar el micrófono, pulsa «Mientras se usa la aplicación» (Android) o «Permitir» (iPhone), círculo 1, si estás de acuerdo.",
   "ciegos": "Si el móvil solicita acceso al micrófono y deseas continuar, activa «Mientras se usa la aplicación» en Android o «Permitir» en iPhone.\n> El rótulo puede variar según la versión.",
   "ayuda": "Los permisos son autorizaciones para que una aplicación use funciones del teléfono.",
   "avisos": [],
   "variacion": "El texto y el orden pueden variar; también puede aparecer primero la solicitud de cámara.",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false,
   "condicional": true
  },
  // ---- Paso 16 ----
  {
   "id": "p16",
   "titulo": "Permite el uso de la cámara",
   "visual": "Si tu móvil te pide permiso para usar la cámara, pulsa «Mientras se usa la aplicación» (Android) o «Permitir» (iPhone), círculo 1, si estás de acuerdo.",
   "ciegos": "Si el móvil solicita acceso a la cámara y deseas continuar, activa «Mientras se usa la aplicación» en Android o «Permitir» en iPhone.\n> El rótulo puede variar según la versión.",
   "ayuda": "La grabación requiere imagen y sonido. Si ya concediste los permisos, es posible que no aparezcan estos avisos.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": true,
   "condicional": true
  },
  // ---- Paso 17 ----
  {
   "id": "p17",
   "titulo": "Si aparece una comprobación de seguridad",
   "visual": "> En algún momento de la grabación puede aparecer el texto «Escribe el número que aparece en pantalla».\nSi aparece, pulsa el enlace «De acuerdo», círculo 1.\n> Si no aparece, continúa con el paso 19 o sigue la indicación de Cl@ve.",
   "ciegos": "Si aparece la comprobación de seguridad «Escribe el número que aparece en pantalla», localiza y activa el enlace «De acuerdo».\n> Si no aparece, continúa con el paso 19 o sigue la indicación de Cl@ve.",
   "ayuda": "Esta comprobación de seguridad no sale siempre y puede aparecer en cualquier momento de la grabación.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false,
   "condicional": true,
   "saltarA": "p19"
  },
  // ---- Paso 18 ----
  {
   "id": "p18",
   "titulo": "Introduce los caracteres solicitados",
   "visual": "Copia los números que aparecen en la aplicación, uno en cada casilla del grupo señalado con el círculo 1.\nDespués, pulsa «Continuar», círculo 2.",
   "ciegos": "> Si se solicita el código de seguridad, comprueba si puedes acceder a los números con el lector o si existe una alternativa sonora.\nSi no puedes obtenerlos, pide apoyo o elige otra vía de registro.\nIntroduce los números en las casillas y activa «Continuar».",
   "ayuda": "Esta comprobación, llamada CAPTCHA, sirve para verificar que quien hace el trámite es una persona. Los números del dibujo son un ejemplo. No se ha confirmado una alternativa sonora.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false,
   "condicional": true
  },
  // ---- Paso 19 ----
  {
   "id": "p19",
   "titulo": "Muestra la parte delantera del DNI",
   "visual": "Pulsa «De acuerdo», círculo 1, cuando se te pida mostrar la cara del DNI con tu foto.\nSujeta el documento por los bordes y colócalo dentro del marco hasta que la aplicación lo capture.",
   "ciegos": "> Escucha esta indicación antes de mover el DNI.\nActiva el enlace «De acuerdo».\nPresenta a la cámara la cara del documento que lleva tu foto, sujetándolo por los bordes.\nSi no puedes comprobar el encuadre o percibir la indicación de avance, pide ayuda a una persona de confianza o elige otra vía de registro.",
   "ayuda": "El anverso es la cara del DNI con tu foto. Durante la grabación pueden aparecer avisos escritos de encuadre. No se ha comprobado si el lector de pantalla los anuncia.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": true
  },
  // ---- Paso 20 ----
  {
   "id": "p20",
   "titulo": "Si te lo piden, inclina el DNI",
   "visual": "Si se solicita el holograma, mueve el DNI lentamente para que refleje la luz y pulsa «Continuar», círculo 1.",
   "ciegos": "Si la aplicación te pide resaltar el holograma, mueve lentamente el DNI frente a la cámara.\nActiva «Continuar» cuando hayas realizado la acción. Si no puedes comprobar el resultado, pide apoyo a una persona de confianza o elige otra vía de registro.",
   "ayuda": "El holograma es una marca de seguridad del DNI que cambia con la luz. La aplicación lo solicita si tu documento tiene holograma.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": true,
   "condicional": true
  },
  // ---- Paso 21 ----
  {
   "id": "p21",
   "titulo": "Muestra la parte posterior del DNI",
   "visual": "Pulsa «De acuerdo», círculo 1.\nGira el DNI para mostrar el reverso. Sujétalo por los bordes y mantenlo dentro del marco hasta la captura.",
   "ciegos": "Activa el enlace «De acuerdo».\nDale la vuelta al DNI y presenta la cara posterior a la cámara. Sujétalo por los bordes. Si no percibes la indicación de avance, pide apoyo o elige otra vía de registro.",
   "ayuda": "El reverso es la cara de atrás del DNI. Pueden aparecer avisos escritos sobre la posición del documento. No se ha comprobado si el lector los anuncia.",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": true
  },
  // ---- Paso 22 ----
  {
   "id": "p22",
   "titulo": "Coloca el rostro frente a la cámara",
   "visual": "> Guarda el DNI.\nPulsa «De acuerdo», círculo 1.\nOrienta la cámara hacia tu rostro y sonríe ampliamente cuando la aplicación te lo indique.",
   "ciegos": "Guarda el DNI.\nActiva el enlace «De acuerdo».\nOrienta el móvil para que la cámara capte tu rostro descubierto y sonríe cuando se solicite. Si no puedes comprobar qué cámara está activa o percibir la indicación, pide ayuda a una persona de confianza o elige otra vía de registro.",
   "ayuda": "Durante la grabación, sigue la indicación de sonreír.",
   "avisos": [
    "Tienes que ser tú quien aparezca en el vídeo: nadie debe sustituirte."
   ],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": true
  },
  // ---- Paso 23 ----
  {
   "id": "p23",
   "titulo": "Espera a que termine la comprobación",
   "visual": "> Puede aparecer «Procesando» y «Espera a que se completen las verificaciones», o «¡Enhorabuena!» con «La video-identificación ha sido realizada.».\nNo pulses nada mientras se comprueba la grabación.\n> Si termina correctamente, continúa hasta la confirmación del registro.",
   "ciegos": "> La aplicación está comprobando tu grabación.\nEspera sin cerrarla.\nSi la comprobación termina satisfactoriamente, continúa hasta el resultado del registro.\n> No se ha comprobado si el lector anuncia «Procesando».",
   "ayuda": "La confirmación de la grabación no sustituye a la confirmación final del registro. Si aparece un error, sigue las indicaciones de Cl@ve. Videoidentificación Estado 2 (si procede)",
   "avisos": [],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false
  },
  // ---- Paso 24 ----
  {
   "id": "p24",
   "titulo": "Comprueba el resultado y guarda el justificante",
   "visual": "> Comprueba que aparece «Has completado con éxito el registro en Cl@ve.».\nPara guardar el justificante, pulsa «JUSTIFICANTE», círculo 1. Si se abre el PDF, guárdalo y vuelve a Cl@ve.\nPor último, pulsa «CONTINUAR», círculo 2.",
   "ciegos": "> Recorre la pantalla con tu lector hasta localizar «Has completado con éxito el registro en Cl@ve.».\nSi no puedes confirmar el resultado, no des el registro por terminado: sigue las indicaciones de la aplicación. Para guardar el justificante en PDF, activa «JUSTIFICANTE». Si se abre el PDF, vuelve a Cl@ve desde el selector de aplicaciones recientes. Por último, activa «CONTINUAR».",
   "ayuda": "El justificante es el resguardo oficial del alta; PDF es un formato de documento que puedes guardar. El nivel básico permite usar Cl@ve Móvil en los trámites compatibles, pero no Cl@ve Firma. Si un empleado público revisa y aprueba el vídeo, podrás pasar a nivel avanzado y recibir un aviso.",
   "avisos": [
    "Si la grabación falla o no se confirma el alta, sigue las indicaciones oficiales para reintentar o utiliza otra vía de registro."
   ],
   "variacion": "",
   "alt": "Imagen de ejemplo pendiente de añadir.",
   "alternativa": false
  }
 ]
};
