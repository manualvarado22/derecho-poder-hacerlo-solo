// Guía: Pedir cita presencial en la Agencia Tributaria. VERSIÓN DE DEMOSTRACIÓN.
// Sale del fork el-derecho-v3.0, pero con una sola ruta en línea recta (cita para ti, con NIF o
// NIE y sin carta), para que app.js la recorra como las demás guías. Los id (p1…p52) son los del
// fork y por eso saltan números: así se podrán añadir después los caminos que faltan.
// noDisponibles = { sigue, opciones[] }: decisiones que la demo muestra pero no desarrolla.
// Formato del resto de campos: NOTAS.md, «Modelo de datos». No cambiar textos sin que se pida.
window.GUIAS = window.GUIAS || {};
window.GUIAS['cita-aeat'] = {
 "titulo": "Pedir cita presencial en la Agencia Tributaria",
 "icono": "calendario",
 "subtitulo": "Agencia Tributaria · Cita en una oficina para particulares (demostración)",
 "intro": "Te acompañamos para que pidas una cita presencial en una oficina de la Agencia Tributaria. Antes de empezar, comprueba que tienes lo necesario.",
 "oficial": "https://sede.agenciatributaria.gob.es",
 "requisitos": [
  {
   "icono": "dni",
   "texto": "DNI o NIE y tu nombre y apellidos."
  },
  {
   "icono": "dispositivo",
   "texto": "Móvil, tableta u ordenador con internet."
  },
  {
   "icono": "correo",
   "texto": "Teléfono y un correo electrónico que consultes."
  }
 ],
 "avisos": [
  {
   "icono": "info",
   "titulo": "Guía de demostración",
   "texto": [
    "Esta guía es una demostración y no está completa. Solo explica la cita para ti, con NIF o NIE y sin carta."
   ]
  },
  {
   "icono": "info",
   "titulo": "Esta guía no guarda tus datos",
   "texto": [
    "Aquí no tienes que escribir ningún dato. Tus datos se escriben solo en la web oficial, y es la Agencia Tributaria quien los recibe y los guarda."
   ]
  },
  {
   "icono": "info",
   "titulo": "No necesitas Cl@ve ni certificado digital",
   "texto": [
    "Para pedir una cita presencial ordinaria basta con los datos de identificación que solicita la sede oficial."
   ]
  },
  {
   "icono": "aviso",
   "titulo": "Elige la gestión que necesitas",
   "texto": [
    "Este trámite es para acudir a una oficina, no para recibir atención telefónica o virtual. La cita para confeccionar la declaración de la Renta se solicita por otra vía. Las citas presenciales dependen de la disponibilidad."
   ]
  },
  {
   "icono": "info",
   "titulo": "Dos tipos de botones",
   "texto": [
    "«Siguiente», «Aceptar», «Confirmar cita» y «Confirmar» son botones de la web oficial. «Continuar» y «Volver» son de esta guía y no envían nada."
   ]
  },
  {
   "icono": "reloj",
   "titulo": "Recuerda comprobar la confirmación",
   "texto": [
    "Comprueba que la modalidad sea presencial, y conserva el correo con la oficina, la fecha y la hora. La reserva no está hecha hasta que la sede la confirme."
   ]
  }
 ],
 "nota": "Guía de acompañamiento basada en información oficial. Las pantallas de ejemplo pueden variar respecto a la web oficial.",
 "pasos": [
  // ---- Paso 1 ----
  {
   "id": "p1",
   "titulo": "Escribe la búsqueda en Google",
   "visual": "Abre tu navegador y escribe «Sede electrónica Agencia Tributaria» en el buscador, círculo 1.",
   "ciegos": "Abre el navegador.\nLocaliza el campo de búsqueda y escribe «Sede electrónica Agencia Tributaria».",
   "ayuda": "",
   "avisos": [
    "No introduzcas datos personales en el buscador."
   ],
   "variacion": ""
  },
  // ---- Paso 2 ----
  {
   "id": "p2",
   "titulo": "Realiza la búsqueda",
   "visual": "Pulsa «Buscar», círculo 1, o la tecla de búsqueda del teclado.",
   "ciegos": "Activa el botón «Buscar» o utiliza la tecla de búsqueda de tu teclado.",
   "ayuda": "Puedes usar cualquier buscador.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 3 ----
  {
   "id": "p3",
   "titulo": "Abre la sede electrónica oficial",
   "visual": "> Comprueba que el resultado corresponde a sede.agenciatributaria.gob.es.\nPulsa el resultado oficial, círculo 1.",
   "ciegos": "Localiza el enlace del dominio sede punto agenciatributaria punto gob punto es y actívalo.",
   "ayuda": "Evita los anuncios y los dominios distintos.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 4 ----
  {
   "id": "p4",
   "titulo": "Entra en Asistencia y Cita",
   "visual": "Busca «Asistencia y Cita» y pulsa el enlace, círculo 1.",
   "ciegos": "En el apartado «Destacados», localiza y activa el enlace «Asistencia y Cita».",
   "ayuda": "La página de inicio puede variar.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 5 ----
  {
   "id": "p5",
   "titulo": "Entra en Asistencia y Cita para particulares",
   "visual": "Pulsa «Asistencia y Cita para particulares», círculo 1.",
   "ciegos": "En el apartado «Gestiones», localiza y activa el enlace «Asistencia y Cita para particulares».",
   "ayuda": "Las otras dos opciones son para profesionales. Esta vía no sirve para pedir cita para hacer la declaración de la Renta.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 6 ----
  {
   "id": "p6",
   "titulo": "Indica para quién es la cita",
   "visual": "Si la cita es para ti, pulsa «La cita es para mí», círculo 1.\nSi es para otra persona, empresa o entidad, pulsa la opción del círculo 2.",
   "ciegos": "> Hay dos botones de opción.\nActiva «La cita es para mí» o «La cita es para otra persona, empresa o entidad», según corresponda.",
   "ayuda": "«La cita es para mí» aparece ya elegida.",
   "avisos": [],
   "variacion": "",
   "noDisponibles": {
    "sigue": "Cita para mí, con NIF o NIE",
    "opciones": [
     "Cita para mí, sin NIF ni NIE",
     "Cita para otra persona, empresa o entidad"
    ]
   }
  },
  // ---- Paso 7 ----
  {
   "id": "p7",
   "titulo": "Introduce tus datos de identificación",
   "visual": "Introduce tu NIF o NIE en el campo «NIF», círculo 1, y tu nombre y apellidos en el círculo 2.",
   "ciegos": "Localiza el campo de edición «NIF» e introduce tu número.\nDespués completa el campo de edición «Nombre y apellidos».",
   "ayuda": "Los dos datos son obligatorios. Si tienes NIE, escríbelo en el campo «NIF».",
   "avisos": [
    "Escribe los datos solo en la web oficial."
   ],
   "variacion": "",
   "noDisponibles": {
    "sigue": "He introducido mis datos",
    "opciones": [
     "No tengo NIF ni NIE"
    ]
   }
  },
  // ---- Paso 8 ----
  {
   "id": "p8",
   "titulo": "Continúa con la solicitud",
   "visual": "Comprueba tus datos y pulsa «Siguiente», círculo 1.",
   "ciegos": "Comprueba que tus datos son correctos.\nActiva el botón «Siguiente» de la web oficial.",
   "ayuda": "Hablamos de una carta de la Agencia Tributaria que lleve un código seguro de verificación (CSV).",
   "avisos": [],
   "variacion": "",
   "noDisponibles": {
    "sigue": "No he recibido una carta",
    "opciones": [
     "He recibido una carta"
    ]
   }
  },
  // ---- Paso 9 ----
  {
   "id": "p20",
   "titulo": "Entra en Otras gestiones",
   "visual": "Pulsa «Otras gestiones», círculo 1.",
   "ciegos": "Localiza y activa la opción «Otras gestiones».",
   "ayuda": "Usa esta opción si no tienes carta o si la web no ha encontrado el servicio con el código.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 10 ----
  {
   "id": "p21",
   "titulo": "Elige la categoría del servicio",
   "visual": "Pulsa la categoría que corresponda a tu consulta. El círculo 1 señala un ejemplo.",
   "ciegos": "> Hay seis categorías: «Identificación electrónica», «Trámites destacados», «Pagar, aplazar y consultar deudas», «Registro y notificaciones», «Impuestos y Tasas» y «Más gestiones».\nActiva la que corresponda a tu consulta.",
   "ayuda": "Al activar una categoría, aparecen sus servicios.",
   "avisos": [],
   "variacion": "Esta pantalla puede cambiar según el servicio, la provincia o las citas disponibles."
  },
  // ---- Paso 11 ----
  {
   "id": "p22",
   "titulo": "Selecciona el servicio concreto",
   "visual": "Pulsa el servicio que necesites. El círculo 1 señala un ejemplo.",
   "ciegos": "Recorre los servicios de la categoría y activa el que corresponda a tu consulta.",
   "ayuda": "Los servicios disponibles pueden variar. No elijas otro servicio solo porque esté disponible.",
   "avisos": [],
   "variacion": "Esta pantalla puede cambiar según el servicio, la provincia o las citas disponibles."
  },
  // ---- Paso 12 ----
  {
   "id": "p23",
   "titulo": "Comprueba el servicio y continúa",
   "visual": "Comprueba el servicio en «Cita pendiente de confirmar», círculo 1.\nPulsa «Siguiente», círculo 2.",
   "ciegos": "Localiza el resumen «Cita pendiente de confirmar» y comprueba el servicio.\nActiva el botón «Siguiente» de la web oficial.",
   "ayuda": "Si el servicio no es correcto, elige otro antes de continuar.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 13 ----
  {
   "id": "p24",
   "titulo": "Indica dónde quieres ir",
   "visual": "> Se abre la ventana «Dónde ir».\nAbre «Provincia o código postal», círculo 1, y elige tu provincia, como la del círculo 2. También puedes escribir tu código postal.",
   "ciegos": "> Se abre la ventana «Dónde ir».\nEn «Provincia o código postal», selecciona tu provincia en el desplegable o escribe un código postal de cinco cifras.",
   "ayuda": "Elige un lugar al que puedas acudir.",
   "avisos": [],
   "variacion": "Esta pantalla puede cambiar según el servicio, la provincia o las citas disponibles."
  },
  // ---- Paso 14 ----
  {
   "id": "p25",
   "titulo": "Acepta la provincia",
   "visual": "Comprueba la provincia o el código postal y pulsa «Aceptar», círculo 1.",
   "ciegos": "Comprueba la provincia o el código postal.\nActiva el botón «Aceptar» de la ventana «Dónde ir».",
   "ayuda": "Al aceptar, la ventana se cierra y aparecen las citas sugeridas.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 15 ----
  {
   "id": "p26",
   "titulo": "Localiza una cita presencial",
   "visual": "Busca una opción con nombre y dirección de una oficina, como la del círculo 1.\nPulsa «Ver más», círculo 2, si quieres ver otras.",
   "ciegos": "En «Citas sugeridas», localiza una cita que indique el nombre y la dirección de una oficina.\nActiva «Ver más» si quieres consultar otras.",
   "ayuda": "Las citas de atención inmediata y telefónicas no son en una oficina. Todavía no actives «Seleccionar».",
   "avisos": [],
   "variacion": "Esta pantalla puede cambiar según el servicio, la provincia o las citas disponibles.",
   "noDisponibles": {
    "sigue": "He localizado una cita presencial",
    "opciones": [
     "Necesito aplicar filtros"
    ]
   }
  },
  // ---- Paso 16 ----
  {
   "id": "p34",
   "titulo": "Abre los días y las horas de la oficina",
   "visual": "Comprueba el nombre y la dirección de la oficina, círculo 1.\nPulsa el día y la hora que aparecen junto a ella, como en el círculo 2.",
   "ciegos": "Comprueba el nombre y la dirección de la oficina.\nDespués activa el desplegable que muestra un día y una hora, por ejemplo «Mañana 09:00 a 09:30».",
   "ayuda": "El desplegable no se llama «Fecha y hora»: muestra la primera cita libre. Los días y las horas dependen de la disponibilidad.",
   "avisos": [],
   "variacion": "Esta pantalla puede cambiar según el servicio, la provincia o las citas disponibles."
  },
  // ---- Paso 17 ----
  {
   "id": "p35",
   "titulo": "Elige el día y la hora",
   "visual": "> Se abre una lista de días con sus horas.\nBusca el día que te convenga, círculo 1, y pulsa una de sus horas, círculo 2.",
   "ciegos": "> Se abre una ventana con los días y las horas disponibles.\nLocaliza el día que te convenga y activa una de sus horas.",
   "ayuda": "Los días y las horas dependen de las citas disponibles.",
   "avisos": [],
   "variacion": "Esta pantalla puede cambiar según el servicio, la provincia o las citas disponibles."
  },
  // ---- Paso 18 ----
  {
   "id": "p36",
   "titulo": "Selecciona la cita",
   "visual": "Pulsa «Seleccionar», círculo 1, en la oficina que has elegido.",
   "ciegos": "Localiza y activa el botón «Seleccionar» de la oficina que has elegido.",
   "ayuda": "Seleccionar una cita no es reservarla. Todavía faltan pasos.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 19 ----
  {
   "id": "p37",
   "titulo": "Comprueba la cita seleccionada",
   "visual": "Comprueba que el botón ahora dice «Seleccionado», círculo 1.\nRevisa «Cita pendiente de confirmar», círculo 2.",
   "ciegos": "Comprueba que el botón ahora se llama «Seleccionado».\nDespués revisa el resumen «Cita pendiente de confirmar».",
   "ayuda": "El resumen debe mostrar el servicio, la oficina, el día y la hora que has elegido. La cita sigue sin reservarse.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 20 ----
  {
   "id": "p38",
   "titulo": "Pasa al formulario de confirmación",
   "visual": "Si todo es correcto, pulsa «Confirmar cita», círculo 1.",
   "ciegos": "Si todo es correcto, activa el botón «Confirmar cita».",
   "ayuda": "Este botón solo abre el formulario final. La reserva se hace más adelante, con otro botón que se llama «Confirmar».",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 21 ----
  {
   "id": "p39",
   "titulo": "Introduce tu teléfono",
   "visual": "Comprueba o cambia el «Prefijo telefónico», círculo 1.\nEscribe tu número en «Teclee teléfono», círculo 2.",
   "ciegos": "En el apartado «Teléfono», comprueba o cambia el desplegable «Prefijo telefónico».\nDespués completa el campo de edición «Teclee teléfono».",
   "ayuda": "El teléfono es obligatorio. Se admiten números extranjeros.",
   "avisos": [
    "Escribe los datos solo en la web oficial."
   ],
   "variacion": ""
  },
  // ---- Paso 22 ----
  {
   "id": "p40",
   "titulo": "Confirma tu teléfono",
   "visual": "En el segundo «Prefijo telefónico», círculo 1, elige el mismo prefijo.\nRepite tu número en «Confirme teléfono», círculo 2.",
   "ciegos": "Localiza el segundo desplegable «Prefijo telefónico» y elige el mismo prefijo.\nRepite tu número en el campo de edición «Confirme teléfono».",
   "ayuda": "Los dos números deben ser iguales.",
   "avisos": [
    "Escribe los datos solo en la web oficial."
   ],
   "variacion": ""
  },
  // ---- Paso 23 ----
  {
   "id": "p41",
   "titulo": "Introduce y confirma tu correo",
   "visual": "Escribe tu correo en «Teclee correo», círculo 1.\nRepítelo en «Confirme correo», círculo 2.",
   "ciegos": "En el apartado «Correo electrónico», completa el campo de edición «Teclee correo».\nRepite la misma dirección en «Confirme correo».",
   "ayuda": "El correo es opcional.",
   "avisos": [
    "Si no escribes un correo, no recibirás los datos de la cita y la web avisa de que no podrás gestionarla después.",
    "Escribe los datos solo en la web oficial."
   ],
   "variacion": ""
  },
  // ---- Paso 24 ----
  {
   "id": "p42",
   "titulo": "Indica el motivo de tu consulta",
   "visual": "Si quieres, escribe brevemente el motivo de tu consulta, círculo 1.",
   "ciegos": "Si quieres, completa el campo de edición «Motivo de la consulta».",
   "ayuda": "Es opcional y admite hasta 250 caracteres. Si has entrado con el código de una carta, puede que no aparezca.",
   "avisos": [
    "Escribe los datos solo en la web oficial.",
    "No escribas datos innecesarios."
   ],
   "variacion": "Esta pantalla puede cambiar según el servicio, la provincia o las citas disponibles."
  },
  // ---- Paso 25 ----
  {
   "id": "p43",
   "titulo": "Revisa los datos de la cita antes de confirmar",
   "visual": "Comprueba el titular y el servicio, círculo 1.\nRevisa la oficina, la fecha y la hora, círculo 2.",
   "ciegos": "En el resumen «Cita pendiente de confirmar», comprueba el titular y el servicio.\nDespués revisa la oficina, la fecha y la hora.",
   "ayuda": "Si hay un error, usa el botón «Atrás» de la web oficial y corrígelo.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 26 ----
  {
   "id": "p44",
   "titulo": "Confirma tu solicitud",
   "visual": "> Comprueba tus datos de contacto.\nSi quieres reservar la cita, pulsa «Confirmar», círculo 1.",
   "ciegos": "Revisa tus datos de contacto.\nSi quieres reservar la cita, activa el botón «Confirmar» de la web oficial.",
   "ayuda": "Espera el mensaje de confirmación. No repitas la solicitud.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 27 ----
  {
   "id": "p45",
   "titulo": "Comprueba que la cita está confirmada",
   "visual": "Comprueba que aparece «Su cita ha sido confirmada», círculo 1, y que en «Tipo de cita», círculo 2, pone «Presencial».",
   "ciegos": "Localiza el mensaje «Su cita ha sido confirmada».\nDespués, en «Resumen de la cita solicitada», comprueba que «Tipo de cita» indica «Presencial».",
   "ayuda": "Si no aparece este mensaje, no des la cita por reservada. Compruébalo antes de volver a solicitarla.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 28 ----
  {
   "id": "p46",
   "titulo": "Comprueba la fecha, la hora y el lugar",
   "visual": "Revisa «Fecha y hora de la cita», círculo 1.\nComprueba «Lugar de la cita», círculo 2.",
   "ciegos": "Localiza «Fecha y hora de la cita» y revisa los datos.\nDespués comprueba «Lugar de la cita».",
   "ayuda": "Asegúrate de que puedes acudir.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 29 ----
  {
   "id": "p47",
   "titulo": "Comprueba el titular y el servicio solicitado",
   "visual": "Comprueba «Datos de la persona o empresa», círculo 1, y «Servicio solicitado», círculo 2.",
   "ciegos": "Revisa «Datos de la persona o empresa» y «Servicio solicitado».",
   "ayuda": "Deben coincidir con lo que has pedido.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 30 ----
  {
   "id": "p48",
   "titulo": "Comprueba el motivo si lo has escrito",
   "visual": "Si has escrito un motivo, comprueba «Motivo de la consulta», círculo 1.",
   "ciegos": "Si has escrito un motivo, localiza «Motivo de la consulta» y compruébalo.",
   "ayuda": "Si no escribiste un motivo, continúa.",
   "avisos": [],
   "variacion": "Esta pantalla puede cambiar según el servicio, la provincia o las citas disponibles."
  },
  // ---- Paso 31 ----
  {
   "id": "p49",
   "titulo": "Consulta qué documentos debes llevar",
   "visual": "Lee «No olvide llevar a la cita los siguientes documentos», círculo 1.\nSi acudes en nombre de otra persona, abre «Modelos de representación», círculo 2.",
   "ciegos": "Localiza «No olvide llevar a la cita los siguientes documentos» y lee la lista.\nSi acudes en nombre de otra persona, activa el enlace «Modelos de representación».",
   "ayuda": "Los documentos dependen del servicio. Para actuar en nombre de otra persona hay que llevar el modelo de representación relleno.",
   "avisos": [],
   "variacion": "Esta pantalla puede cambiar según el servicio, la provincia o las citas disponibles."
  },
  // ---- Paso 32 ----
  {
   "id": "p50",
   "titulo": "Recuerda cómo anular o modificar la cita",
   "visual": "Fíjate en el enlace «Anulación o modificación de cita», círculo 1.\nNo lo pulses si quieres mantener la cita.",
   "ciegos": "Al final del resumen está el enlace «Anulación o modificación de cita».\nNo lo actives si quieres mantener la cita.",
   "ayuda": "Antes de cerrar la página, apunta la oficina, la fecha y la hora.",
   "avisos": [],
   "variacion": "",
   "noDisponibles": {
    "sigue": "He facilitado mi correo electrónico",
    "opciones": [
     "No he facilitado mi correo electrónico",
     "Quiero anular o modificar la cita"
    ]
   }
  },
  // ---- Paso 33 ----
  {
   "id": "p51",
   "titulo": "Busca el correo de confirmación",
   "visual": "> Abre tu correo electrónico.\nBusca el mensaje de la Agencia Tributaria, círculo 1.",
   "ciegos": "Abre tu aplicación de correo.\nLocaliza el mensaje de la Agencia Tributaria con los datos de tu cita.",
   "ayuda": "Si no llega, mira en el correo no deseado.",
   "avisos": [],
   "variacion": ""
  },
  // ---- Paso 34 ----
  {
   "id": "p52",
   "titulo": "Comprueba y conserva el correo",
   "visual": "Comprueba los «Datos de la cita concertada», círculo 1, y conserva el mensaje. El enlace del círculo 2 sirve para anular o modificar la cita.",
   "ciegos": "Localiza «Datos de la cita concertada» y comprueba el titular, la oficina, la dirección, la fecha y la hora. Conserva el mensaje: incluye el enlace «Anulación o modificación de cita».",
   "ayuda": "No actives ese enlace si quieres mantener la cita.",
   "avisos": [],
   "variacion": ""
  }
 ]
};
