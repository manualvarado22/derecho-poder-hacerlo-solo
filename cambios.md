## Cambios del lote v2.2 (sobre v2.1)
Solo se tocaron `app.js`, `styles.css` y `NOTAS.md`. El contenido de `guias/`, `paginas.js` e `index.html` es idéntico al de v2.1.
1. Eliminado «Escuchar este paso» (Escuchar, Pausar, «Escuchar otra vez»), todo el código de `speechSynthesis` y la regla `.btn:disabled`.
2. «Ayuda» pasa a estar debajo del texto del paso (antes iba encima). La fila solo aparece si el paso tiene ayuda.
3. Portada reordenada (opción A). El enlace de la cámara sigue justo debajo de «Empezar».
4. «Saltar al contenido» ya no cambia la ruta ni lleva al inicio: envía el foco a `<main>`.
5. La barra fija ya no tapa el elemento enfocado: `scroll-padding-bottom` según la altura real de la barra (`--bar-h`). El relleno del pie también la usa. En ventanas de menos de 400 px de alto la barra deja de ser fija.
6. Avisos de cada paso: ya no son «región» con nombre «Aviso» (se anunciaba doble); son un bloque con «Aviso:» en negrita.
7. La flecha de «← Volver al inicio» queda oculta al lector.
8. Opciones de modo: el nombre del radio es solo el título y la descripción va aparte (`aria-labelledby` y `aria-describedby`).
9. «Cl@ve» se ve igual, pero el lector dice «Clave» (también en `aria-label`, `alt` y anuncios en directo). Título de pestaña sin cambios.

## Cambios del lote v2.3 (sobre v2.2)
Solo se tocaron `app.js`, `styles.css` y `NOTAS.md`. El contenido de `guias/`, `paginas.js` e `index.html` es idéntico al de v2.2.
1. «Cl@ve» en línea: el trozo visible lleva la clase `palabra-clave-visible` (`display:inline; font-size:inherit; color:inherit`). La causa era `.guides span{display:block}`; ahora los selectores son de hijo directo (`.guides a>span`, `.opt>span>span`).
2. «·» oculto al lector en el subtítulo, el índice y el pie de imagen (ayudante `punto` en `app.js`). El título de la pestaña no se toca.
3. «Ayuda» abierta y con encabezado `<h3>` en modo lector; plegable en modo visual. Estilos `.help h3` y `.help p` en `styles.css`.
4. «Volver» de la página de alternativas: sin cambios (decisión: se queda como `<a>`).
5. Botones en la misma fila y navegación con flechas: sin cambios, aplazado hasta probar en otros navegadores y lectores.
Comprobado solo que el código no tiene errores de sintaxis y que portada, índice, 24 pasos (ambos modos) y página de alternativas se dibujan sin errores.

## Cambios del lote v2.4 (sobre v2.3)
Se tocaron `app.js`, `styles.css`, `guias/clave-registro.js`, `NOTAS.md` y `cambios.md`.
1. Barra de progreso oculta al lector.
2. `aria-label` en «Volver», «Continuar» y «Terminar».
3. «Último paso de esta guía» visible y en el anuncio.
4. Nueva pantalla final de prueba (`#<guía>/fin`).
5. Modo lector sin imágenes ni pie de imagen.
6. «(se abre en una pestaña nueva)» visible en el enlace oficial.
7. Paso 12 (modo lector): eliminada la frase sobre la locución.
8. Notas: retirado el punto de saltarse el paso; `aria-label` en enlaces pasa a «Aplazados».

## Cambios del lote v2.5 (sobre v2.4)
Archivos: `guias/vida-laboral-sms.js` (nuevo), `app.js`, `paginas.js`, `guias/indice.js`, `index.html`, `styles.css`, `NOTAS.md`, `cambios.md`, `decisiones.md`. `guias/clave-registro.js` no cambia.
1. Nueva guía «Consultar la vida laboral», vía SMS, 22 pasos.
2. Nueva pantalla de selección de método con aviso de alta, casilla de confirmación y tres «Método pendiente».
3. Entrada del índice habilitada («Seguridad Social»).
4. «Ayuda» siempre abierta en ambos modos y en todas las guías; se quita el botón.
5. Campos `volver`, `extra` y `sinImagen`; `nota` opcional.
6. «Mi pantalla es diferente» tiene un texto genérico para guías sin alternativas.
7. Cambios de texto respecto al HTML de origen: pantallas 1 y 2 pasan a la portada; anexo de ordenador omitido; avisos de seguridad sacados de «Ayuda» (pantallas 3, 12, 16, 20, 23) y uno nuevo en la 4; «•» por dos puntos; textos de las pantallas 3, 8, 13, 15, 21 y 24 ajustados.

## Cambios del lote v2.6 (sobre v2.5)
1. «Empezar» se anuncia como «Empezar esta guía».
2. Modo lector: botones apilados, barra dentro del contenido, «Continuar» encima de «Volver» y aviso «Mi pantalla es diferente» justo bajo su botón.
3. Enlace «Salir de la guía» tras el título de cada paso.
4. El título de la cabecera lleva al inicio.
5. La URL del inicio queda sin «#inicio».
6. El modo se recuerda al refrescar (`sessionStorage`).
7. Retirada la etiqueta «En esta guía».
8. Código comentado. En `guias/` solo se añadieron comentarios.

## Cambios del lote v2.7 (sobre v2.6)
Archivos: `opciones.js` (nuevo), `index.html`, `app.js`, `paginas.js`, `styles.css`, `guias/clave-registro.js`, `guias/vida-laboral-sms.js`, `NOTAS.md`, `cambios.md`, `decisiones.md`. No cambia ningún texto de los pasos.
1. Diseño del fork aplicado dentro de `styles.css`: colores, contrastes, títulos, ancho, avisos, tarjetas y opciones de modo.
2. Iconos en la cabecera, «Volver» de la portada, requisitos, avisos y opciones de modo.
3. «Opciones» pasa a «Accesibilidad»: tamaño del texto y contraste. Enlazada en la cabecera y en el menú.
4. Guías: `requisitos` pasa a `{icono, texto}` y los avisos de Cl@ve tienen `icono`.
5. «Volver» de las páginas auxiliares recuerda un origen por página, para evitar un bucle entre «Otras formas de registrarte» y «Accesibilidad».
Comprobado en Chromium: sin errores de JavaScript ni desplazamiento horizontal en las pantallas de las dos guías, en ambos modos, a 1000 y 320 px (también con texto al 200 % en contraste oscuro). No comprobado con lectores de pantalla ni otros navegadores, ni con herramientas de accesibilidad.

## Cambios del lote v2.8 (sobre v2.7)
Archivos: `guias/cita-aeat.js` (nuevo), `app.js`, `index.html`, `guias/indice.js`, `NOTAS.md`, `cambios.md`, `decisiones.md`. Las otras guías y `styles.css` no cambian.
1. Demostración «Pedir cita presencial en la Agencia Tributaria», 34 pasos de una sola ruta.
2. Campo nuevo `noDisponibles` para mostrar opciones sin desarrollar.
3. Respecto al fork: URL oficial añadida; portada con aviso de demostración y sin el requisito de la carta; advertencias de «Ayuda» pasadas a `avisos` (pasos p1, p7 y p39 a p42); la nota de pantalla variable pasa a `variacion`; sin dibujos, práctica ni finales propios.

## Cambios del lote v2.9 (sobre v2.8)
Archivos: `app.js`, `styles.css`, `index.html`, `paginas.js`, `guias/indice.js` (solo un comentario), `NOTAS.md`, `cambios.md`, `decisiones.md`. No cambia ningún texto de los pasos.
1. Portada: texto de ayuda antes de las opciones de modo.
2. «Salir de la guía» pasa a «Salir de la guía (volver a la portada)».
3. El título de la cabecera se anuncia «El derecho a poder hacerlo solo, regresar a la página de inicio».
4. «Accesibilidad» avisa de que los cambios se pierden al cerrar la pestaña.
5. Guías «Próximamente»: recuadro discontinuo, sin enlace.

## v2.10
- Inicio con sección de bienvenida e ilustración, buscador de trámites y aviso.
- Texto de «no somos un organismo oficial» bajo el menú inferior.

## v2.11
- Buscador: placeholder, descripción del campo con la misma frase y lupa en «Buscar».
- Buscar con el campo vacío muestra todos los trámites (se quita el mensaje de error).
- Primera carga: el título se enfoca al terminar de cargar (intento de arreglo de Mayús+Tab con Orca).

## v2.12
- Portada: icono junto al título, requisitos en una tarjeta, avisos con borde e icono grande, modos lado a lado y «Empezar» centrado.
- Pasos: «Salir de la guía» y «Guía · Paso X de Y» arriba (sustituyen al recuadro azul y la barra de progreso), imagen centrada e instrucciones numeradas.
- «Anterior» y «Continuar» con flechas y sin fijar. Se quita el cálculo de altura de la barra.
- Pantalla final con el mismo estilo, sin cambiar sus textos.
- Textos de los pasos divididos en bloques sin cambiar palabras (comprobado por comparación).
- Probado en Chromium a 1000 y 320 px: sin errores de JavaScript ni desplazamiento horizontal. No probado con lectores de pantalla.

## v2.13
- Inicio: aviso encima de la búsqueda; recuento y trámites dentro del recuadro de búsqueda.
- Pasos: avisos reunidos en un recuadro con el título «Aviso» o «Avisos».
- Vida laboral, paso 1: «Tener en cuenta para este paso», en forma de lista. Los textos no cambian.
- Notas: retirada la pregunta sobre `aria-label`.

## v2.14
- Nueva guía «Renovar mi demanda de empleo en Galicia», con ayudas y capturas de Android e iPhone.
- Archivos: `bloques.js`, `guias/renovar-demanda-galicia.js`, `img/renovar-demanda-galicia/` (nuevos); `app.js`, `styles.css`, `index.html`, `guias/indice.js`, `NOTAS.md`, `decisiones.md`.
