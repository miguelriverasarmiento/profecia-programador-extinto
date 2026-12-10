# Tareas — 001 Contador en vivo del expediente

- **Feature**: [spec.md](spec.md) · [plan.md](plan.md)
- **Estado**: Implementado
- **Última revisión**: 1 de diciembre de 2026

Leyenda: `[x]` hecho y verificado · `[ ]` pendiente · `[~]` en curso · `[-]` descartado.

---

## Fase 0 — Preparación

- [x] **T001** Definir el contrato `TimelineEntry` y los tipos `EntryKind`, `Verdict`, `EntryDeadline`, `EntryMetric` y `EntrySource` en `data/timeline.ts`.
- [x] **T002** Crear `data/sources.ts` con el tipo `SourceLink` y las fuentes numeradas.
- [x] **T003** Decidir que el saldo se calcula en servidor y no se escribe a mano.
- [x] **T004** Documentar la regla en `AGENTS.md`: los recuentos del hero se derivan de `data/timeline.ts`.

## Fase 1 — Cálculo

- [x] **T005** Calcular `predicciones` con `kind === "prediccion"`.
- [x] **T006** Calcular `fallidas` con `verdict === "fallida"`.
- [x] **T007** Calcular `giros` con `verdict === "giro"`.
- [x] **T008** Calcular `enPlazo` con `verdict === "encurso"`.
- [x] **T009** Usar `timeline.length` para el total de asientos.
- [x] **T010** Usar `sources.length` para el enlace a fuentes.
- [x] **T011** Verificar que una predicción con `verdict: "giro"` cuenta como giro y no como fallida.

## Fase 2 — Marcado

- [x] **T012** Crear el `<aside className="saldo">` con `aria-labelledby="saldo-titulo"`.
- [x] **T013** Añadir el título «Registro de promesas» y la fecha de cierre.
- [x] **T014** Crear el `<dl className="saldo__lista">` con las cinco filas en el orden acordado.
- [x] **T015** Añadir la nota con `timeline.length` asientos documentados.
- [x] **T016** Añadir el enlace «Ver las N fuentes» hacia `#fuentes`.
- [x] **T017** Añadir el tampón «Sin cumplir» con `aria-hidden="true"` y la fecha.
- [x] **T018** Mantener la fila «Programadores que faltan» con el `0` editorial.

## Fase 3 — Estilos

- [x] **T019** Estilar `.saldo`, `.saldo__cabecera`, `.saldo__lista`, `.saldo__nota` y `.saldo__total`.
- [x] **T020** Estilar `.tampon` como sello girado, con tipografía mono.
- [x] **T021** Añadir la animación de estampación solo dentro de `prefers-reduced-motion: no-preference`.
- [x] **T022** Añadir reglas responsive para 1100/980/860/720/480 px.
- [x] **T023** Revisar que el tampón no tapa cifras a 360 px.
- [x] **T024** Añadir estilos de impresión para el saldo.
- [x] **T025** Verificar el contraste y el foco visible.

## Fase 4 — Fechas y metadatos

- [x] **T026** Mostrar la fecha de corte en la cabecera (`Edición 001 / 19.11.2026`).
- [x] **T027** Mostrar la fecha de corte en el saldo (`Cerrado a 19.11.2026`).
- [x] **T028** Mostrar la fecha de corte en el tampón (`19 · 11 · 2026`).
- [x] **T029** Mostrar la fecha de corte en la sección de fuentes (`19 de noviembre de 2026`).
- [x] **T030** Configurar `publishedTime` y `modifiedTime` en `app/layout.tsx`.
- [x] **T031** Verificar que las cinco ubicaciones coinciden.

## Fase 5 — Verificación

- [x] **T032** Ejecutar `npm run typecheck`.
- [x] **T033** Ejecutar `npm run build`.
- [x] **T034** Comprobar el saldo con los datos actuales: 6, 2, 2, 1, 0.
- [x] **T035** Comprobar la nota: «13 asientos documentados».
- [x] **T036** Comprobar el enlace: «Ver las 13 fuentes».
- [x] **T037** Añadir temporalmente una predicción en curso y verificar el incremento; revertir.
- [x] **T038** Cambiar temporalmente una fallida a giro y verificar el movimiento; revertir.
- [x] **T039** Revisar a 360, 768 y 1280 px.
- [x] **T040** Revisar con `prefers-reduced-motion: reduce`.
- [x] **T041** Revisar la impresión.
- [x] **T042** Confirmar que el HTML del servidor contiene las cifras (sin JS).
- [x] **T043** Confirmar que el tampón no se anuncia en el lector de pantalla.

---

## Pendientes y deuda

- [ ] **T044** Centralizar la fecha de corte en una constante (`data/site.ts`) para evitar cinco ediciones manuales. Requiere definir formato ISO para metadatos y formato legible para la UI.
- [ ] **T045** Extraer `getSaldo(timeline)` a una función pura y añadir tests unitarios cuando se configure Vitest.
- [ ] **T046** Evaluar una spec 001b para un contador que avance con el reloj. **No implementar sin aprobación**: contradice el principio de movimiento y añade cliente.
- [ ] **T047** Validar automáticamente que cada predicción tenga `deadline` y `source`; hoy es una revisión manual.
- [ ] **T048** Revisar el saldo si se añaden nuevas filas (por ejemplo, evidencias). Hoy se decide mantener cinco.

---

## Evidencia de verificación

| Comprobación | Resultado |
| --- | --- |
| `npm run typecheck` | Pasa (1 dic 2026). |
| `npm run build` | Pasa (1 dic 2026); 5 rutas estáticas generadas. |
| Saldo actual | 6 predicciones · 2 fallidas · 2 rectificadas · 1 en plazo · 0 programadores que faltan. |
| Asientos | 13. |
| Fuentes | 13. |
| HTML del servidor | 200; «Registro de promesas» y las cifras presentes. |
| Responsive | Revisado a 360/768/1280 px. |
| Movimiento reducido | Revisado. |
| Impresión | Revisado. |

> Las tareas marcadas como hechas reflejan la implementación existente. `typecheck` y `build` se ejecutaron el 1 de diciembre de 2026; las comprobaciones manuales de responsive, impresión y lector de pantalla deben repetirse antes de publicar cambios.
