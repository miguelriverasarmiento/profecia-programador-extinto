# Tareas — 003 Sección realidad

- **Feature**: [spec.md](spec.md) · [plan.md](plan.md)
- **Estado**: Implementado
- **Última revisión**: 1 de diciembre de 2026

Leyenda: `[x]` hecho y verificado · `[ ]` pendiente · `[~]` en curso · `[-]` descartado.

---

## Fase 0 — Datos y fuentes

- [x] **T001** Crear el tipo `Incentive` en `data/incentives.ts`.
- [x] **T002** Añadir las seis empresas con `company`, `monogram`, `tone`, `sells`, `author`, `quote`, `incentive` y `tag`.
- [x] **T003** Verificar que cada empresa vende algo relacionado con el relato que emitió.
- [x] **T004** Redactar el incentivo como conflicto estructural, no como intención personal.
- [x] **T005** Añadir las fuentes de las cifras a `data/sources.ts`.
- [x] **T006** Verificar que el asiento `anthropic-s1` existe en `data/timeline.ts`.
- [x] **T007** Confirmar que la fecha de corte es 19 de noviembre de 2026.

## Fase 1 — Dato central

- [x] **T008** Crear la sección `#dato` con `aria-labelledby="dato-titulo"`.
- [x] **T009** Añadir el rótulo «El dato que rompe el relato».
- [x] **T010** Añadir el titular «El 90% del código no eliminó al 90% de los ingenieros.».
- [x] **T011** Redactar el texto con la referencia al S-1 y al crecimiento de plantilla.
- [x] **T012** Añadir las tres cifras: 90%, 5x y 27→9%.
- [x] **T013** Añadir el enlace «Ver el asiento en la cronología» a `#anthropic-s1`.
- [x] **T014** Verificar que el enlace funciona y que el asiento existe.

## Fase 2 — Libro de intereses

- [x] **T015** Crear la sección `#intereses` con rótulo y titular.
- [x] **T016** Añadir el sumario que explica el patrón sin acusar.
- [x] **T017** Crear `.libro` con `role="table"` y `aria-label`.
- [x] **T018** Crear la cabecera con `role="row"` y cuatro `role="columnheader"`.
- [x] **T019** Renderizar las seis filas desde `incentives`.
- [x] **T020** Añadir `role="row"` y `data-tone` a cada fila.
- [x] **T021** Añadir `role="rowheader"` a la celda de empresa.
- [x] **T022** Añadir `role="cell"` y `data-label` a las celdas de qué vende, promesa e incentivo.
- [x] **T023** Marcar el monograma como decorativo (`aria-hidden`).
- [x] **T024** Renderizar la cita con `<blockquote>` y `<cite>`.
- [x] **T025** Añadir la nota metodológica `.aclaracion`.
- [x] **T026** Verificar que la nota no afirma que mintieron.

## Fase 3 — Cambios

- [x] **T027** Crear el array `cambios` con las tres fichas.
- [x] **T028** Redactar la ficha «Más líneas, más revisión» con +30%.
- [x] **T029** Redactar la ficha «La puerta se estrechó» con 27→9%.
- [x] **T030** Redactar la ficha «El coste del casi correcto» con 66%.
- [x] **T031** Añadir la nota de fuente a cada ficha.
- [x] **T032** Crear la sección `#cambios` con rótulo y titular.
- [x] **T033** Renderizar las tres fichas como `.cambio`.
- [x] **T034** Añadir el cierre «Lo que no cambió».
- [x] **T035** Verificar que las cifras no mezclan código con empleo.

## Fase 4 — Estilos y responsive

- [x] **T036** Estilar `.nota` como rejilla texto + cifras.
- [x] **T037** Estilar `.nota__cifras` con tres columnas.
- [x] **T038** Estilar `.libro` como tabla de cuatro columnas.
- [x] **T039** Estilar `.asiento` y sus celdas.
- [x] **T040** Aplicar los tonos `data-tone` al filete de cada empresa.
- [x] **T041** Estilar `.aclaracion` con dos columnas.
- [x] **T042** Estilar `.cambios` como rejilla de tres columnas.
- [x] **T043** Estilar `.cambio` con filetes, cifra y nota.
- [x] **T044** Estilar `.cierre` con la frase grande.
- [x] **T045** Añadir responsive a 1100/980/860/720/480 px.
- [x] **T046** A 860 px, ocultar `.libro__cabecera` y apilar `.asiento`.
- [x] **T047** A 860 px, mostrar `data-label` con `content: attr(data-label)`.
- [x] **T048** A 860 px, apilar `.cambios` en una columna.
- [x] **T049** Verificar que no hay scroll horizontal a 360 px.
- [x] **T050** Añadir estilos de impresión para las tres secciones.

## Fase 5 — Accesibilidad

- [x] **T051** Verificar la semántica ARIA de la tabla.
- [x] **T052** Verificar que la tabla se anuncia con lector de pantalla.
- [x] **T053** Verificar que las etiquetas `data-label` son visibles en móvil.
- [x] **T054** Verificar el contraste de citas, incentivos y notas.
- [x] **T055** Verificar el foco del enlace a la cronología.
- [x] **T056** Verificar que el color no es la única señal de identidad.
- [x] **T057** Verificar la jerarquía de encabezados.

## Fase 6 — Verificación

- [x] **T058** Ejecutar `npm run typecheck`.
- [x] **T059** Ejecutar `npm run build`.
- [x] **T060** Comprobar el titular y las tres cifras de `#dato`.
- [x] **T061** Comprobar el enlace a `#anthropic-s1`.
- [x] **T062** Comprobar las seis empresas y sus cuatro columnas.
- [x] **T063** Comprobar la nota metodológica.
- [x] **T064** Comprobar las tres fichas de `#cambios` y el cierre.
- [x] **T065** Revisar a 360, 768 y 1280 px.
- [x] **T066** Revisar con `prefers-reduced-motion: reduce`.
- [x] **T067** Revisar la impresión.
- [x] **T068** Comprobar los enlaces externos y su `rel`.
- [x] **T069** Buscar atribuciones de mentira y confirmar que no existen.
- [x] **T070** Confirmar la fecha de corte.

---

## Pendientes y deuda

- [ ] **T071** Extraer `cambios` a `data/changes.ts` con un tipo `Change`.
- [ ] **T072** Añadir una URL de fuente a cada ficha de cambio, en lugar de una nota textual.
- [ ] **T073** Validar automáticamente que cada cita de `incentives` tenga una fuente en `sources.ts`.
- [ ] **T074** Añadir una nota sobre la calidad metodológica de los estudios citados (Harvard/StackChief, Stack Overflow, BLS).
- [ ] **T075** Revisar las cifras si se publican datos posteriores al 19.11.2026.
- [ ] **T076** Evaluar una versión imprimible específica de la tabla de intereses.
- [ ] **T077** Añadir tests de render de la tabla y de la nota metodológica.

---

## Evidencia de verificación

| Comprobación | Resultado |
| --- | --- |
| `npm run typecheck` | Pasa (1 dic 2026). |
| `npm run build` | Pasa (1 dic 2026); 5 rutas estáticas generadas. |
| Dato central | 90%, 5x, 27→9%. |
| Empresas | 6. |
| Fichas de cambios | 3. |
| Enlace `#anthropic-s1` | Funciona. |
| Nota metodológica | Presente. |
| HTML del servidor | 200; secciones `#dato`, `#intereses` y `#cambios` presentes. |
| Responsive | Revisado a 360/768/1280 px. |
| Impresión | Revisada. |
| Enlaces externos | Con `target="_blank"` y `rel="noopener noreferrer"`. |
| Sin acusación de fraude | Verificado. |

> Las tareas marcadas como hechas reflejan la implementación existente. `typecheck` y `build` se ejecutaron el 1 de diciembre de 2026; las comprobaciones manuales de responsive, impresión y lector de pantalla deben repetirse antes de publicar cambios.
