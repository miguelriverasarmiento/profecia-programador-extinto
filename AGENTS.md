# AGENTS.md

## Descripción del proyecto
- Web editorial en español sobre las predicciones de CEO y figuras de la tecnología que anunciaron la desaparición de los programadores desde la llegada de ChatGPT (noviembre de 2022) hasta la actualidad (corte: 19 de noviembre de 2026).
- La tesis: la IA automatizó gran parte de la escritura de código, pero no eliminó la profesión; el relato de la desaparición coincidió con los intereses comerciales de quienes lo emitieron.
- Proyecto Next.js 16 con App Router, React 19 y TypeScript. No hay base de datos, API, autenticación ni Tailwind. Los estilos son CSS global propio.
- `legacy/` conserva la primera versión estática (`index.html`, `styles.css`, `script.js`). No forma parte del build de Next.js; se mantiene solo como referencia.

## Dirección de diseño
- Concepto: **expediente contable**. La página se lee como un registro en papel rayado: fondo verde papel con líneas horizontales, tinta casi negra, un único acento rojo de sello y una línea de margen roja que hace de eje de la cronología.
- Tipografía: **Fraunces** (titulares, con ejes `SOFT`/`WONK`), **Archivo** (texto y navegación) e **IBM Plex Mono** (fechas, cifras y sellos). Se cargan con `<link>` de Google Fonts, no con `next/font`.
- Estructura: tablas y renglones con filetes, sin tarjetas redondeadas ni sombras. Los veredictos se muestran como sellos girados; el resumen de la portada es un «Registro de promesas» con un tampón «Sin cumplir».
- Movimiento: solo la estampación del tampón al cargar. Sin revelados al hacer scroll ni marquesinas.
- Evitar volver a los patrones genéricos: fondo casi negro con acento lima, etiquetas en mayúsculas espaciadas, tarjetas idénticas, degradados decorativos.

## Estructura
- `app/layout.tsx`: metadatos SEO/Open Graph, `lang="es"`, fuentes de Google (Fraunces, Archivo, IBM Plex Mono) y estilos globales.
- `app/page.tsx`: composición de la página (portada con registro de promesas, tesis, cronología, dato central, libro de intereses, cambios, fuentes y pie). Es un Server Component.
- `app/globals.css`: sistema de diseño completo (variables en `:root`, papel rayado, tablas, cronología tipo registro, responsive en 1100/980/860/720/480 px, `prefers-reduced-motion` y estilos de impresión).
- `app/icon.svg`: favicon (filetes de registro sobre papel).
- `app/opengraph-image.tsx`: imagen OG generada con `next/og` (1200×630) con el mismo papel y sello.
- `components/SiteNav.tsx`: Client Component de navegación. Marca la sección visible con `aria-current="location"` y, por debajo de 860 px, convierte el índice en una tira horizontal desplazable que centra el enlace activo.
- `components/Timeline.tsx`: Client Component de la cronología. Gestiona los filtros (todo, predicciones, rectificaciones, evidencia), el estado `aria-pressed` y el recuento de asientos; no hay revelado por scroll.
- `components/ReadingProgress.tsx`: barra de progreso de lectura con `requestAnimationFrame` (filete rojo).
- `data/timeline.ts`: fuente de verdad de la cronología y los tipos `TimelineEntry`, `EntryKind`, `Verdict` y `EntryDeadline`; también las etiquetas de veredicto y los filtros. El campo `deadline` guarda el plazo original de cada predicción fechada (vencido o en plazo).
- `data/incentives.ts`: filas del libro de intereses (empresa, qué vende, cita, incentivo).
- `data/sources.ts`: listado numerado de fuentes con URL, medio y nota.

## Comandos
- Instalar: `npm install`
- Desarrollo: `npm run dev` → `http://localhost:3000`
- Build de producción: `npm run build`
- Servir el build: `npm start`
- Comprobación de tipos: `npm run typecheck`

## Reglas de contenido
- Mantener todo el texto visible en español, con citas y fechas.
- Cada predicción debe incluir: fecha, autor, cargo/empresa, cita o paráfrasis verificable, plazo original, contraste con la realidad y enlace a una fuente.
- Distinguir siempre «código generado» de «empleo», y «tarea» de «puesto». No convertir una automatización de tareas en una eliminación de puestos.
- Veredictos disponibles: `origen`, `fallida`, `matizada`, `encurso`, `evidencia`, `giro`, `cierre`. Si el plazo no ha vencido, usar `encurso`.
- No afirmar que los directivos mintieron. La tesis señalada es un conflicto de interés estructural y un sesgo de hype, no una acusación de fraude.
- Al añadir o editar hitos, actualizar también `data/sources.ts` si se usa una fuente nueva. Los recuentos del hero (`predicciones`, `fallidas`, `giros`, `enPlazo`, `hitos`) se calculan en `app/page.tsx` a partir de `data/timeline.ts`; no escribirlos a mano.
- El corte de datos y la fecha de actualización están en la portada, los metadatos y la sección de fuentes. Si se actualizan datos, cambiar las tres ubicaciones.

## Verificación manual
- `npm run typecheck` y `npm run build` deben pasar sin errores.
- Cargar la página y comprobar: navegación con sección activa, filtros de la cronología, barra de progreso, enlaces externos `target="_blank"` con `rel="noopener noreferrer"`.
- Revisar responsive a ~360 px, ~768 px y ~1280 px; la navegación pasa a una tira desplazable por debajo de 860 px; la cronología cambia a una columna y oculta el año duplicado por debajo de 860 px; el libro de intereses pasa a fichas apiladas con etiquetas.
- Revisar con `prefers-reduced-motion: reduce` (el contenido debe ser visible y el tampón no debe animarse).
- Revisar el HTML renderizado (`curl http://localhost:3000`) para confirmar que los hitos aparecen en el servidor y que el único JS de interacción es el de los componentes cliente.
- Validar metadatos y OG en el `<head>`; la imagen OG se genera en `/opengraph-image`.
- No dejar `public/preview.html` en el repositorio: es un auxiliar de capturas, no parte del sitio.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
