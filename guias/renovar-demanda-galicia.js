// Guía: Renovar mi demanda de empleo en Galicia, con la aplicación EMi (13 pasos, 15 ayudas).
// DATOS, sin lógica. Va por bloques («bloques: true»): los dibuja bloques.js.
// En cada paso: visual/avisos/ayuda son del modo con imágenes; ciegos/avisosCiegos/ayudaCiegos,
// del modo lector. «ayudas» son subpantallas (#id/ayuda-nombre). No cambiar textos sin que se pida.
window.GUIAS = window.GUIAS || {};
window.GUIAS['renovar-demanda-galicia'] = {
 "bloques": true,
 "carpeta": "img/renovar-demanda-galicia/",
 "titulo": "Renovar mi demanda de empleo en Galicia",
 "icono": "calendario",
 "subtitulo": "Sellar el paro con la aplicación EMi de Emprego Galicia",
 "intro": "Tú haces el trámite en la aplicación oficial. Nosotros te explicamos dónde pulsar.",
 "requisitos": [
  {
   "icono": "dni",
   "texto": "Estar inscrito: Tu demanda de empleo debe estar en alta en Emprego Galicia."
  },
  {
   "icono": "movil",
   "texto": "Tu teléfono móvil: Android o iPhone, con conexión a Internet y batería suficiente."
  },
  {
   "icono": "llave",
   "texto": "Tus datos de acceso: DNI/NIE o correo asociado y contraseña de la Oficina Virtual."
  },
  {
   "icono": "calendario",
   "texto": "Tu tarjeta de demanda (DARDE): Tenla a mano para comprobar la fecha que te toca renovar."
  }
 ],
 "avisos": [
  {
   "icono": "aviso",
   "titulo": "Importante: esta guía es solo para Galicia",
   "texto": [
    "Cada comunidad autónoma tiene su propio procedimiento. Si estás inscrito fuera de Galicia, utiliza el servicio que te corresponda. Renueva en tu fecha: consultar o descargar la tarjeta no equivale a renovar. Si no puedes hacerlo, busca ayuda sin dejar pasar esa fecha.",
    "Si no puedes sellar, llama al 012 (desde Galicia) o al 981 900 643 (desde Galicia y el resto de España). Por teléfono también puedes renovar."
   ]
  }
 ],
 "ayudasPortada": [
  {
   "tipo": "botones",
   "elementos": [
    {
     "texto": "Cómo utilizar esta guía",
     "ayuda": "usar-guia"
    },
    {
     "texto": "Cómo utilizar un lector de pantalla",
     "ayuda": "lector"
    }
   ]
  }
 ],
 "diferente": "Si tu pantalla no se parece a la de esta guía, sigue las indicaciones de la aplicación EMi o pide ayuda a una persona de confianza.",
 "cierre": "Después de hacer el paso en tu móvil, pulsa «Continuar» en esta guía.",
 "cierreCiegos": "Después de hacer el paso en tu móvil, vuelve a esta guía y activa «Continuar».",
 "tiendas": {
  "android": {
   "nombre": "Android",
   "tienda": "Google Play",
   "enlace": "https://play.google.com/store/apps/details?hl=es&id=es.xunta.emprego.mobem",
   "texto": "Abrir EMi en Google Play",
   "qr": {
    "src": "emi-qr-android.png",
    "ancho": 669,
    "alto": 668
   }
  },
  "iphone": {
   "nombre": "iPhone",
   "tienda": "App Store",
   "enlace": "https://apps.apple.com/es/app/emi-emprego-galicia/id660198858",
   "texto": "Abrir EMi en App Store",
   "qr": {
    "src": "emi-qr-iphone.png",
    "ancho": 657,
    "alto": 656
   }
  }
 },
 "pasos": [
  {
   "id": "descargar",
   "titulo": "Abre o descarga la aplicación EMi",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "El trámite se hace en la aplicación oficial EMi de Emprego Galicia."
    },
    {
     "tipo": "encabezado",
     "texto": "Si necesitas descargarla, elige tu móvil"
    },
    {
     "tipo": "tiendas",
     "qr": true
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Descargar EMi en Android",
       "ayuda": "android"
      },
      {
       "texto": "Descargar EMi en iPhone",
       "ayuda": "iphone"
      },
      {
       "texto": "Cómo escanear un código QR",
       "ayuda": "qr"
      }
     ]
    }
   ],
   "avisos": [],
   "ayuda": [
    "Si ya tienes EMi instalada. Abre la aplicación en tu móvil y pulsa «Continuar» en esta guía.",
    "Si estás viendo esta guía en el mismo móvil. Pulsa el enlace que corresponde a tu teléfono. Si tienes la guía en otro dispositivo, abre la cámara y escanea el código QR de tu modelo."
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "El trámite se hace en la aplicación oficial EMi de Emprego Galicia."
    },
    {
     "tipo": "encabezado",
     "texto": "Si ya tienes EMi instalada"
    },
    {
     "tipo": "parrafo",
     "texto": "Abre la aplicación EMi en tu móvil. Después, vuelve a esta guía y activa «Continuar»."
    },
    {
     "tipo": "encabezado",
     "texto": "Si necesitas descargarla"
    },
    {
     "tipo": "parrafo",
     "texto": "Activa el enlace de tu móvil. Te lleva a la ficha oficial de la aplicación. No necesitas la cámara."
    },
    {
     "tipo": "tiendas"
    },
    {
     "tipo": "parrafo",
     "texto": "Si estás leyendo la guía en un ordenador, abre la tienda en tu móvil y busca «EMi Emprego Galicia». El desarrollador debe ser Xunta de Galicia."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Descargar EMi en Android",
       "ayuda": "android"
      },
      {
       "texto": "Descargar EMi en iPhone",
       "ayuda": "iphone"
      }
     ]
    }
   ],
   "avisosCiegos": [
    "Antes de empezar. Todavía no hemos comprobado la aplicación EMi con TalkBack ni con VoiceOver. Si no puedes usarla, también puedes renovar por teléfono: llama al 012 desde Galicia, o al 981 900 643 desde Galicia o desde el resto de España. Ten contigo tu tarjeta de demanda, que se llama DARDE."
   ],
   "ayudaCiegos": []
  },
  {
   "id": "tu-demanda",
   "titulo": "Entra en «Tu demanda de empleo»",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Al abrir EMi verás su menú principal. Busca la tarjeta que permite gestionar tu demanda."
    },
    {
     "tipo": "moviles",
     "nombre": "menu",
     "medidas": [
      666,
      1358,
      673,
      1352
     ],
     "android": "Menú principal de EMi en Android. El número 1 señala la última tarjeta, «Tu demanda de empleo».",
     "iphone": "Menú principal de EMi en iPhone. El número 1 señala la última tarjeta, «Tu demanda de empleo».",
     "gesto": {
      "src": "emi-deslizar.webp",
      "ancho": 543,
      "alto": 724,
      "titulo": "Desliza hacia arriba",
      "detalle": "Ilustración del gesto",
      "alt": "Una mano apoya el dedo índice en la pantalla de un móvil. Una flecha indica que lo mueve hacia arriba."
     }
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa «Tu demanda de empleo».",
       "detalle": "Si no la ves, desliza la pantalla hacia arriba, despacio. Aunque aparezca gris, puedes pulsarla para identificarte."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "La aplicación está en gallego",
       "ayuda": "gallego"
      },
      {
       "texto": "No encuentro esta opción",
       "ayuda": "acceso"
      }
     ]
    }
   ],
   "avisos": [],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Este paso se hace en la aplicación EMi de tu móvil. Al abrirla, estás en su menú principal."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Avanza con tu lector hasta «Tu demanda de empleo».",
       "detalle": "Es la última de siete opciones. Antes están «Estadísticas de empleo», «Ofertas de empleo», «Cursos», «Tu perfil», «Tu currículum» y «Entrenador de entrevistas»."
      },
      {
       "titulo": "Activa «Tu demanda de empleo».",
       "detalle": "Puedes activarla aunque todavía no te hayas identificado. La aplicación te pedirá después que lo hagas."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "La aplicación está en gallego",
       "ayuda": "gallego"
      },
      {
       "texto": "No encuentro esta opción",
       "ayuda": "acceso"
      }
     ]
    }
   ],
   "avisosCiegos": [],
   "ayudaCiegos": [
    "Cómo saber que lo has hecho bien. Tu lector debería leer «Selecciona tu tipo de acceso». Si ya te habías identificado antes, puede que entres directamente en los datos de tu demanda."
   ]
  },
  {
   "id": "credenciales",
   "titulo": "Elige tus credenciales de la Oficina Virtual",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Si la aplicación te pide identificarte, te dará dos opciones diferentes."
    },
    {
     "tipo": "moviles",
     "nombre": "credenciales",
     "medidas": [
      855,
      1587,
      862,
      1582
     ],
     "android": "Aviso «Selecciona tu tipo de acceso» en Android. El número 1 señala el botón «Tengo credenciales de oficina virtual».",
     "iphone": "Pantalla «Selecciona tu tipo de acceso» en iPhone. El número 1 señala el botón «Tengo credenciales de oficina virtual»."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa «Tengo credenciales de oficina virtual».",
       "detalle": "Es la opción para las personas inscritas como demandantes de empleo."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "No recuerdo mi contraseña",
       "ayuda": "contrasena"
      },
      {
       "texto": "No tengo credenciales",
       "ayuda": "acceso"
      }
     ]
    }
   ],
   "avisos": [
    "No pulses «Regístrate / accede». Esa opción sirve para otras funciones de EMi. No sustituye las credenciales necesarias para gestionar tu demanda."
   ],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Este paso se hace en la aplicación EMi. Las credenciales son los datos que usas para entrar en la Oficina Virtual: tu DNI, tu NIE o tu correo, y tu contraseña."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Busca el botón «Tengo credenciales de oficina virtual».",
       "detalle": "Está en la pantalla «Selecciona tu tipo de acceso»."
      },
      {
       "titulo": "Activa ese botón."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "No recuerdo mi contraseña",
       "ayuda": "contrasena"
      },
      {
       "texto": "No tengo credenciales",
       "ayuda": "acceso"
      }
     ]
    }
   ],
   "avisosCiegos": [
    "No actives «Regístrate / accede». Esa opción sirve para otras funciones de EMi. Con ella no puedes gestionar tu demanda de empleo. Si la has activado sin querer, vuelve atrás en la aplicación."
   ],
   "ayudaCiegos": [
    "Cómo saber que lo has hecho bien. Tu lector debería leer los campos «Tipo de documento o email», «Documento o email» y «Contraseña»."
   ]
  },
  {
   "id": "tipo-documento",
   "titulo": "Selecciona DNI o NIE, o correo electrónico",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Ya estás en el acceso de la Oficina Virtual de Emprego."
    },
    {
     "tipo": "moviles",
     "nombre": "tipo",
     "medidas": [
      797,
      1469,
      804,
      1464
     ],
     "android": "Acceso a la Oficina Virtual en Android. El número 1 señala la lista «Tipo de documento o email», que muestra «DNI».",
     "iphone": "Acceso a la Oficina Virtual en iPhone. El número 1 señala la lista «Tipo de documento o email», que muestra «DNI»."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa «Tipo de documento o email»."
      },
      {
       "titulo": "Selecciona la opción que corresponda a tus credenciales.",
       "detalle": "Usa una sola forma de acceso."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Dónde encontrar mi DNI o NIE",
       "ayuda": "numero-dni"
      },
      {
       "texto": "No sé qué usuario tengo",
       "ayuda": "acceso"
      }
     ]
    }
   ],
   "avisos": [
    "Elige solo una de las dos formas de acceso. Opción 1: DNI o NIE. Opción 2: correo electrónico asociado. Está en la siguiente pantalla. Elige una sola opción. Después, escribe tu contraseña."
   ],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Este paso se hace en la aplicación EMi. Vas a decir con qué dato quieres entrar. Puedes usar tu DNI o NIE, o el correo electrónico que diste en Emprego Galicia. Elige solo uno. Lo escribirás en la siguiente pantalla."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Busca «Tipo de documento o email».",
       "detalle": "Es una lista para elegir. Puede que tu lector diga también «DNI», que es la opción que suele estar elegida."
      },
      {
       "titulo": "Escucha qué opción está elegida.",
       "detalle": "Si es la que quieres usar, no tienes que cambiar nada."
      },
      {
       "titulo": "Si quieres cambiarla, activa la lista y elige la opción que corresponda.",
       "detalle": "Comprueba que tu lector dice la opción que has elegido."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo saber el número de mi DNI o NIE",
       "ayuda": "numero-dni"
      },
      {
       "texto": "No sé qué usuario tengo",
       "ayuda": "acceso"
      }
     ]
    }
   ],
   "avisosCiegos": [],
   "ayudaCiegos": []
  },
  {
   "id": "documento",
   "titulo": "Escribe tu DNI o NIE, o tu correo electrónico",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Introduce los datos que utilizas para acceder a la Oficina Virtual."
    },
    {
     "tipo": "moviles",
     "nombre": "documento",
     "medidas": [
      855,
      1587,
      862,
      1582
     ],
     "android": "Acceso a la Oficina Virtual en Android. El número 1 señala el campo «Documento o email».",
     "iphone": "Acceso a la Oficina Virtual en iPhone. El número 1 señala el campo «Documento o email»."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa el campo «Documento o email»."
      },
      {
       "titulo": "Escribe solo el DNI o NIE, o solo el correo asociado que elegiste.",
       "detalle": "No escribas los dos. Utiliza tus datos reales únicamente en la aplicación oficial."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo escribir el DNI o NIE",
       "ayuda": "numero-dni"
      },
      {
       "texto": "No sé cómo usar el teclado",
       "ayuda": "teclado"
      }
     ]
    }
   ],
   "avisos": [
    "Recuerda: elige solo una opción. Opción 1: DNI o NIE. Opción 2: correo electrónico asociado. Escribe solo una de las dos."
   ],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Este paso se hace en la aplicación EMi. Escribe tus datos solo en la aplicación oficial, nunca en esta guía."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Busca el campo «Documento o email» y actívalo.",
       "detalle": "Se abre el teclado del móvil."
      },
      {
       "titulo": "Escribe tu DNI o NIE, o tu correo electrónico.",
       "detalle": "Escribe solo el dato que elegiste en el paso anterior, no los dos."
      },
      {
       "titulo": "Vuelve al campo y escucha lo que has escrito.",
       "detalle": "Si hay un error, bórralo y escríbelo otra vez."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo escribir el DNI o NIE",
       "ayuda": "numero-dni"
      },
      {
       "texto": "No sé cómo usar el teclado",
       "ayuda": "teclado"
      }
     ]
    }
   ],
   "avisosCiegos": [
    "Recuerda: elige solo una opción. Opción 1: DNI o NIE. Opción 2: correo electrónico asociado. Escribe solo una de las dos."
   ],
   "ayudaCiegos": []
  },
  {
   "id": "contrasena",
   "titulo": "Escribe tu contraseña",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Usa la contraseña de la Oficina Virtual de Emprego Galicia."
    },
    {
     "tipo": "moviles",
     "nombre": "contrasena",
     "medidas": [
      855,
      1587,
      862,
      1582
     ],
     "android": "Acceso a la Oficina Virtual en Android. El número 1 señala el campo «Contraseña».",
     "iphone": "Acceso a la Oficina Virtual en iPhone. El número 1 señala el campo «Contraseña»."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa el campo «Contraseña»."
      },
      {
       "titulo": "Escribe tu contraseña.",
       "detalle": "Es normal que aparezcan puntos o símbolos en lugar de las letras."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "He olvidado mi contraseña",
       "ayuda": "contrasena"
      },
      {
       "texto": "Ayuda para escribir",
       "ayuda": "teclado"
      }
     ]
    }
   ],
   "avisos": [
    "Tu contraseña es privada. No la escribas en esta guía ni se la facilites a nadie."
   ],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Este paso se hace en la aplicación EMi. Usa la contraseña de la Oficina Virtual de Emprego Galicia."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Busca el campo «Contraseña» y actívalo."
      },
      {
       "titulo": "Escribe tu contraseña.",
       "detalle": "Es normal que tu lector diga «punto» o «viñeta» en lugar de cada letra. Lo hace para que nadie escuche tu contraseña."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "He olvidado mi contraseña",
       "ayuda": "contrasena"
      },
      {
       "texto": "Ayuda para escribir",
       "ayuda": "teclado"
      }
     ]
    }
   ],
   "avisosCiegos": [
    "Tu contraseña es privada. No la escribas en esta guía ni se la digas a nadie. Si hay gente cerca, usa auriculares, porque tu lector puede decir en voz alta las teclas que tocas."
   ],
   "ayudaCiegos": []
  },
  {
   "id": "acceder",
   "titulo": "Pulsa «Acceder»",
   "tituloCiegos": "Activa el botón «Acceder»",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Comprueba que has rellenado los campos anteriores."
    },
    {
     "tipo": "moviles",
     "nombre": "acceder",
     "medidas": [
      855,
      1587,
      862,
      1582
     ],
     "android": "Acceso a la Oficina Virtual en Android. El número 1 señala el botón «Acceder», debajo de «Contraseña».",
     "iphone": "Acceso a la Oficina Virtual en iPhone. El número 1 señala el botón «Acceder», debajo de «Contraseña»."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa el botón «Acceder».",
       "detalle": "Espera a que aparezcan los datos de tu demanda de empleo."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Tengo problemas para acceder",
       "ayuda": "acceso"
      },
      {
       "texto": "Me pide un código adicional",
       "ayuda": "codigo"
      }
     ]
    }
   ],
   "avisos": [],
   "ayuda": [
    "Si te solicita otra comprobación. Lee lo que aparece en tu móvil. Si pide un código adicional, sigue la instrucción oficial; no presupongas que se trata de un SMS. La documentación de EMi no muestra ese paso."
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Este paso se hace en la aplicación EMi, cuando ya has escrito tu DNI, tu NIE o tu correo, y tu contraseña."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Busca el botón «Acceder».",
       "detalle": "Viene después del campo «Contraseña»."
      },
      {
       "titulo": "Activa el botón y espera.",
       "detalle": "La aplicación puede tardar un poco en cargar tus datos."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Tengo problemas para acceder",
       "ayuda": "acceso"
      },
      {
       "texto": "Me pide un código adicional",
       "ayuda": "codigo"
      }
     ]
    }
   ],
   "avisosCiegos": [],
   "ayudaCiegos": [
    "Cómo saber que lo has hecho bien. Tu lector debería leer tu nombre y tu «Situación administrativa». Si anuncia un error, escucha lo que dice y revisa los datos que has escrito.",
    "Si te pide otra comprobación. Escucha el mensaje completo. Si pide un código, la aplicación debe decir a dónde lo ha enviado. No siempre es un SMS."
   ]
  },
  {
   "id": "comprobar-fecha",
   "titulo": "Comprueba tu situación y tu próxima renovación",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "En la sección General verás tus datos de demandante de empleo."
    },
    {
     "tipo": "moviles",
     "nombre": "fecha",
     "medidas": [
      855,
      1528,
      862,
      1521
     ],
     "android": "Sección General de EMi en Android, con datos de ejemplo. El número 1 señala «Situación administrativa», que dice «Alta». El 2 señala «Fecha próxima renovación».",
     "iphone": "Sección General de EMi en iPhone, con datos de ejemplo. El número 1 señala «Situación administrativa», que dice «Alta». El 2 señala «Fecha de próxima renovación»."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Comprueba «Situación administrativa».",
       "detalle": "Debe corresponder a tu situación real; para renovar normalmente debe estar de alta."
      },
      {
       "titulo": "Busca tu «Fecha próxima renovación».",
       "detalle": "Anota tu fecha. Los días de las imágenes son ejemplos, no son tu fecha."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Mi demanda no está de alta o no me deja renovar",
       "ayuda": "no-renueva"
      }
     ]
    }
   ],
   "avisos": [],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Este paso se hace en la aplicación EMi, en la sección «General». Es la que se abre al entrar en tu demanda."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Busca «Situación administrativa» y escucha lo que dice a continuación.",
       "detalle": "Para renovar, normalmente debe decir «Alta»."
      },
      {
       "titulo": "Busca «Fecha próxima renovación» y escucha la fecha.",
       "detalle": "En iPhone puede decir «Fecha de próxima renovación». Es el día en que te toca renovar."
      },
      {
       "titulo": "Guarda esa fecha de la forma que te resulte más cómoda.",
       "detalle": "Por ejemplo, en el calendario del móvil o en una nota."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Mi demanda no está de alta o no me deja renovar",
       "ayuda": "no-renueva"
      }
     ]
    }
   ],
   "avisosCiegos": [],
   "ayudaCiegos": [
    "Si no encuentras estos datos. Busca la opción «General» al final de la pantalla y actívala. Las otras dos opciones son «Mis Ofertas» y «Mi Oficina»."
   ]
  },
  {
   "id": "renovar",
   "titulo": "Renueva tu demanda de empleo",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Solo podrás renovar cuando la aplicación lo permita, según el período de renovación."
    },
    {
     "tipo": "moviles",
     "nombre": "renovar",
     "medidas": [
      826,
      1470,
      832,
      1464
     ],
     "android": "Sección General de EMi en Android. El número 1 señala el botón «Renovación de demanda», en rojo porque todavía no se puede renovar.",
     "iphone": "Sección General de EMi en iPhone. El número 1 señala el botón «Renovación de demanda», en rojo porque todavía no se puede renovar.",
     "nota": "Capturas oficiales que muestran la opción NO habilitada. No son capturas de una renovación completada."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Cuando «Renovación de demanda» esté habilitado, púlsalo.",
       "detalle": "Lee cualquier mensaje posterior. Si aparece un aviso de confirmación, sigue lo que indica la aplicación oficial."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "El botón no me deja renovar",
       "ayuda": "no-renueva"
      }
     ]
    }
   ],
   "avisos": [
    "Si ves el botón rojo. En estas capturas significa que no se puede renovar todavía. Si hoy te corresponde renovar y no se habilita, consulta la ayuda y contacta con Emprego Galicia. Llama al 012 (desde Galicia) o al 981 900 643 (desde Galicia y el resto de España). Por teléfono también puedes renovar."
   ],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Busca el botón «Renovación de demanda».",
       "detalle": "Está en la sección «General» de EMi, después de «Descargar DARDE»."
      },
      {
       "titulo": "Si hoy te toca renovar, activa el botón."
      },
      {
       "titulo": "Escucha cualquier mensaje que aparezca.",
       "detalle": "Si la aplicación te pide confirmar, sigue lo que indique."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "El botón no me deja renovar",
       "ayuda": "no-renueva"
      }
     ]
    }
   ],
   "avisosCiegos": [
    "Antes de activar el botón. La aplicación indica con un color si ya puedes renovar. No sabemos si tu lector lo anuncia. Para saberlo sin ver, compara el día de hoy con la fecha de próxima renovación que has escuchado en el paso anterior. Si todavía no ha llegado, lo normal es que la aplicación no te deje renovar."
   ],
   "ayudaCiegos": [
    "Si hoy te toca y no te deja. No esperes a otro día. Llama al 012 desde Galicia, o al 981 900 643 desde Galicia o desde el resto de España. Por teléfono también puedes renovar."
   ]
  },
  {
   "id": "comprobar-renovacion",
   "titulo": "Comprueba que se ha renovado",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "No basta con pulsar un botón. Antes de continuar, comprueba el resultado de tu gestión."
    },
    {
     "tipo": "ilustracion",
     "src": "emi-nueva-fecha.webp",
     "ancho": 833,
     "alto": 920,
     "alt": "Dibujo de ejemplo de un documento con el apartado «Fecha de próxima renovación». El hueco para la fecha nueva está resaltado.",
     "titulo": "Comprueba la fecha",
     "texto": "La fecha nueva de tu demanda debe ser la que indique Emprego Galicia después de renovar. No uses la fecha del ejemplo."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Vuelve a comprobar la fecha de próxima renovación.",
       "detalle": "Debe coincidir con la fecha actualizada por el servicio."
      },
      {
       "titulo": "Si el resultado no está claro, no des el trámite por terminado.",
       "detalle": "Comprueba tu nuevo justificante o contacta con Emprego Galicia."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "No sé si se ha renovado",
       "ayuda": "no-renueva"
      }
     ]
    }
   ],
   "avisos": [
    "Ten en cuenta. La guía oficial no publica la pantalla exacta de la confirmación de EMi. Esta imagen es una ayuda para comprender qué comprobar, no una captura del resultado real."
   ],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "No basta con activar el botón. Antes de seguir, comprueba que EMi tiene tu nueva fecha."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "En EMi, busca otra vez «Fecha próxima renovación».",
       "detalle": "Está en la sección «General»."
      },
      {
       "titulo": "Escucha la fecha.",
       "detalle": "Debe ser posterior a la que tenías antes. Si es la misma de antes, puede que la renovación no se haya hecho."
      },
      {
       "titulo": "Guarda la fecha nueva.",
       "detalle": "Es el día en que te tocará volver a renovar."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "No sé si se ha renovado",
       "ayuda": "no-renueva"
      }
     ]
    }
   ],
   "avisosCiegos": [
    "Ten en cuenta. Emprego Galicia no publica qué mensaje da la aplicación al terminar, así que no podemos decirte qué va a leer tu lector. Si no lo tienes claro, no des el trámite por terminado: abre la ayuda o llama a Emprego Galicia."
   ],
   "ayudaCiegos": []
  },
  {
   "id": "descargar-darde",
   "titulo": "Descarga tu tarjeta de demanda (DARDE)",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "El DARDE es el documento de tu demanda de empleo. Después de renovar, guarda una copia actualizada."
    },
    {
     "tipo": "moviles",
     "nombre": "darde",
     "medidas": [
      748,
      1470,
      757,
      1464
     ],
     "android": "Sección General de EMi en Android. El número 1 señala el botón «Descargar DARDE», en el centro de la pantalla.",
     "iphone": "Sección General de EMi en iPhone. El número 1 señala el botón «Descargar DARDE», en el centro de la pantalla."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa «Descargar DARDE».",
       "detalle": "El documento se obtiene en formato PDF. Puede abrirse un visor o aparecer una opción para guardarlo."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo comprobar un PDF",
       "ayuda": "pdf"
      }
     ]
    }
   ],
   "avisos": [
    "Recuerda. El documento se puede descargar incluso si aún no has renovado. Por eso hay que comprobar que contiene la información actualizada."
   ],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "El DARDE es el documento de tu demanda de empleo. Después de renovar, guarda una copia actualizada. Este paso se hace en EMi, en la sección «General»."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Busca «Descargar DARDE».",
       "detalle": "Está después de la fecha de próxima renovación."
      },
      {
       "titulo": "Actívalo y espera.",
       "detalle": "El documento es un archivo PDF. Puede abrirse en otra aplicación, o el móvil puede preguntarte dónde guardarlo."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo comprobar un PDF",
       "ayuda": "pdf"
      }
     ]
    }
   ],
   "avisosCiegos": [
    "Recuerda. El documento se puede descargar aunque no hayas renovado. Tenerlo no demuestra que la renovación esté hecha. En el paso siguiente comprobarás la fecha."
   ],
   "ayudaCiegos": []
  },
  {
   "id": "revisar-darde",
   "titulo": "Abre y revisa el DARDE",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "El documento puede aparecer en otro visor de tu móvil. Su aspecto dependerá del dispositivo."
    },
    {
     "tipo": "ilustracion",
     "src": "emi-darde-pdf.webp",
     "ancho": 806,
     "alto": 890,
     "alt": "Dibujo de ejemplo del DARDE. El apartado «Próxima renovación» está resaltado.",
     "titulo": "Busca la próxima renovación",
     "texto": "El documento oficial incluye datos de la demanda. Busca la fecha que te indique cuándo renovar nuevamente."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Abre el PDF que acabas de descargar.",
       "detalle": "Si no se abre automáticamente, busca el archivo mediante la ayuda."
      },
      {
       "titulo": "Comprueba que la información corresponde a tu demanda actualizada.",
       "detalle": "No compartas el documento: contiene datos personales."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo abrir y revisar un PDF",
       "ayuda": "pdf"
      },
      {
       "texto": "Encontrar el PDF en Android",
       "ayuda": "archivos-android"
      },
      {
       "texto": "Encontrar el PDF en iPhone",
       "ayuda": "archivos-iphone"
      }
     ]
    }
   ],
   "avisos": [
    "Ten en cuenta. No se ha publicado en la guía de EMi un ejemplo de su DARDE final. El dibujo no es un documento oficial y no sirve como justificante."
   ],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "El documento se abre en la aplicación que tenga tu móvil para leer archivos PDF."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Abre el PDF que acabas de descargar.",
       "detalle": "Si no se abre solo, usa la ayuda para encontrarlo en Android o en iPhone."
      },
      {
       "titulo": "Recorre el documento con tu lector y busca la fecha de la próxima renovación."
      },
      {
       "titulo": "Comprueba que es la misma fecha nueva que has escuchado en EMi."
      }
     ]
    },
    {
     "tipo": "parrafo",
     "texto": "No compartas el documento: contiene datos personales."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo abrir y revisar un PDF",
       "ayuda": "pdf"
      },
      {
       "texto": "Encontrar el PDF en Android",
       "ayuda": "archivos-android"
      },
      {
       "texto": "Encontrar el PDF en iPhone",
       "ayuda": "archivos-iphone"
      }
     ]
    }
   ],
   "avisosCiegos": [
    "Si tu lector no lee el documento. No hemos podido comprobar si el DARDE se lee bien con TalkBack o VoiceOver. Si no lo lee, guíate por la fecha que has comprobado dentro de EMi. También puedes confirmarla por teléfono en el 012 o en el 981 900 643."
   ],
   "ayudaCiegos": []
  },
  {
   "id": "guardar",
   "titulo": "Guarda tu justificante",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Conserva el DARDE en un lugar que puedas volver a encontrar."
    },
    {
     "tipo": "ilustracion",
     "src": "emi-guardar.webp",
     "ancho": 495,
     "alto": 993,
     "alt": "Dibujo de un móvil con un archivo PDF, que es el archivo del DARDE.",
     "titulo": "Guárdalo en tu móvil",
     "texto": "El visor puede ofrecer «Guardar», «Descargar» o «Compartir». Los nombres y botones dependen de la aplicación que abra el documento."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Guarda el PDF si el móvil te ofrece esa opción."
      },
      {
       "titulo": "Comprueba que puedes localizarlo de nuevo.",
       "detalle": "Abre las ayudas de Android o iPhone si necesitas acompañamiento."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Guardar y encontrar mi PDF en Android",
       "ayuda": "archivos-android"
      },
      {
       "texto": "Guardar y encontrar mi PDF en iPhone",
       "ayuda": "archivos-iphone"
      }
     ]
    }
   ],
   "avisos": [],
   "ayuda": [],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Conserva el DARDE en un lugar que puedas volver a encontrar."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "En la aplicación donde se ha abierto el PDF, busca una opción para guardarlo.",
       "detalle": "Puede llamarse «Guardar», «Descargar» o «Compartir». Depende de la aplicación que abra el documento."
      },
      {
       "titulo": "Activa esa opción y elige una carpeta que puedas recordar."
      },
      {
       "titulo": "Comprueba que puedes encontrarlo de nuevo.",
       "detalle": "Usa la ayuda de tu móvil para hacerlo paso a paso."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Guardar y encontrar mi PDF en Android",
       "ayuda": "archivos-android"
      },
      {
       "texto": "Guardar y encontrar mi PDF en iPhone",
       "ayuda": "archivos-iphone"
      }
     ]
    }
   ],
   "avisosCiegos": [],
   "ayudaCiegos": []
  }
 ],
 "final": [
  {
   "tipo": "panel",
   "tono": "borde",
   "titulo": "Comprueba que has completado el trámite",
   "texto": "La renovación debe quedar confirmada en EMi, no solo en esta guía."
  },
  {
   "tipo": "comprobaciones",
   "titulo": "Antes de terminar",
   "elementos": [
    "Has comprobado la nueva fecha de renovación.",
    "Has descargado y guardado el DARDE actualizado.",
    "Has anotado cuándo te toca volver a sellar el paro."
   ]
  },
  {
   "tipo": "panel",
   "tono": "atencion",
   "titulo": "Si algo no ha quedado claro",
   "texto": "Vuelve al paso que necesitas repetir o contacta con Emprego Galicia: 012 (desde Galicia) o 981 900 643 (desde Galicia y el resto de España). Recuerda no dejar pasar la fecha que te han indicado."
  },
  {
   "tipo": "botones",
   "elementos": [
    {
     "texto": "Comprobar fechas",
     "destino": "comprobar-fecha"
    },
    {
     "texto": "Volver a descargar el DARDE",
     "destino": "descargar-darde"
    }
   ]
  }
 ],
 "ayudas": {
  "usar-guia": {
   "titulo": "Cómo utilizar esta guía",
   "origen": "preparacion",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Aquí te acompañamos, sin hacer el trámite por ti."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Lee el paso de esta guía.",
       "detalle": "Si utilizas lector de pantalla, sigue las instrucciones adaptadas al dispositivo."
      },
      {
       "titulo": "Haz la acción en EMi.",
       "detalle": "No escribas tus datos personales, contraseñas ni códigos en esta guía."
      },
      {
       "titulo": "Vuelve a la guía y pulsa «Continuar».",
       "detalle": "Si necesitas ayuda, abre la que aparece junto al paso que estás haciendo."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "Puedes repetir el paso",
     "texto": "Usa «Anterior» o vuelve a la pantalla desde la que abriste la ayuda."
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Aquí te acompañamos, sin hacer el trámite por ti."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Escucha el paso de esta guía.",
       "detalle": "En el modo «Con lector de pantalla», las instrucciones no dependen de imágenes."
      },
      {
       "titulo": "Haz la acción en EMi.",
       "detalle": "No escribas tus datos personales, contraseñas ni códigos en esta guía."
      },
      {
       "titulo": "Vuelve a la guía y activa «Continuar».",
       "detalle": "Si necesitas ayuda, abre la que aparece después de las instrucciones de cada paso."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "Puedes repetir el paso",
     "texto": "Usa «Anterior» o vuelve a la pantalla desde la que abriste la ayuda."
    }
   ]
  },
  "android": {
   "titulo": "Descarga EMi en Android",
   "origen": "descargar",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Abre la ficha oficial de EMi Emprego Galicia en Google Play."
    },
    {
     "tipo": "tiendas",
     "qr": true,
     "solo": "android"
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Escanea el código QR o pulsa el enlace.",
       "detalle": "Escanea desde otro dispositivo. Si estás leyendo la guía en el móvil, pulsa el enlace."
      },
      {
       "titulo": "Pulsa «Instalar» o «Actualizar» si ya la tenías.",
       "detalle": "Cuando termine, abre EMi. Si el móvil te pide autenticarte para instalarla, sigue sus instrucciones."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Comprueba el desarrollador",
     "texto": "Debe aparecer Xunta de Galicia. EMi es el nuevo nombre de MOBEM."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo escanear un código QR",
       "ayuda": "qr"
      },
      {
       "texto": "Volver a abrir EMi",
       "destino": "descargar"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "El enlace abre la ficha oficial de EMi Emprego Galicia en Google Play. No necesitas la cámara."
    },
    {
     "tipo": "tiendas",
     "solo": "android"
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Activa el enlace «Abrir EMi en Google Play».",
       "detalle": "Si estás leyendo la guía en otro aparato, abre Google Play en tu móvil y busca «EMi Emprego Galicia»."
      },
      {
       "titulo": "Comprueba que el desarrollador es Xunta de Galicia.",
       "detalle": "Esta aplicación antes se llamaba MOBEM."
      },
      {
       "titulo": "Activa «Instalar», o «Actualizar» si ya la tenías.",
       "detalle": "Si el móvil te pide identificarte para instalarla, sigue sus instrucciones."
      },
      {
       "titulo": "Cuando termine, activa «Abrir»."
      }
     ]
    }
   ]
  },
  "iphone": {
   "titulo": "Descarga EMi en iPhone",
   "origen": "descargar",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Abre la ficha oficial de EMi Emprego Galicia en App Store."
    },
    {
     "tipo": "tiendas",
     "qr": true,
     "solo": "iphone"
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Escanea el código QR o pulsa el enlace.",
       "detalle": "Escanea desde otro dispositivo. Si estás leyendo la guía en el móvil, pulsa el enlace."
      },
      {
       "titulo": "Pulsa «Obtener» o «Actualizar» si ya la tenías.",
       "detalle": "Cuando termine, abre EMi. Si el móvil te pide autenticarte para instalarla, sigue sus instrucciones."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Comprueba el desarrollador",
     "texto": "Debe aparecer Xunta de Galicia. EMi es el nuevo nombre de MOBEM."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo escanear un código QR",
       "ayuda": "qr"
      },
      {
       "texto": "Volver a abrir EMi",
       "destino": "descargar"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "El enlace abre la ficha oficial de EMi Emprego Galicia en App Store. No necesitas la cámara."
    },
    {
     "tipo": "tiendas",
     "solo": "iphone"
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Activa el enlace «Abrir EMi en App Store».",
       "detalle": "Si estás leyendo la guía en otro aparato, abre App Store en tu iPhone y busca «EMi Emprego Galicia»."
      },
      {
       "titulo": "Comprueba que el desarrollador es Xunta de Galicia.",
       "detalle": "Esta aplicación antes se llamaba MOBEM."
      },
      {
       "titulo": "Activa «Obtener», o «Actualizar» si ya la tenías.",
       "detalle": "Si el iPhone te pide identificarte para instalarla, sigue sus instrucciones."
      },
      {
       "titulo": "Cuando termine, activa «Abrir»."
      }
     ]
    }
   ]
  },
  "qr": {
   "titulo": "Cómo escanear un código QR",
   "origen": "descargar",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Un código QR es una imagen que te lleva a un enlace cuando la lees con la cámara del móvil."
    },
    {
     "tipo": "ilustracion",
     "src": "emi-camara.webp",
     "ancho": 575,
     "alto": 875,
     "alt": "Móvil con la aplicación de la cámara abierta. Cuatro esquinas indican dónde debe quedar el código.",
     "titulo": "Usa la cámara del móvil",
     "texto": "Apunta la cámara al QR en la pantalla de otro dispositivo. No necesitas hacer una foto.",
     "pie": "Ejemplo visual. El aspecto de la cámara puede variar."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Abre la aplicación «Cámara» de tu móvil.",
       "detalle": "Busca el icono de la cámara en Android o iPhone."
      },
      {
       "titulo": "Apunta al código QR que está en el otro dispositivo.",
       "detalle": "Mantén el móvil quieto hasta que aparezca un enlace. Pulsa ese enlace."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Si no puedes escanearlo",
     "texto": "No necesitas usar el QR. Vuelve al paso 1 de la guía y pulsa el enlace de Android o iPhone. Si el lector de pantalla está activado, busca el enlace por su nombre."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver a la descarga de EMi",
       "destino": "descargar"
      },
      {
       "texto": "Descargar EMi en Android",
       "ayuda": "android"
      },
      {
       "texto": "Descargar EMi en iPhone",
       "ayuda": "iphone"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Un código QR es una imagen que se lee con la cámara del móvil y te lleva a un enlace. Enfocarlo sin ver puede ser difícil."
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "No necesitas usarlo",
     "texto": "Puedes descargar EMi con un enlace. Abre la ayuda de tu móvil y busca «Abrir EMi en Google Play» o «Abrir EMi en App Store»."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Descargar EMi en Android",
       "ayuda": "android"
      },
      {
       "texto": "Descargar EMi en iPhone",
       "ayuda": "iphone"
      }
     ]
    }
   ]
  },
  "numero-dni": {
   "titulo": "Localiza el número de tu DNI o NIE",
   "origen": "tipo-documento",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Si has seleccionado DNI o NIE para acceder, necesitas el número de identificación."
    },
    {
     "tipo": "ilustracion",
     "src": "emi-numero-documento.webp",
     "ancho": 833,
     "alto": 920,
     "alt": "Dibujo de una tarjeta ficticia. El apartado «Número de identificación» está resaltado.",
     "titulo": "Busca el número de identificación",
     "texto": "El DNI suele constar de ocho cifras y una letra. El NIE suele comenzar por X, Y o Z y finalizar con una letra."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Localiza el número en tu DNI o NIE.",
       "detalle": "No confundas el número de identificación con el número de soporte."
      },
      {
       "titulo": "Escribe los caracteres en «Documento o email».",
       "detalle": "Si has seleccionado correo, escribe el que tienes asociado a tu demanda."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "No uses datos de la imagen",
     "texto": "La ilustración no representa un DNI o NIE real."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver a elegir DNI o NIE",
       "destino": "tipo-documento"
      },
      {
       "texto": "Volver al campo Documento o email",
       "destino": "documento"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Si has elegido DNI o NIE para entrar, necesitas su número con la letra."
    },
    {
     "tipo": "lista",
     "elementos": [
      "**El DNI** suele tener ocho cifras y una letra al final.",
      "**El NIE** suele empezar por X, Y o Z, y termina con otra letra."
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "Si no recuerdas el número",
     "texto": "Está impreso en tu DNI o NIE. Puedes leerlo con una aplicación de lectura de textos que ya uses, o pedírselo a una persona de tu confianza. No lo confundas con el número de soporte, que es otro número de la misma tarjeta."
    },
    {
     "tipo": "parrafo",
     "texto": "Escríbelo solo en el campo «Documento o email» de la aplicación oficial. Si has elegido correo electrónico, escribe el que diste en Emprego Galicia."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver a elegir DNI o NIE",
       "destino": "tipo-documento"
      },
      {
       "texto": "Volver al campo Documento o email",
       "destino": "documento"
      }
     ]
    }
   ]
  },
  "teclado": {
   "titulo": "Cómo escribir usando el teclado del móvil",
   "origen": "documento",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "El teclado aparece normalmente cuando tocas un campo donde puedes escribir."
    },
    {
     "tipo": "ilustracion",
     "src": "emi-teclado.webp",
     "ancho": 495,
     "alto": 993,
     "alt": "Dibujo de un móvil con un campo de texto y, debajo, un teclado con números, la tecla «ABC» y la tecla de borrar.",
     "titulo": "Toca una tecla",
     "texto": "Si necesitas escribir letras, busca la opción que cambia el teclado a letras. Para borrar, busca la tecla de retroceso."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa dentro del campo de texto."
      },
      {
       "titulo": "Escribe lo que se te pide utilizando el teclado.",
       "detalle": "Si te equivocas, usa la tecla de borrar."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Con tu contraseña",
     "texto": "Comprueba las mayúsculas y minúsculas y evita que otras personas vean lo que escribes."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver al DNI o NIE",
       "destino": "documento"
      },
      {
       "texto": "Volver a la contraseña",
       "destino": "contrasena"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "El teclado se abre cuando activas un campo donde se puede escribir."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Activa el campo donde quieres escribir.",
       "detalle": "Tu lector debería avisarte de que el teclado se ha abierto o de que puedes escribir."
      },
      {
       "titulo": "Pasa el dedo por el teclado hasta escuchar la letra o el número que buscas."
      },
      {
       "titulo": "Escribe ese carácter como lo haces normalmente con tu lector.",
       "detalle": "En unos móviles basta con levantar el dedo. En otros hay que tocar dos veces seguidas."
      },
      {
       "titulo": "Si te equivocas, busca la tecla de borrar.",
       "detalle": "Puede llamarse «Borrar», «Eliminar» o «Retroceso»."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "También puedes dictar",
     "texto": "Puedes usar el dictado del teclado para el DNI o NIE, o para el correo. No dictes la contraseña si hay otras personas cerca."
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Con tu contraseña",
     "texto": "Ten cuidado con las mayúsculas y las minúsculas. Usa auriculares si hay gente cerca."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver al DNI o NIE",
       "destino": "documento"
      },
      {
       "texto": "Volver a la contraseña",
       "destino": "contrasena"
      }
     ]
    }
   ]
  },
  "contrasena": {
   "titulo": "¿Has olvidado tu contraseña?",
   "origen": "contrasena",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Puedes iniciar la recuperación desde la pantalla de acceso oficial."
    },
    {
     "tipo": "moviles",
     "nombre": "olvidada",
     "medidas": [
      797,
      1469,
      804,
      1464
     ],
     "android": "Acceso a la Oficina Virtual en Android. El número 1 señala el enlace «¿Ha olvidado su contraseña?», debajo del botón «Acceder».",
     "iphone": "Acceso a la Oficina Virtual en iPhone. El número 1 señala el enlace «¿Ha olvidado su contraseña?», debajo del botón «Acceder»."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa «¿Ha olvidado su contraseña?»."
      },
      {
       "titulo": "Sigue las instrucciones oficiales de recuperación.",
       "detalle": "Necesitarás acceso al correo electrónico asociado a tu demanda de empleo."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "Si no puedes acceder al correo",
     "texto": "No intentes crear otra cuenta EMi como sustitución. Contacta con Emprego Galicia o tu oficina. Las pantallas exactas de recuperación no están publicadas en la guía de EMi."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "No puedo recuperar la contraseña",
       "ayuda": "acceso"
      },
      {
       "texto": "Volver a la contraseña",
       "destino": "contrasena"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Puedes pedir una contraseña nueva desde la pantalla de EMi donde se escriben los datos de acceso."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Busca «¿Ha olvidado su contraseña?» y actívalo.",
       "detalle": "Viene después del botón «Acceder»."
      },
      {
       "titulo": "Escucha y sigue las instrucciones de la aplicación.",
       "detalle": "Necesitas poder abrir el correo electrónico que diste en Emprego Galicia."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "Si no puedes abrir ese correo",
     "texto": "No crees otra cuenta de EMi, porque no sirve para gestionar tu demanda. Llama al 012 o al 981 900 643, o contacta con tu oficina de empleo. Emprego Galicia no publica cómo son las pantallas de recuperación, por eso no podemos describírtelas."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "No puedo recuperar la contraseña",
       "ayuda": "acceso"
      },
      {
       "texto": "Volver a la contraseña",
       "destino": "contrasena"
      }
     ]
    }
   ]
  },
  "acceso": {
   "titulo": "No puedo acceder a EMi",
   "origen": "acceder",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Si te muestra un error o no recuerdas tus credenciales, no pierdas tiempo probando contraseñas al azar."
    },
    {
     "tipo": "moviles",
     "nombre": "problemas",
     "medidas": [
      769,
      1409,
      775,
      1404
     ],
     "android": "Acceso a la Oficina Virtual en Android. El número 1 señala el enlace «¿Tienes problemas para acceder?».",
     "iphone": "Acceso a la Oficina Virtual en iPhone. El número 1 señala el enlace «¿Tienes problemas para acceder?»."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa «¿Tienes problemas para acceder?».",
       "detalle": "Lee las indicaciones del servicio oficial."
      },
      {
       "titulo": "Si no se resuelve, contacta con Emprego Galicia o tu oficina de empleo.",
       "detalle": "Puedes llamar al 012 (desde Galicia) o al 981 900 643 (desde Galicia y el resto de España)."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Si hoy tienes que renovar",
     "texto": "Contacta lo antes posible. No esperes a que termine el plazo. Esta guía no renueva tu demanda."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Recuperar mi contraseña",
       "ayuda": "contrasena"
      },
      {
       "texto": "Volver a Acceder",
       "destino": "acceder"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Si hoy tienes que renovar",
     "texto": "Llama lo antes posible al 012 desde Galicia, o al 981 900 643 desde Galicia o desde el resto de España. Por teléfono también puedes renovar. Ten contigo tu DARDE. Esta guía no renueva tu demanda."
    },
    {
     "tipo": "encabezado",
     "texto": "Si tienes tiempo para resolverlo"
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "En la pantalla de acceso de EMi, busca «¿Tienes problemas para acceder?» y actívalo.",
       "detalle": "Viene después de «¿Ha olvidado su contraseña?»."
      },
      {
       "titulo": "Escucha las indicaciones del servicio oficial."
      },
      {
       "titulo": "Si no se resuelve, llama a los teléfonos anteriores o a tu oficina de empleo."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "Para poder entrar",
     "lista": [
      "Tienes que estar o haber estado inscrito en Emprego Galicia.",
      "Tu oficina de empleo debe tener tu correo electrónico, aunque entres con tu DNI o NIE."
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Recuperar mi contraseña",
       "ayuda": "contrasena"
      },
      {
       "texto": "Volver a Acceder",
       "destino": "acceder"
      }
     ]
    }
   ]
  },
  "codigo": {
   "titulo": "Si aparece una comprobación adicional",
   "origen": "acceder",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "La documentación oficial del acceso a EMi muestra el formulario de credenciales, pero no un paso fijo por SMS. Puede haber pantallas adicionales según la sesión."
    },
    {
     "tipo": "ilustracion",
     "src": "emi-codigo.webp",
     "ancho": 478,
     "alto": 959,
     "alt": "Dibujo de un móvil con la palabra «Código» y el texto «Solo si la aplicación oficial lo solicita».",
     "titulo": "Comprueba el mensaje",
     "texto": "Lee si te indica que ha enviado un código por SMS o por correo. Busca el mensaje en el canal que indique."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Lee de dónde procede el código y para qué lo solicita."
      },
      {
       "titulo": "Introduce el código únicamente en el servicio oficial si te lo pide.",
       "detalle": "Si no puedes hacerlo, contacta con Emprego Galicia."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Importante",
     "texto": "Nunca facilites a otra persona códigos de acceso. La ilustración no reproduce una pantalla oficial."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver a Acceder",
       "destino": "acceder"
      },
      {
       "texto": "No puedo continuar",
       "ayuda": "acceso"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "La explicación oficial de EMi no incluye este paso, pero puede aparecer alguna vez."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Escucha el mensaje completo.",
       "detalle": "Comprueba si dice que ha enviado un código, y si lo ha enviado por SMS o por correo."
      },
      {
       "titulo": "Abre el SMS o el correo y escucha el código."
      },
      {
       "titulo": "Vuelve a EMi y escribe el código en el campo que te lo pide.",
       "detalle": "No lo escribas en esta guía."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Importante",
     "texto": "No le digas a nadie un código de acceso, aunque te llame y diga que es de Emprego Galicia. Si recibes un código que no has pedido, no lo uses."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver a Acceder",
       "destino": "acceder"
      },
      {
       "texto": "No puedo continuar",
       "ayuda": "acceso"
      }
     ]
    }
   ]
  },
  "no-renueva": {
   "titulo": "No me deja renovar o no sé si se ha renovado",
   "origen": "comprobar-fecha",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Comprueba el estado de tu demanda y la próxima fecha de renovación."
    },
    {
     "tipo": "moviles",
     "nombre": "no-renueva",
     "medidas": [
      797,
      1412,
      804,
      1406
     ],
     "android": "Sección General de EMi en Android. El número 1 señala el botón «Renovación de demanda», en rojo.",
     "iphone": "Sección General de EMi en iPhone. El número 1 señala el botón «Renovación de demanda», en rojo."
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "¿Qué significa?",
     "texto": "El ejemplo de botón rojo está fuera del período habilitado. Si hoy es la fecha que te corresponde o la demanda no está de alta, contacta con la oficina. Si ya pulsaste renovar, comprueba si aparece una nueva fecha."
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Si necesitas contactar",
     "texto": "Emprego Galicia indica como teléfonos 012 (desde Galicia) y 981 900 643 (desde Galicia y el resto de España). No supongas que un PDF descargado antes de renovar confirma la renovación."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver a comprobar la fecha",
       "destino": "comprobar-fecha"
      },
      {
       "texto": "Comprobar el resultado",
       "destino": "comprobar-renovacion"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "encabezado",
     "texto": "Si no te deja renovar"
    },
    {
     "tipo": "lista",
     "elementos": [
      "**Si todavía no ha llegado tu fecha**, espera a ese día. La aplicación solo deja renovar en tu período de renovación.",
      "**Si hoy es tu fecha**, llama lo antes posible. Por teléfono también puedes renovar.",
      "**Si tu situación administrativa no dice «Alta»**, contacta con tu oficina de empleo."
     ]
    },
    {
     "tipo": "encabezado",
     "texto": "Si no sabes si se ha renovado"
    },
    {
     "tipo": "parrafo",
     "texto": "Busca «Fecha próxima renovación» en la sección «General» de EMi. Si la fecha es posterior a la que tenías, la aplicación tiene tu nueva fecha. Si es la misma, pregunta en Emprego Galicia. Tener el PDF descargado no demuestra que hayas renovado."
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Teléfonos de Emprego Galicia",
     "texto": "Llama al 012 desde Galicia, o al 981 900 643 desde Galicia o desde el resto de España. Ten contigo tu DARDE."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver a comprobar la fecha",
       "destino": "comprobar-fecha"
      },
      {
       "texto": "Comprobar el resultado",
       "destino": "comprobar-renovacion"
      }
     ]
    }
   ]
  },
  "pdf": {
   "titulo": "Cómo abrir y comprobar un PDF",
   "origen": "revisar-darde",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Un PDF es un archivo que permite consultar un documento. El DARDE se descarga en ese formato."
    },
    {
     "tipo": "ilustracion",
     "src": "emi-pdf.webp",
     "ancho": 833,
     "alto": 920,
     "alt": "Dibujo de ejemplo del DARDE. El apartado «Próxima renovación» está resaltado.",
     "titulo": "Mira el documento",
     "texto": "No confíes únicamente en el nombre del archivo. Abre el documento y comprueba la información de tu demanda."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa sobre el archivo PDF para abrirlo.",
       "detalle": "Si aparece una lista de aplicaciones, elige un visor de documentos que ya uses."
      },
      {
       "titulo": "Busca la fecha de próxima renovación y comprueba que es la que te indica Emprego Galicia.",
       "detalle": "Si no la encuentras o el documento no se lee bien, pide ayuda a la oficina."
      }
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Encontrar el PDF en Android",
       "ayuda": "archivos-android"
      },
      {
       "texto": "Encontrar el PDF en iPhone",
       "ayuda": "archivos-iphone"
      },
      {
       "texto": "Volver a revisar el DARDE",
       "destino": "revisar-darde"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Un PDF es un archivo que contiene un documento. El DARDE se descarga en ese formato."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Busca el archivo PDF y actívalo.",
       "detalle": "Si aparece una lista de aplicaciones, elige una que ya uses para leer documentos."
      },
      {
       "titulo": "Recorre el documento desde el principio con tu lector."
      },
      {
       "titulo": "Busca la fecha de próxima renovación.",
       "detalle": "Comprueba que es la misma que dice EMi."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "Si tu lector no lee nada",
     "texto": "Prueba a abrirlo con otra aplicación. Si tampoco funciona, usa la fecha que dice EMi o confírmala por teléfono en el 012 o en el 981 900 643."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Encontrar el PDF en Android",
       "ayuda": "archivos-android"
      },
      {
       "texto": "Encontrar el PDF en iPhone",
       "ayuda": "archivos-iphone"
      },
      {
       "texto": "Volver a revisar el DARDE",
       "destino": "revisar-darde"
      }
     ]
    }
   ]
  },
  "archivos-android": {
   "titulo": "Encuentra el DARDE en Android",
   "origen": "guardar",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "El nombre de la aplicación de archivos puede cambiar según la marca de tu móvil."
    },
    {
     "tipo": "ilustracion",
     "src": "emi-archivos-android.webp",
     "ancho": 495,
     "alto": 993,
     "alt": "Dibujo de un móvil Android con la aplicación «Archivos». También puede llamarse «Mis archivos» o «Files».",
     "titulo": "Busca Descargas",
     "texto": "La carpeta Descargas suele contener los archivos que has bajado de Internet o de aplicaciones."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Abre la aplicación «Archivos», «Files» o «Mis archivos»."
      },
      {
       "titulo": "Entra en «Descargas» o busca DARDE.",
       "detalle": "Pulsa en el archivo PDF para comprobarlo. Si no aparece, vuelve al visor y busca una opción para guardarlo."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Si no lo encuentras",
     "texto": "Vuelve a EMi y pulsa «Descargar DARDE» cuando hayas comprobado la renovación. Evita compartir datos personales por aplicaciones que no conozcas."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo revisar el PDF",
       "ayuda": "pdf"
      },
      {
       "texto": "Volver a guardar el justificante",
       "destino": "guardar"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "La aplicación donde se guardan los archivos puede tener distinto nombre según la marca de tu móvil."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Abre la aplicación de archivos.",
       "detalle": "Puede llamarse «Archivos», «Files» o «Mis archivos»."
      },
      {
       "titulo": "Busca la carpeta «Descargas» y ábrela.",
       "detalle": "También puedes usar el buscador de la aplicación y escribir DARDE."
      },
      {
       "titulo": "Recorre la lista hasta encontrar el archivo y actívalo para abrirlo.",
       "detalle": "Los archivos más recientes suelen estar al principio."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Si no lo encuentras",
     "texto": "Vuelve a EMi y activa otra vez «Descargar DARDE», cuando ya hayas comprobado la renovación."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo revisar el PDF",
       "ayuda": "pdf"
      },
      {
       "texto": "Volver a guardar el justificante",
       "destino": "guardar"
      }
     ]
    }
   ]
  },
  "archivos-iphone": {
   "titulo": "Encuentra el DARDE en iPhone",
   "origen": "guardar",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Puedes utilizar la aplicación Archivos para conservar el justificante."
    },
    {
     "tipo": "ilustracion",
     "src": "emi-archivos-iphone.webp",
     "ancho": 500,
     "alto": 989,
     "alt": "Dibujo de un iPhone con la aplicación «Archivos» y el texto «Busca la carpeta donde guardaste el documento».",
     "titulo": "Guardar en Archivos",
     "texto": "Si el PDF se abre en un visor, busca la opción Compartir y, si aparece, Guardar en Archivos."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Si el visor ofrece «Guardar en Archivos», elige una carpeta que puedas recordar."
      },
      {
       "titulo": "Abre «Archivos» y localiza el documento.",
       "detalle": "Puedes buscar por el nombre DARDE si aparece en el nombre del archivo."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Si tu iPhone muestra opciones distintas",
     "texto": "La apariencia del visor depende de la versión y de la aplicación que abra el PDF."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo revisar el PDF",
       "ayuda": "pdf"
      },
      {
       "texto": "Volver a guardar el justificante",
       "destino": "guardar"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Puedes guardar el justificante en la aplicación «Archivos», que ya viene en el iPhone."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Con el PDF abierto, busca el botón «Compartir» y actívalo."
      },
      {
       "titulo": "Busca «Guardar en Archivos» y actívalo.",
       "detalle": "Si no aparece, la aplicación donde se ha abierto el PDF puede tener otra opción para guardar."
      },
      {
       "titulo": "Elige una carpeta que puedas recordar y activa «Guardar»."
      },
      {
       "titulo": "Para volver a encontrarlo, abre la aplicación «Archivos».",
       "detalle": "Puedes usar su buscador y escribir DARDE."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "Si tu iPhone dice otra cosa",
     "texto": "Los nombres dependen de la versión de tu iPhone y de la aplicación que abra el PDF."
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Cómo revisar el PDF",
       "ayuda": "pdf"
      },
      {
       "texto": "Volver a guardar el justificante",
       "destino": "guardar"
      }
     ]
    }
   ]
  },
  "gallego": {
   "titulo": "Si EMi aparece en gallego",
   "origen": "tu-demanda",
   "visual": [
    {
     "tipo": "parrafo",
     "texto": "Puedes consultar la opción de idioma desde el menú de la aplicación."
    },
    {
     "tipo": "moviles",
     "nombre": "idioma",
     "medidas": [
      826,
      1529,
      832,
      1523
     ],
     "android": "Menú principal de EMi en Android. El número 1 señala el botón de tres líneas, arriba a la derecha.",
     "iphone": "Menú principal de EMi en iPhone. El número 1 señala el botón de tres líneas, arriba a la derecha."
    },
    {
     "tipo": "pasos",
     "estilo": "pasos-captura",
     "elementos": [
      {
       "titulo": "Pulsa el menú de tres líneas."
      },
      {
       "titulo": "Busca «Cambiar idioma» y elige castellano si lo prefieres.",
       "detalle": "Los textos pueden variar según la versión."
      }
     ]
    },
    {
     "tipo": "equivalencias",
     "titulo": "Equivalencias útiles",
     "elementos": [
      [
       "A túa demanda de emprego",
       "Tu demanda de empleo"
      ],
      [
       "Renovación da demanda",
       "Renovación de la demanda"
      ]
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver al menú de inicio",
       "destino": "tu-demanda"
      }
     ]
    }
   ],
   "ciegos": [
    {
     "tipo": "parrafo",
     "texto": "Puedes cambiar el idioma desde el menú de la aplicación."
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "En EMi, busca el botón que abre el menú de la aplicación.",
       "detalle": "Suele ser uno de los primeros elementos de la pantalla. No sabemos qué nombre le da tu lector: puede decir «Menú» o decir solo «Botón»."
      },
      {
       "titulo": "Activa ese botón y busca «Cambiar idioma»."
      },
      {
       "titulo": "Elige castellano, si lo prefieres."
      }
     ]
    },
    {
     "tipo": "equivalencias",
     "titulo": "Equivalencias útiles",
     "elementos": [
      [
       "A túa demanda de emprego",
       "Tu demanda de empleo"
      ],
      [
       "Renovación da demanda",
       "Renovación de la demanda"
      ]
     ]
    },
    {
     "tipo": "botones",
     "elementos": [
      {
       "texto": "Volver al menú de inicio",
       "destino": "tu-demanda"
      }
     ]
    }
   ]
  },
  "lector": {
   "titulo": "Cómo utilizar un lector de pantalla",
   "origen": "preparacion",
   "visual": [
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "¿Qué es un lector de pantalla?",
     "texto": "Es una función del móvil o del ordenador que lee en voz alta lo que hay en la pantalla. Sirve para manejarlo sin ver. En Android se llama TalkBack y en iPhone se llama VoiceOver."
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Antes de activarlo",
     "texto": "Cambia la forma de usar el móvil: al tocar una vez, el móvil lee. Para pulsar, hay que tocar dos veces seguidas. Lee primero cómo se desactiva."
    },
    {
     "tipo": "encabezado",
     "texto": "TalkBack, en móviles Android"
    },
    {
     "tipo": "lista",
     "elementos": [
      "**Para activarlo:** abre «Ajustes», entra en «Accesibilidad» y después en «TalkBack». En algunos móviles puede tener otro nombre.",
      "**Para desactivarlo:** mantén pulsados a la vez los dos botones de volumen durante unos segundos, si ese atajo está activado. También puedes volver a «Ajustes»."
     ]
    },
    {
     "tipo": "encabezado",
     "texto": "VoiceOver, en iPhone"
    },
    {
     "tipo": "lista",
     "elementos": [
      "**Para activarlo:** abre «Ajustes», entra en «Accesibilidad» y después en «VoiceOver». También puedes decirle a Siri «Activa VoiceOver».",
      "**Para desactivarlo:** dile a Siri «Desactiva VoiceOver» o vuelve a «Ajustes»."
     ]
    },
    {
     "tipo": "encabezado",
     "texto": "Los gestos principales, en los dos"
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Para ir a lo siguiente, desliza un dedo hacia la derecha."
      },
      {
       "titulo": "Para volver a lo anterior, desliza un dedo hacia la izquierda."
      },
      {
       "titulo": "Para pulsar un botón, toca dos veces seguidas la pantalla.",
       "detalle": "Se activa lo último que ha leído el móvil."
      },
      {
       "titulo": "Para escuchar algo concreto, tócalo una vez."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "En un ordenador con Windows",
     "texto": "El lector que viene incluido se llama Narrador. Se activa y se desactiva pulsando a la vez las teclas Windows, Control e Intro."
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Importante",
     "texto": "La accesibilidad de EMi y de los visores de PDF todavía debe comprobarse en dispositivos reales con TalkBack y VoiceOver."
    }
   ],
   "ciegos": [
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "¿Qué es un lector de pantalla?",
     "texto": "Es una función del móvil o del ordenador que lee en voz alta lo que hay en la pantalla. Sirve para manejarlo sin ver. En Android se llama TalkBack y en iPhone se llama VoiceOver."
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Antes de activarlo",
     "texto": "Cambia la forma de usar el móvil: al tocar una vez, el móvil lee. Para pulsar, hay que tocar dos veces seguidas. Lee primero cómo se desactiva."
    },
    {
     "tipo": "encabezado",
     "texto": "TalkBack, en móviles Android"
    },
    {
     "tipo": "lista",
     "elementos": [
      "**Para activarlo:** abre «Ajustes», entra en «Accesibilidad» y después en «TalkBack». En algunos móviles puede tener otro nombre.",
      "**Para desactivarlo:** mantén pulsados a la vez los dos botones de volumen durante unos segundos, si ese atajo está activado. También puedes volver a «Ajustes»."
     ]
    },
    {
     "tipo": "encabezado",
     "texto": "VoiceOver, en iPhone"
    },
    {
     "tipo": "lista",
     "elementos": [
      "**Para activarlo:** abre «Ajustes», entra en «Accesibilidad» y después en «VoiceOver». También puedes decirle a Siri «Activa VoiceOver».",
      "**Para desactivarlo:** dile a Siri «Desactiva VoiceOver» o vuelve a «Ajustes»."
     ]
    },
    {
     "tipo": "encabezado",
     "texto": "Los gestos principales, en los dos"
    },
    {
     "tipo": "pasos",
     "elementos": [
      {
       "titulo": "Para ir a lo siguiente, desliza un dedo hacia la derecha."
      },
      {
       "titulo": "Para volver a lo anterior, desliza un dedo hacia la izquierda."
      },
      {
       "titulo": "Para pulsar un botón, toca dos veces seguidas la pantalla.",
       "detalle": "Se activa lo último que ha leído el móvil."
      },
      {
       "titulo": "Para escuchar algo concreto, tócalo una vez."
      }
     ]
    },
    {
     "tipo": "panel",
     "tono": "info",
     "titulo": "En un ordenador con Windows",
     "texto": "El lector que viene incluido se llama Narrador. Se activa y se desactiva pulsando a la vez las teclas Windows, Control e Intro."
    },
    {
     "tipo": "panel",
     "tono": "atencion",
     "titulo": "Importante",
     "texto": "La accesibilidad de EMi y de los visores de PDF todavía debe comprobarse en dispositivos reales con TalkBack y VoiceOver."
    }
   ]
  }
 }
};
