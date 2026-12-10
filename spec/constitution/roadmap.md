# Constitución — Hoja de ruta

- **Última revisión**: 1 de diciembre de 2026.
- **Corte de datos**: 19 de noviembre de 2026.
- **Estado global**: sitio editorial completo y en mantenimiento.

---

## 1. Visión

Construir una pieza editorial de referencia, en español, sobre el ciclo de predicciones que anunciaron la desaparición del programador entre 2022 y 2026. La web debe permitir tres lecturas:

1. **La tesis**: qué ocurrió y por qué el relato falló.
2. **El expediente**: cada predicción, fecha, plazo, fuente y veredicto.
3. **La realidad**: qué datos la contradicen o la matizan y qué intereses había detrás.

El proyecto no aspira a ser un portal de noticias ni una herramienta interactiva. Aspira a ser un documento citable, legible y visualmente distinto.

---

## 2. Estado de las features

| ID | Feature | Estado | Spec | Plan | Tareas | Implementación |
| --- | --- | --- | --- | --- | --- | --- |
| 001 | Contador en vivo del expediente | **Implementado** | [spec](../features/001-contador-en-vivo/spec.md) | [plan](../features/001-contador-en-vivo/plan.md) | [tareas](../features/001-contador-en-vivo/tasks.md) | `app/page.tsx` + `data/timeline.ts` |
| 002 | Timeline de profecías | **Implementado** | [spec](../features/002-timeline-de-profecias/spec.md) | [plan](../features/002-timeline-de-profecias/plan.md) | [tareas](../features/002-timeline-de-profecias/tasks.md) | `components/Timeline.tsx` + `data/timeline.ts` |
| 003 | Sección realidad | **Implementado** | [spec](../features/003-seccion-realidad/spec.md) | [plan](../features/003-seccion-realidad/plan.md) | [tareas](../features/003-seccion-realidad/tasks.md) | `app/page.tsx` + `data/incentives.ts` + `data/sources.ts` |

> **Nota sobre 001**: «en vivo» significa que el saldo se deriva de la fuente de verdad en cada render, no que un reloj o una API actualicen las cifras en el navegador. La definición completa está en su especificación.

---

## 3. Fases

### Fase 0 — Fundamentos (completada)

Objetivo: fijar la tesis, el stack y el sistema visual antes de escribir secciones.

- [x] Definir el concepto editorial y la tesis.
- [x] Elegir Next.js 16 + React 19 + TypeScript estricto.
- [x] Definir el sistema de diseño de expediente (papel, tinta, rojo, tipografías).
- [x] Configurar metadatos, `lang="es"` y fuentes.
- [x] Establecer las reglas de contenido en `AGENTS.md`.
- [x] Crear la estructura `app/`, `components/`, `data/`, `spec/`.

### Fase 1 — Contador y portada (completada)

Objetivo: abrir el expediente con un saldo que no se pueda escribir a mano.

- [x] Modelo `TimelineEntry` y datos iniciales.
- [x] Cálculo de predicciones, fallidas, giros y plazos abiertos.
- [x] Bloque «Registro de promesas» con tampón «Sin cumplir».
- [x] Enlace a las fuentes y fecha de corte.
- [x] Estilos responsive, impresión y movimiento reducido.

### Fase 2 — Cronología (completada)

Objetivo: convertir la tesis en un registro navegable y filtrable.

- [x] Trece asientos con fecha, autor, cita, contraste, métricas y fuente.
- [x] Veredictos y etiquetas visibles.
- [x] Filtros: todo, predicciones, rectificaciones y evidencia.
- [x] Cierre siempre visible.
- [x] Plazos originales y estados vencido/abierto.
- [x] Anclas por entrada (`#anthropic-s1`, etc.).
- [x] Diseño de registro con línea de margen y sellos.

### Fase 3 — Realidad (completada)

Objetivo: mostrar qué pasó y a quién le convenía el relato.

- [x] Dato central: 90 % del código, 5× de plantilla y 27→9 % de contratación junior.
- [x] Libro de intereses con seis empresas.
- [x] Nota metodológica y descargo.
- [x] Tres cambios reales: más código, menos entrada y menos confianza.
- [x] Cierre «Lo que no cambió».
- [x] Fuentes numeradas y enlaces externos seguros.

### Fase 4 — Pulido editorial y publicación (completada)

Objetivo: dejar el sitio listo para producción.

- [x] Navegación con sección activa y tira móvil.
- [x] Barra de progreso de lectura.
- [x] Responsive a 360/768/1280 px.
- [x] `prefers-reduced-motion` y estilos de impresión.
- [x] Open Graph, Twitter Card y favicon.
- [x] `npm run typecheck` y `npm run build`.
- [x] Revisión del HTML renderizado.

### Fase 5 — Mantenimiento (en curso)

Objetivo: mantener la veracidad y la calidad sin inflar el alcance.

- [ ] Revisar enlaces de fuentes y sustituir los caídos.
- [ ] Actualizar datos si aparece evidencia relevante posterior al 19.11.2026.
- [ ] Revisar predicciones cuyo plazo vence (por ejemplo, Mostaque en 2028).
- [ ] Mantener la coherencia de la fecha de corte en todas sus ubicaciones.
- [ ] Revisar accesibilidad y responsive tras cualquier cambio.

---

## 4. Hitos y fechas

| Fecha | Hito | Estado |
| --- | --- | --- |
| 30 nov 2022 | Lanzamiento de ChatGPT (punto de partida del expediente). | Documentado |
| 2022-2025 | Predicciones y primeras evidencias. | Documentado |
| 28 oct 2025 | Octoverse 2025: 180 M de desarrolladores. | Documentado |
| 26 oct 2026 | S-1 de Anthropic: >90 % del código y 5× de plantilla. | Documentado |
| 19 nov 2026 | Cierre y corte de datos. | Publicado |
| 1 dic 2026 | Revisión y documentación SDD del proyecto. | En curso |

---

## 5. Backlog (no comprometido)

Estas ideas no forman parte del alcance actual. Solo se abordan si se aprueba una spec nueva.

### Producto

- **001b — Contador que avanza con el reloj**: días desde el lanzamiento de ChatGPT, tiempo restante hasta el plazo de Mostaque o un contador de «programadores que faltan» con animación. Requiere componente cliente, hidratación estable y fallback sin JS. Hoy está descartado por el principio de «sin animaciones de entrada».
- **Filtros en la URL**: compartir un estado de filtro mediante `searchParams` o `history.replaceState`. Útil, pero añade complejidad y no es necesario para 13 asientos.
- **Buscador o paginación**: solo tendría sentido si la cronología supera ~50 entradas.
- **RSS o boletín**: convertiría el sitio en un medio de actualización periódica; hoy es una pieza cerrada.
- **Versión en inglés**: duplicaría el mantenimiento editorial y las fuentes; no está prevista.
- **Modo oscuro**: contradice el concepto de papel; no se considera.

### Contenido

- Añadir predicciones posteriores al corte (por ejemplo, nuevas declaraciones de 2027) con su propia fecha y veredicto.
- Documentar la reacción de los autores a los datos posteriores.
- Añadir una nota sobre la calidad de los estudios citados (Harvard/StackChief, Stack Overflow, BLS).
- Incorporar una cronología de las rectificaciones, no solo de las predicciones.

### Técnica

- Extraer `cambios` a `data/changes.ts`.
- Añadir URL y metadatos a cada ficha de cambio.
- Validar automáticamente que cada predicción tenga fuente y plazo.
- Añadir Vitest para funciones puras y Playwright para flujos críticos.
- Revisar el bundle si la cronología crece.
- Generar la imagen OG con las fuentes del sitio si `next/og` lo permite.

---

## 6. Riesgos del roadmap

| Riesgo | Probabilidad | Impacto | Mitigación |
| --- | --- | --- | --- |
| El corte de datos queda obsoleto y el sitio parece desactualizado. | Alta | Medio | Fecha visible y política de revisión; no fingir actualidad. |
| Una fuente desaparece o cambia. | Media | Alto | Revisión periódica; archivo o fuente alternativa. |
| Se añade una predicción sin plazo o sin fuente. | Media | Alto | Checklist de contenido y validación manual. |
| El diseño se vuelve genérico al añadir secciones. | Media | Medio | Revisar contra `AGENTS.md` y el concepto de expediente. |
| El bundle cliente crece con la cronología. | Baja | Medio | Umbral de ~50 entradas; filtrado en servidor. |
| Se confunde «en vivo» con un contador animado. | Media | Bajo | Definición explícita en la spec 001. |
| Se introducen dependencias innecesarias. | Baja | Medio | Política de dependencias en `tech-stack.md`. |

---

## 7. Definición de terminado (global)

Una entrega se considera terminada cuando:

- [ ] La spec de la feature está actualizada y sin contradicciones.
- [ ] El plan refleja la implementación real o las desviaciones están registradas.
- [ ] Las tareas están marcadas y las pendientes tienen motivo.
- [ ] `npm run typecheck` pasa.
- [ ] `npm run build` pasa.
- [ ] La verificación manual se ha hecho en escritorio y móvil.
- [ ] Se ha revisado con `prefers-reduced-motion: reduce`.
- [ ] El HTML renderizado contiene el contenido principal.
- [ ] Las fuentes y fechas de corte son coherentes.
- [ ] El estado está actualizado en este roadmap.

---

## 8. Registro de cambios

| Fecha | Cambio | Documentos afectados |
| --- | --- | --- |
| 2026-12-01 | Creación de la documentación SDD: constitución, índice y specs/planes/tareas de las tres features. | `spec/**` |
| 2026-11-19 | Cierre editorial y corte de datos. | `app/page.tsx`, `app/layout.tsx`, `data/**` |
| 2026-10-26 | Incorporación del S-1 de Anthropic y del dato del 90 %. | `data/timeline.ts`, `data/sources.ts` |
| 2025-10-28 | Incorporación de Octoverse 2025. | `data/timeline.ts`, `data/sources.ts` |

---

## 9. Cómo se aprueba una nueva feature

1. Crear `spec/features/NNN-nombre/` con `spec.md`, `plan.md` y `tasks.md`.
2. Escribir primero la spec: problema, alcance, requisitos, criterios de aceptación y reglas editoriales.
3. Escribir el plan: archivos, contratos, alternativas, accesibilidad, rendimiento y verificación.
4. Descomponer en tareas con identificadores.
5. Añadir la feature a la tabla de estado de este roadmap como **Propuesto** o **En curso**.
6. Implementar y verificar.
7. Cambiar el estado a **Implementado** solo cuando se cumpla la definición de terminado.
