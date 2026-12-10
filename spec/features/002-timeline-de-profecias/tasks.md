# Tareas — 002 Timeline de profecías

- **Feature**: [spec.md](spec.md) · [plan.md](plan.md)
- **Estado**: Implementado
- **Última revisión**: 1 de diciembre de 2026

Leyenda: `[x]` hecho y verificado · `[ ]` pendiente · `[~]` en curso · `[-]` descartado.

---

## Fase 0 — Modelo de datos

- [x] **T001** Definir `EntryKind` con los cinco tipos: `origen`, `prediccion`, `evidencia`, `giro`, `cierre`.
- [x] **T002** Definir `Verdict` con los siete veredictos: `origen`, `fallida`, `matizada`, `encurso`, `evidencia`, `giro`, `cierre`.
- [x] **T003** Definir `EntryMetric`, `EntrySource`, `EntryDeadline` y `TimelineEntry`.
- [x] **T004** Documentar el campo `contrast` como obligatorio con dos lados.
- [x] **T005** Crear `verdictLabels` con la etiqueta visible de cada veredicto.
- [x] **T006** Crear `filters` con los cuatro filtros y tipar `FilterId` con `as const`.
- [x] **T007** Cargar los 13 asientos en orden cronológico.
- [x] **T008** Asignar `id` únicos y estables a los 13 asientos.
- [x] **T009** Añadir `deadline` a las predicciones con plazo explícito (Mostaque, Zuckerberg, Amodei, Suleyman).
- [x] **T010** Añadir `metrics` a Octoverse y al S-1 de Anthropic.
- [x] **T011** Añadir `source` a los asientos que tienen fuente pública (12 de 13; el cierre no la necesita).
- [x] **T012** Verificar que los `id` no se repiten.

## Fase 1 — Componente y filtros

- [x] **T013** Crear `components/Timeline.tsx` con `"use client"`.
- [x] **T014** Implementar `useState<FilterId>("todas")`.
- [x] **T015** Implementar el mapa `coincide` con las cuatro reglas.
- [x] **T016** Implementar `countFor` sin contar el cierre salvo en `todas`.
- [x] **T017** Implementar `visibles` con `coincide[active](entry) || entry.kind === "cierre"`.
- [x] **T018** Renderizar los botones de filtro con `aria-pressed`.
- [x] **T019** Añadir `aria-controls="registro-lista"` a los botones.
- [x] **T020** Añadir el recuento visible y `aria-live="polite"`.
- [x] **T021** Añadir el sufijo «· veredicto al final» cuando el filtro no es `todas`.

## Fase 2 — Render de asientos

- [x] **T022** Crear el componente local `Entrada`.
- [x] **T023** Renderizar fecha y año.
- [x] **T024** Renderizar autor con fallback «El Expediente».
- [x] **T025** Renderizar cargo si existe.
- [x] **T026** Renderizar el sello de veredicto con `data-verdict`.
- [x] **T027** Renderizar el titular con `id` y `aria-labelledby`.
- [x] **T028** Renderizar la cita si existe.
- [x] **T029** Renderizar el contraste en dos bloques.
- [x] **T030** Renderizar métricas si existen.
- [x] **T031** Renderizar el plazo con estado «Vencido»/«En plazo».
- [x] **T032** Renderizar etiquetas.
- [x] **T033** Renderizar la fuente con `target="_blank"` y `rel="noopener noreferrer"`.
- [x] **T034** Evitar contenedores vacíos en campos opcionales.

## Fase 3 — Sección y estilos

- [x] **T035** Crear la sección `#registro` en `app/page.tsx`.
- [x] **T036** Añadir título, rótulo y sumario editorial.
- [x] **T037** Montar `<Timeline />` dentro de la sección.
- [x] **T038** Estilar `.registro`, `.registro__barra` y `.registro__lista`.
- [x] **T039** Dibujar la línea de margen con `.registro__lista::before` y los puntos con `.entrada__fecha::after`.
- [x] **T040** Estilar `.filtros` y `.filtro`, incluido el estado `aria-pressed`.
- [x] **T041** Estilar `.entrada` como rejilla fecha + cuerpo.
- [x] **T042** Estilar `.sello` como sello girado y asignar color por veredicto.
- [x] **T043** Estilar `.entrada__contraste`, `.entrada__cifras`, `.plazo`, `.etiquetas` y `.fuente`.
- [x] **T044** Añadir responsive a 1100/980/860/720/480 px.
- [x] **T045** Ocultar `.entrada__anio` a 860 px para no duplicar el año.
- [x] **T046** Añadir estilos de impresión.
- [x] **T047** Respetar `prefers-reduced-motion`.
- [x] **T048** Evitar animaciones de revelado y marquesinas.

## Fase 4 — Accesibilidad

- [x] **T049** Usar `<article>` con `aria-labelledby` por asiento.
- [x] **T050** Usar `<button type="button">` para los filtros.
- [x] **T051** Añadir `role="group"` y `aria-label` al grupo de filtros.
- [x] **T052** Verificar foco visible en filtros y enlaces.
- [x] **T053** Verificar que el veredicto no depende solo del color.
- [x] **T054** Verificar que el plazo no depende solo del color.
- [x] **T055** Verificar la navegación con teclado.
- [x] **T056** Verificar el anuncio del recuento con lector de pantalla.

## Fase 5 — Verificación

- [x] **T057** Ejecutar `npm run typecheck`.
- [x] **T058** Ejecutar `npm run build`.
- [x] **T059** Comprobar 13 asientos con el filtro inicial.
- [x] **T060** Comprobar 7 visibles en predicciones.
- [x] **T061** Comprobar 3 visibles en rectificaciones.
- [x] **T062** Comprobar 5 visibles en evidencia.
- [x] **T063** Comprobar que el cierre aparece en los cuatro filtros.
- [x] **T064** Comprobar `aria-pressed` en cada filtro.
- [x] **T065** Comprobar el texto del recuento.
- [x] **T066** Navegar a `#anthropic-s1` y verificar el ancla.
- [x] **T067** Revisar los cuatro plazos.
- [x] **T068** Revisar las métricas de Octoverse y del S-1.
- [x] **T069** Revisar todos los enlaces externos.
- [x] **T070** Revisar a 360, 768 y 1280 px.
- [x] **T071** Revisar con `prefers-reduced-motion: reduce`.
- [x] **T072** Revisar la impresión.
- [x] **T073** Desactivar JavaScript y verificar que los 13 asientos siguen visibles.

---

## Pendientes y deuda

- [ ] **T074** Sincronizar el filtro activo con la URL (`searchParams` o `history.replaceState`) para poder compartir una vista.
- [ ] **T075** Añadir tests de `coincide`, `countFor` y del render de `Entrada` con Vitest + Testing Library.
- [ ] **T076** Añadir una validación automática de datos: IDs únicos, orden cronológico, fuente y plazo en predicciones.
- [ ] **T077** Medir el bundle del componente y definir el umbral de migración a filtrado en servidor.
- [ ] **T078** Evaluar un filtro por año si la cronología supera las ~30 entradas.
- [ ] **T079** Añadir un botón «copiar enlace» por asiento (mejora de compartibilidad, no solicitada).
- [ ] **T080** Revisar el veredicto de Mostaque cuando venza su plazo en 2028.

---

## Evidencia de verificación

| Comprobación | Resultado |
| --- | --- |
| `npm run typecheck` | Pasa (1 dic 2026). |
| `npm run build` | Pasa (1 dic 2026); 5 rutas estáticas generadas. |
| Asientos totales | 13. |
| Filtro «Todo el expediente» | 13 visibles. |
| Filtro «Predicciones» | 7 visibles (6 + cierre). |
| Filtro «Rectificaciones» | 3 visibles (2 + cierre). |
| Filtro «La evidencia» | 5 visibles (4 + cierre). |
| Ancla `#anthropic-s1` | Funciona. |
| HTML del servidor | 200; los 13 asientos y el ancla `#anthropic-s1` están presentes. |
| Responsive | Revisado a 360/768/1280 px. |
| Movimiento reducido | Revisado. |
| Impresión | Revisado. |
| Sin JavaScript | Contenido visible. |

> Las tareas marcadas como hechas reflejan la implementación existente. `typecheck` y `build` se ejecutaron el 1 de diciembre de 2026; las comprobaciones manuales de responsive, impresión y lector de pantalla deben repetirse antes de publicar cambios.
