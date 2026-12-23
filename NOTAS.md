# NOTAS DEL PROYECTO — «El derecho a poder hacerlo solo»

Lee este archivo entero antes de tocar nada. Resume lo decidido hasta ahora para poder continuar en un chat nuevo.

## Qué es
Web app demo con guías paso a paso para hacer trámites en España. Pensada para personas mayores, con discapacidad visual, ciegas y con poco manejo de tecnología. La guía te acompaña y la persona realiza el trámite: la app no pide ni guarda datos personales.

Guías (v2.5): **Consultar la vida laboral, vía SMS** (22 pasos; texto tomado de `por-agregar/`, ahora se edita en su `.js`) y **Registrarse en Cl@ve (registro básico por videoidentificación, Agencia Tributaria)**, 24 pasos. Su fuente es un PDF de revisión (`Registro_Clave_accesible.pdf`), que ya no hace falta subir salvo que se vaya a revisar el contenido de los pasos.

## Reglas de trabajo con Claude
- No generar nada hasta que yo lo apruebe: primero explicar el plan, luego construir.
- Cambios puntuales: modificar solo los archivos afectados, sin reescribir todo.
- Al terminar: actualizar este archivo y devolver el ZIP completo.
- Responder en español.
- En todas las guías, «Ayuda» va siempre abierta y los avisos de seguridad van en `avisos`, nunca dentro de `ayuda`.
- Registrar cada lote en `NOTAS.md`, `cambios.md` y `decisiones.md`.
- No cambiar el contenido de los pasos de la guía (`guias/`) salvo que se pida expresamente.
- Las pruebas con lectores de pantalla y navegadores las hace el propietario; no pasar herramientas automáticas de accesibilidad.

## Estructura
- `index.html`: esqueleto, cabecera, menú inferior (Inicio, Acerca de, Contacto, Opciones) y región `aria-live`.
- `app.js`: toda la lógica (rutas por `#hash`, portada, paso, páginas, modos, conversión de «Cl@ve» para lector).
- `styles.css`: estilos. Fuente Atkinson Hyperlegible, botones grandes, foco muy visible.
- `paginas.js`: páginas que no son guías (`inicio`, `acerca`, `contacto`, `opciones`, `clave-alternativas`). Es HTML escrito a mano.
- `guias/indice.js`: lista de guías de la página de inicio. Sin `id` sale como «Próximamente».
- `guias/clave-registro.js` y `guias/vida-laboral-sms.js`: datos de cada guía.

Rutas: `#inicio`, `#clave-registro` (portada), `#clave-registro/paso-N`, `#clave-registro/fin`, `#clave-alternativas`, `#vida-laboral` (selección de método), `#vida-laboral-sms`.

## Modelo de datos de una guía
Objeto en `window.GUIAS[id]` con: `titulo`, `subtitulo`, `intro`, `oficial` (URL oficial), `alternativas` (ruta de la página de alternativas), `requisitos[]`, `avisos[]` (`{titulo, texto[]}`), `nota` y `pasos[]`.

Campos opcionales de la guía (v2.5): `volver` (`{href, texto}`, enlace de la portada) y `extra[]` (párrafos bajo los requisitos). `alternativas` y `nota` son opcionales.

Cada paso:
- `sinImagen` (true): no muestra imagen ni marcador.
- `id` (`p1`…`p24`), `titulo`.
- `visual`: texto del modo visual (habla de círculos y botones).
- `ciegos`: texto del modo lector de pantalla (sin círculos, con «activa», «campo de edición»…).
- `ayuda`: explicación de términos; siempre abierta.
- `avisos[]`: avisos de seguridad; se ven siempre.
- `variacion`: frases tipo «puede variar según la versión»; salen en «Mi pantalla es diferente».
- `alt`, y `imagen` (opcional: si existe se muestra la imagen en lugar del marcador).
- `alternativa` (true): muestra el recuadro «Otras formas de registrarte en Cl@ve» (pasos 1, 3, 7, 11, 12, 16, 19, 20, 21, 22).
- `condicional` (true): etiqueta «Este paso solo aparece a veces» (pasos 5, 14, 15, 16, 17, 18, 20).
- `saltarA` (id de otro paso): botón «No me ha aparecido» (14 → p17, 17 → p19). Los saltos usan ids, no números.

Los textos salieron del PDF por un script de un solo uso, que no está en el ZIP. Desde ahora se editan a mano en `clave-registro.js`. El reparto entre `avisos` y `ayuda` lo hizo ese script por frases y puede estar mal en algún paso.

## Pendiente
No hacer nada con esta lista aún. Leer para tener contexto.
1. Imágenes reales de cada paso (campo `imagen`, con `alt` y, si se quiere, leyenda de los círculos).
2. Completar y revisar con fuentes oficiales la página de alternativas.
3. Probar en navegadores y móviles reales, y con TalkBack, VoiceOver, NVDA y JAWS. Hasta ahora solo se ha comprobado que el código no tiene errores de sintaxis y que los 24 pasos cargan.
4. Revisar el reparto de `avisos` y `ayuda` paso a paso.
5. Rellenar `Acerca de`, `Contacto` y `Opciones` (hoy son texto de ejemplo) y añadir las demás guías del índice.
6. Funciones sin hacer: «Ampliar imagen» (se quitó hasta que haya imágenes reales).

## Trámites con varios métodos
Cada método es una guía independiente. El índice enlaza a una página de selección en `paginas.js` (con `enInicio: true`), y la guía usa `volver` para regresar a ella.

## Cómo añadir una guía nueva
1. Crear `guias/<id>.js` con el mismo formato que `clave-registro.js` y cargarlo con un `<script>` en `index.html` antes de `app.js`.
2. Añadir `{ id, titulo, desc }` en `guias/indice.js`.
3. Si tiene alternativas sin cámara, crear su página en `paginas.js` y poner su ruta en `alternativas`.
## Bugs conocidos, problemas por solucionar y cambios por realizar
- Al inicio de una guía, el botón “Empezar” después de “Cómo quieres que te acompañemos” debe decir “Empezar esta guía” en lectores de pantalla. Puede continuar diciendo “Empezar” en texto. Confirma que esto tiene sentido y pregunta lo que necesites antes de aplicar cambios.
- En ocasiones al navegar una página con tab, cuando el foco pasa a algun botón o por ejemplo a la selección de radio buttons al inicio de una guía para seleccionar si quiero modo “Con imágenes y guía” o “Con lector de pantalla”, luego ya no puedo leer el contenido de la página con las flechas up and down. No hagas nada al respecto aún. Explica si tienes una idea de por qué esto ocurre y de si puede solucionarse. Tengo poca experiencia utilizando lectores de pantalla, por lo que un usuario con experiencia podría no tener este problema.
- Los botones de “Volver” y “Continuar” fixed al fondo de la página generan problemas de navegación. Deben estar dentro del contenido para poder navegar con el teclado. En el modo lector de pantalla, deben estar uno sobre el otro para ser navegados con teclado. ¿Queda claro? Pregunta lo que necesites para confirmar.
- Se necesita un botón para salir de la guía en cualquier paso y que regrese a la portada de la guía. Pregunta lo que necesites antes de proceder.

### Aplazados a propósito (no tocar hasta que se decida):
- **Nombre del botón de salto:** permitir que cada guía lo defina (p. ej. «No me corresponde: saltar este paso»). Hoy es «No me ha aparecido».
- **Último paso de vida laboral:** tres botones (conseguido, necesito ayuda, solo practicando). Hoy hay un texto provisional con «Terminar» y «Volver».
- **Portada de vida laboral:** falta la nota final y los avisos.
- **Cl@ve como selección de método:** adaptar «Otras formas de registrarte» al mismo esquema.
- **Métodos pendientes de vida laboral:** sustituir los tres marcadores.
- **Verificar con fuentes oficiales** la guía de vida laboral (teléfono 91 541 02 91 y pantallas de la web).
- Asegurarse de que todos los enlaces tengan un atributo aria-label que indique hacia donde van y si abren en una nueva pestaña, por ejemplo: aria-label="Ir al sitio oficial de la Agencia Tributaria (abre una nueva pestaña)“. Tengo una pregunta respecto a este punto. El lector de pantalla lee el aria-label?
- **Flechas y botones en la misma fila (Orca, Linux Mint):** en «Mi pantalla es diferente» / «Cambiar al lector de pantalla» y en «Volver» / «Continuar», con las flechas arriba/abajo el cursor del lector llega al primer botón pero no al segundo; solo se llega con Tab. Hipótesis (sin confirmar): los dos botones comparten línea visual (fila flex: `.row` y `.bar div`), y el lector los trata como una sola línea. Las flechas no mueven el foco por diseño y no se debe forzar con JavaScript (roving tabindex o manejadores de teclas), porque chocaría con el modo exploración de los lectores. Posible solución: que cada botón ocupe su propia línea (apilados siempre, o solo en modo lector). **Decisión: no cambiar hasta probar en otros navegadores y lectores de pantalla.**
- **Firefox, modo responsive:** se pierden los botones «Volver» y «Continuar» anclados abajo (`.bar`, `position:fixed`). No ocurre en Chrome. Sin diagnosticar.
- **Anuncio doble:** al cambiar de paso se enfoca el título y además se actualiza la región `aria-live`. Confirmar al probar con lector de pantalla.
- **Guías «Próximamente»:** son enlaces `href="#"` con `aria-disabled`. Valorar convertirlas en texto simple.
- Otras ideas sin decidir: no mover el foco ni anunciar en la primera carga de la página.

Pendiente de comprobar con pruebas manuales:
- «Cl@ve» se lee como «Clave» en lectores de pantalla.
- Navegación completa con teclado y con lector de pantalla (ver lista de pruebas más abajo).

## Pruebas manuales pendientes (las hace el propietario)
Con NVDA y JAWS (Windows), VoiceOver (macOS e iOS) y TalkBack (Android):
1. Al cargar la página y al cambiar de paso, ¿qué se anuncia y cuántas veces? (anuncio doble)
2. «Cl@ve» suena «Clave» en títulos, textos, enlaces, botones y en el título de la pestaña (este último se espera «Cl@ve»).
3. Portada: se oye todo el contenido antes de llegar a «Empezar»; los radios dicen solo su título y la descripción aparte.
4. Con Tab y Mayús+Tab: orden lógico en portada y en pasos, foco siempre visible, nada queda tapado por la barra inferior (probar también con zoom 200 % y 400 %).
5. «Saltar al contenido» (Tab desde el principio, Intro): el foco va al contenido y la ruta no cambia.
6. «Mi pantalla es diferente» (y «Ayuda» en modo visual): se anuncia «expandido» o «contraído» y el contenido se lee. En modo lector, «Ayuda» se lee como encabezado seguido de su texto, sin pulsar nada.
7. Cambiar de modo en un paso: se anuncia y el foco va al título.
8. Teclado solo: completar los 24 pasos, el salto «No me ha aparecido» (pasos 14 y 17) «Terminar» y los dos botones de la pantalla final.
9. Móvil: gestos del lector sobre la barra inferior; «Volver» y «Continuar» alcanzables.
10. «·» no se lee como «punto central» en el subtítulo, el índice y el pie de imagen (debe oírse una coma). Comprobar qué hace cada lector con el «·» del título de la pestaña.
11. «Cl@ve» se ve en la misma línea y con el mismo tamaño en la lista de guías y en el resto de textos.
12. Filas de dos botones («Mi pantalla es diferente» / «Cambiar…», «Volver» / «Continuar»): probar la navegación con flechas en varios lectores y navegadores antes de decidir si se apilan (ver «Aplazados»).
