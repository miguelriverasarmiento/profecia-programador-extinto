# 002 — Timeline de profecías

- **Estado**: Implementado
- **Tipo**: Feature principal / cronología filtrable
- **Depende de**: `data/timeline.ts`, `components/Timeline.tsx`, `app/globals.css`
- **Implementación**: `components/Timeline.tsx`, `app/page.tsx` (sección `#registro`)
- **Última revisión**: 1 de diciembre de 2026

---

## 1. Contexto

La cronología es el corazón del expediente. Reúne, en orden, el origen del relato (ChatGPT), las predicciones de CEO y figuras de la industria, las evidencias que las contradicen o matizan, las rectificaciones y el veredicto final.

Cada asiento debe poder leerse de forma autónoma: fecha, autor, cargo, cita, contraste, plazo, métricas, etiquetas y fuente. La línea de margen roja ordena visualmente el recorrido y los sellos de veredicto permiten escanear el registro sin leer todo.

El reto de producto es que el lector pueda **filtrar por tipo de prueba** sin perder el hilo ni el cierre. El reto editorial es que una predicción se juzgue contra su **plazo original**, no contra una interpretación posterior.

---

## 2. Objetivo

Ofrecer una cronología:

1. Completa y cronológica.
2. Filtrable por predicciones, rectificaciones y evidencia.
3. Legible en móvil y escritorio.
4. Accesible con teclado y lector de pantalla.
5. Anclable por entrada (`#anthropic-s1`, etc.).
6. Con fuentes externas verificables.
7. Sin animaciones de entrada ni revelados al hacer scroll.

---

## 3. Usuarios y escenarios

### US-001 — Lector que quiere el panorama

Como lector, quiero recorrer la cronología completa para entender cómo evolucionó el relato entre 2022 y 2026.

### US-002 — Lector que solo quiere las predicciones

Como lector, quiero filtrar por predicciones para comparar lo que se dijo con lo que pasó, sin que desaparezca el veredicto final.

### US-003 — Lector que busca rectificaciones

Como lector, quiero ver solo los giros y rectificaciones para entender quién cambió de posición.

### US-004 — Lector que busca datos

Como lector, quiero ver solo la evidencia para comprobar las cifras que sostienen la tesis.

### US-005 — Lector que llega desde un enlace interno

Como lector, quiero que `#anthropic-s1` me lleve directamente al asiento del S-1 de Anthropic.

### US-006 — Usuario de teclado o lector de pantalla

Como usuario de tecnología de asistencia, quiero saber qué filtro está activo, cuántos asientos se muestran y qué veredicto tiene cada entrada.

---

## 4. Alcance

### Incluye

- Sección `#registro` con título y sumario.
- Lista de 13 asientos en orden cronológico.
- Filtros: todo, predicciones, rectificaciones y evidencia.
- Recuento de asientos visible y anunciado.
- Cierre siempre visible.
- Sellos de veredicto.
- Plazos originales con estado vencido/abierto.
- Métricas cuando la entrada las tiene.
- Etiquetas y fuente externa.
- Anclas por entrada.
- Diseño responsive y de impresión.
- Estado de filtro local, sin persistencia.

### No incluye

- Buscador por texto.
- Ordenación alternativa (por autor, veredicto o impacto).
- Paginación o virtualización.
- Filtros combinados o multiselección.
- Filtro persistido en la URL.
- Animaciones de revelado al hacer scroll.
- Comentarios o votos.
- Edición de contenido desde la interfaz.
- Carga dinámica desde una API.

---

## 5. Requisitos funcionales

### RF-001 — Fuente de verdad

La cronología debe renderizarse a partir de `timeline` en `data/timeline.ts`. No debe haber asientos duplicados en JSX.

### RF-002 — Orden

Los asientos deben mostrarse en el orden del array. El array debe estar en orden cronológico; la interfaz no reordena.

### RF-003 — Contenido mínimo de cada asiento

Cada asiento debe mostrar:

- Fecha (`date`) y año (`year`).
- Autor (`author`) o «El Expediente» si falta.
- Cargo o contexto (`role`) si existe.
- Titular (`headline`).
- Cita (`quote`) si existe.
- Contraste con `leftLabel`/`left` y `rightLabel`/`right`.
- Sello de veredicto (`verdictLabels[verdict]`).
- Etiquetas (`tags`).
- Fuente (`source`) si existe.

### RF-004 — Campos opcionales

Si `quote`, `role`, `metrics`, `deadline` o `source` no existen, su bloque no debe renderizarse. No deben aparecer contenedores vacíos ni texto «undefined».

### RF-005 — Veredictos

El sello debe mostrar la etiqueta definida en `verdictLabels`:

| Veredicto | Etiqueta |
| --- | --- |
| `origen` | Punto de partida |
| `fallida` | Fallida |
| `matizada` | Matizada |
| `encurso` | En curso |
| `evidencia` | Evidencia |
| `giro` | Rectificación |
| `cierre` | Veredicto |

El sello debe llevar `data-verdict` para que el color se aplique por CSS.

### RF-006 — Filtros

Debe haber cuatro filtros, en este orden:

1. «Todo el expediente» (`todas`)
2. «Predicciones» (`prediccion`)
3. «Rectificaciones» (`giro`)
4. «La evidencia» (`evidencia`)

### RF-007 — Semántica de los filtros

- `todas`: todas las entradas.
- `prediccion`: `kind === "prediccion"`.
- `giro`: `verdict === "giro"`.
- `evidencia`: `kind === "evidencia"`.

La diferencia entre `kind` y `verdict` es deliberada. Las rectificaciones se filtran por veredicto para incluir una predicción rectificada (`suleyman`) y un giro explícito (`huang-2025`).

### RF-008 — Cierre siempre visible

La entrada con `kind === "cierre"` debe mostrarse aunque no coincida con el filtro activo. Es el veredicto del expediente y no debe desaparecer al filtrar.

### RF-009 — Recuento por filtro

Cada botón debe mostrar el número de asientos que le corresponden, sin contar el cierre salvo en `todas`.

Con los datos actuales:

| Filtro | Conteo del botón | Asientos visibles (incluye cierre) |
| --- | --- | --- |
| Todo el expediente | 13 | 13 |
| Predicciones | 6 | 7 |
| Rectificaciones | 2 | 3 |
| La evidencia | 4 | 5 |

### RF-010 — Recuento visible

Debe mostrarse un texto con el número de asientos visibles sobre el total: «N de 13 asientos». Cuando el filtro no es `todas`, debe añadirse «· veredicto al final».

### RF-011 — Estado de los filtros

El botón activo debe tener `aria-pressed="true"`; los demás, `aria-pressed="false"`. Solo un filtro puede estar activo.

### RF-012 — Anuncio del recuento

El recuento debe estar en un contenedor con `aria-live="polite"` para que los cambios se anuncien sin interrumpir.

### RF-013 — Anclas

Cada asiento debe tener `id={entry.id}` y su titular debe tener `id={`${entry.id}-titulo`}`. El artículo debe usar `aria-labelledby` hacia ese título.

### RF-014 — Plazo original

Si existe `deadline`, debe mostrarse:

- Rótulo «Plazo original».
- Fecha (`deadline.date`).
- Estado: «Vencido» si `state === "vencido"`, «En plazo» si `state === "abierto"`.
- `data-state` para el estilo.

### RF-015 — Métricas

Si existe `metrics`, debe mostrarse una lista de definiciones con el valor (`value`) y la etiqueta (`label`).

### RF-016 — Fuente externa

Si existe `source`, debe mostrarse un enlace con `target="_blank"` y `rel="noopener noreferrer"`, con el medio (`outlet`) y la etiqueta (`label`).

### RF-017 — Estado inicial

Al cargar, el filtro activo debe ser `todas`. No se persiste el filtro entre recargas ni se sincroniza con la URL.

### RF-018 — Sin animación de revelado

Los asientos deben aparecer visibles; no debe haber `IntersectionObserver`, animaciones de entrada ni marquesinas.

---

## 6. Requisitos no funcionales

### RNF-001 — Render en servidor

El HTML inicial debe contener todos los asientos (estado `todas`). La hidratación no debe eliminar contenido.

### RNF-002 — Accesibilidad de teclado

Los filtros deben ser `<button type="button">`, alcanzables con Tab y activables con Enter/Espacio. El foco debe ser visible.

### RNF-003 — Semántica

Cada asiento debe ser un `<article>` con `aria-labelledby`. La lista de asientos debe ser un contenedor identificable (`#registro-lista`). Los filtros deben agruparse con `role="group"` y `aria-label`.

### RNF-004 — Responsive

A 860 px o menos:

- La cronología pasa a una columna.
- La fecha se muestra en horizontal.
- El año duplicado se oculta.
- El contraste pasa a una columna.
- Las métricas pasan a dos columnas.

A 720 px o menos:

- La firma y el pie del asiento se apilan.

### RNF-005 — Impresión

La cronología debe imprimirse con contraste, sin navegación ni controles de filtro.

### RNF-006 — Movimiento reducido

No hay animaciones de entrada; los únicos movimientos son los del navegador (scroll suave) y deben respetar `prefers-reduced-motion`.

### RNF-007 — Rendimiento

El componente cliente importa `timeline` completo. Es aceptable para 13 asientos. Si se superan ~50, se valorará dividir datos o filtrar en servidor.

### RNF-008 — Mantenibilidad

La lógica de filtros debe estar en un mapa `coincide` y no duplicada en el JSX. Los tipos deben impedir filtros inválidos.

---

## 7. Criterios de aceptación

### CA-001 — Vista completa

```gherkin
Dado que la cronología tiene 13 asientos
Cuando se carga la página con el filtro "todas"
Entonces se muestran los 13 asientos
Y el botón "Todo el expediente" tiene aria-pressed="true"
Y el recuento dice "13 de 13 asientos"
```

### CA-002 — Filtro de predicciones

```gherkin
Dado el filtro "Predicciones"
Cuando se activa
Entonces se muestran 6 predicciones y el cierre
Y el recuento dice "7 de 13 asientos · veredicto al final"
Y el botón correspondiente tiene aria-pressed="true"
```

### CA-003 — Filtro de rectificaciones

```gherkin
Dado el filtro "Rectificaciones"
Cuando se activa
Entonces se muestran 2 rectificaciones y el cierre
Y el recuento dice "3 de 13 asientos · veredicto al final"
```

### CA-004 — Filtro de evidencia

```gherkin
Dado el filtro "La evidencia"
Cuando se activa
Entonces se muestran 4 evidencias y el cierre
Y el recuento dice "5 de 13 asientos · veredicto al final"
```

### CA-005 — Cierre persistente

```gherkin
Dado cualquier filtro activo
Cuando se revisa la lista
Entonces el asiento "El programador no desapareció. Se movió de sitio." sigue visible al final
```

### CA-006 — Ancla

```gherkin
Dado el enlace interno #anthropic-s1
Cuando se activa
Entonces el navegador desplaza al asiento del S-1 de Anthropic
Y el titular tiene el id "anthropic-s1-titulo"
```

### CA-007 — Plazo

```gherkin
Dado un asiento con deadline.state "vencido"
Cuando se renderiza
Entonces muestra "Plazo original", la fecha y "Vencido"
Dado un asiento con deadline.state "abierto"
Entonces muestra "En plazo"
```

### CA-008 — Fuente

```gherkin
Dado un asiento con source
Cuando se renderiza
Entonces el enlace abre en pestaña nueva
Y tiene rel="noopener noreferrer"
```

### CA-009 — Campos opcionales

```gherkin
Dado un asiento sin quote, sin metrics y sin deadline
Cuando se renderiza
Entonces no aparecen bloques vacíos
Y no se muestra "undefined"
```

### CA-010 — Sin JavaScript

```gherkin
Dado que JavaScript está desactivado
Cuando se carga la página
Entonces los 13 asientos siguen visibles
Y el contenido de cada asiento es legible
```

### CA-011 — Responsive

```gherkin
Dado un viewport de 360 px
Cuando se recorre la cronología
Entonces no hay scroll horizontal
Y la fecha no duplica el año
Y el contraste se lee en una columna
```

### CA-012 — Accesibilidad

```gherkin
Dado un lector de pantalla
Cuando se activa un filtro
Entonces se anuncia el nuevo recuento
Y se conoce el estado del botón
```

---

## 8. Contrato de datos

El contrato completo está en `spec/constitution/tech-stack.md` y en `data/timeline.ts`. Para esta feature son relevantes:

| Campo | Uso en la interfaz |
| --- | --- |
| `id` | Ancla del artículo y del titular. Único. |
| `date` | Fecha visible en la columna izquierda. |
| `year` | Año visible; se oculta en móvil. |
| `kind` | Clase del artículo y filtros de predicción/evidencia. |
| `verdict` | Sello, color y filtro de rectificaciones. |
| `author` | Firma; fallback «El Expediente». |
| `role` | Cargo/contexto bajo la firma. |
| `headline` | Titular del asiento. |
| `quote` | Cita textual. |
| `contrast` | Dos bloques con etiqueta y texto. |
| `metrics` | Cifras del asiento. |
| `source` | Enlace externo. |
| `tags` | Etiquetas del pie. |
| `deadline` | Plazo original y estado. |

### Asientos actuales

| # | `id` | Fecha | `kind` | `verdict` | Plazo |
| --- | --- | --- | --- | --- | --- |
| 1 | `chatgpt` | 30 nov 2022 | origen | origen | — |
| 2 | `karpathy` | 24 ene 2023 | prediccion | matizada | — |
| 3 | `mostaque` | jul 2023 | prediccion | encurso | 2028 (abierto) |
| 4 | `huang-2024` | feb 2024 | prediccion | fallida | — |
| 5 | `pichai` | oct 2024 | evidencia | evidencia | — |
| 6 | `zuckerberg` | ene 2025 | prediccion | fallida | 2025 (vencido) |
| 7 | `amodei` | mar 2025 | prediccion | matizada | sep 2025 (vencido) |
| 8 | `huang-2025` | oct 2025 | giro | giro | — |
| 9 | `octoverse` | 28 oct 2025 | evidencia | evidencia | — |
| 10 | `suleyman` | feb 2026 | prediccion | giro | mediados de 2027 (abierto) |
| 11 | `anthropic-s1` | 26 oct 2026 | evidencia | matizada | — |
| 12 | `bls` | 2026 | evidencia | evidencia | — |
| 13 | `veredicto` | 19 nov 2026 | cierre | cierre | — |

> Nota: `mostaque` y `suleyman` tienen `deadline` abierto; `zuckerberg` y `amodei`, vencido. Las predicciones sin `deadline` son afirmaciones sin un horizonte explícito en la fuente y se juzgan por su veredicto, no por una fecha inventada.

---

## 9. Casos límite

| Caso | Comportamiento esperado |
| --- | --- |
| Filtro sin resultados (imposible hoy) | Debe mostrarse el cierre; el recuento indicaría los asientos visibles. |
| Entrada sin `source` | No se muestra el enlace; no queda un hueco vacío. |
| Entrada sin `quote` | No se muestra el bloque de cita. |
| Entrada sin `role` | Solo se muestra el autor. |
| Entrada sin `author` | Se muestra «El Expediente». |
| `id` duplicado | Rompe anclas y `aria-labelledby`; debe impedirse en revisión. |
| `year` vacío | La columna de fecha queda solo con `date`; no debe romper la rejilla. |
| Cita muy larga | Debe envolver sin desbordar; revisar a 360 px. |
| Métricas impares | La rejilla de dos columnas debe mantener el borde correcto. |
| Nuevo `kind` | Requiere actualizar el tipo, los filtros, el CSS y esta spec. |
| Nuevo `verdict` | Requiere actualizar `Verdict`, `verdictLabels`, el CSS y esta spec. |
| Filtro activo y recarga | Vuelve a `todas`; no hay persistencia. |

---

## 10. Riesgos

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Crecimiento del array en el bundle cliente | Rendimiento. | Umbral de ~50 entradas; considerar servidor. |
| Ambigüedad entre `kind` y `verdict` | Filtros y saldo incorrectos. | Tabla de semántica y tests manuales. |
| Pérdida del cierre al filtrar | Se pierde la conclusión. | `|| entry.kind === "cierre"` y CA-005. |
| Fechas inconsistentes | El orden cronológico se rompe. | Revisar el array al añadir entradas. |
| Enlaces de fuentes caídos | Pérdida de verificabilidad. | Revisión periódica. |
| Duplicar el año en móvil | Ruido visual. | `.entrada__anio { display: none }` a 860 px. |
| Animaciones no deseadas | Rompe el diseño. | Sin IntersectionObserver ni transiciones de entrada. |

---

## 11. Métricas de éxito

- 13 asientos visibles con el filtro `todas`.
- 6 predicciones, 2 rectificaciones y 4 evidencias en los filtros.
- El cierre aparece en los cuatro filtros.
- El recuento coincide con los asientos visibles.
- 0 errores de tipo en `TimelineEntry`.
- 0 enlaces externos sin `rel="noopener noreferrer"`.
- Lectura correcta a 360/768/1280 px.
- Navegación completa con teclado.

---

## 12. Preguntas abiertas

1. ¿Debe el filtro persistir en la URL para compartir una vista? Hoy no; sería una mejora con `searchParams` o `history`.
2. ¿Debe haber un filtro por año? No se ha pedido; añadiría ruido a 13 asientos.
3. ¿Debe el cierre ser un asiento más o un bloque fijo fuera de la lista? Hoy es un asiento, para que pueda anclarse y imprimirse en orden.
4. ¿Debe mostrarse el número de fuentes por asiento? Hoy basta con el enlace.
5. ¿Qué pasa cuando venza el plazo de Mostaque en 2028? Habrá que revisar el veredicto y actualizar la entrada y el saldo.

---

## 13. Trazabilidad

| Elemento | Archivo |
| --- | --- |
| Datos y tipos | `data/timeline.ts` |
| Filtros y etiquetas | `data/timeline.ts` (`filters`, `verdictLabels`) |
| Componente | `components/Timeline.tsx` |
| Sección | `app/page.tsx` (`#registro`) |
| Estilos | `app/globals.css` (`.registro`, `.filtros`, `.entrada`, `.sello`, `.plazo`, responsive, impresión) |
| Anclas internas | `app/page.tsx` (`#anthropic-s1`) |
| Reglas editoriales | `AGENTS.md`, `spec/constitution/mission.md` |
