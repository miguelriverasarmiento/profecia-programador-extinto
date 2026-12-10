# Plan técnico — 002 Timeline de profecías

- **Feature**: [spec.md](spec.md)
- **Estado**: Implementado
- **Última revisión**: 1 de diciembre de 2026

---

## 1. Resumen de la solución

La cronología se implementa con:

1. Un **modelo de datos tipado** en `data/timeline.ts` (`TimelineEntry`, `EntryKind`, `Verdict`, `EntryDeadline`, `EntryMetric`, `EntrySource`).
2. Un **componente cliente** `components/Timeline.tsx` que mantiene el filtro activo en `useState`, calcula los asientos visibles y renderiza cada entrada.
3. Una **sección de servidor** en `app/page.tsx` (`#registro`) que aporta título, sumario y monta el componente.
4. **CSS propio** en `app/globals.css` para el registro, los sellos, los plazos, la línea de margen y el responsive.

No hay fetching, base de datos ni estado global. El array completo se importa en el cliente porque los filtros necesitan acceso local; para 13 asientos el coste es aceptable.

---

## 2. Frontera servidor/cliente

```text
app/page.tsx (Server Component)
└── <section id="registro">
    ├── Cabecera editorial (servidor)
    └── <Timeline /> (Client Component)
        ├── useState<FilterId>("todas")
        ├── import { timeline, filters, verdictLabels } from "@/data/timeline"
        ├── Filtros + recuento
        └── Lista de <Entrada />
```

### Por qué el componente es cliente

Los filtros requieren estado local y respuesta inmediata sin recargar. No hay una URL que cargue una vista filtrada, ni un servidor que pueda cambiar el estado sin navegación. `useState` es suficiente.

### Por qué no todo el componente es cliente

La sección, el título, el sumario y la estructura editorial se renderizan en el servidor. Solo la parte interactiva se hidrata.

### Render inicial

El estado inicial es `todas`, por lo que el HTML del servidor incluye los 13 asientos. La hidratación reproduce el mismo estado y no elimina contenido. Si JavaScript está desactivado, el contenido sigue visible; los filtros no responden, pero la lectura es completa.

---

## 3. Modelo y flujo de filtrado

### 3.1. Tipos

```ts
type FilterId = (typeof filters)[number]["id"];
```

`filters` se declara `as const`, de modo que `FilterId` es la unión literal `"todas" | "prediccion" | "giro" | "evidencia"`. Un filtro inválido no compila.

### 3.2. Mapa de coincidencia

```ts
const coincide: Record<FilterId, (entry: TimelineEntry) => boolean> = {
  todas: () => true,
  prediccion: (entry) => entry.kind === "prediccion",
  giro: (entry) => entry.verdict === "giro",
  evidencia: (entry) => entry.kind === "evidencia",
};
```

Decisiones:

- `giro` filtra por `verdict`, no por `kind`. Así incluye `suleyman` (`kind: "prediccion"`, `verdict: "giro"`) y `huang-2025` (`kind: "giro"`).
- `prediccion` y `evidencia` filtran por `kind` porque describen la naturaleza del asiento.
- `todas` es una función constante para que el mapa sea homogéneo.

### 3.3. Recuento por filtro

```ts
function countFor(id: FilterId) {
  if (id === "todas") return timeline.length;
  return timeline.filter(coincide[id]).length;
}
```

El recuento del botón **no incluye el cierre** salvo en `todas`. Es intencional: el botón cuenta lo que el filtro selecciona; la lista añade el cierre como contexto.

### 3.4. Visibilidad

```ts
const visibles = timeline.filter(
  (entry) => coincide[active](entry) || entry.kind === "cierre",
);
```

El cierre se añade con `||`, no con un `push` posterior, para preservar el orden del array. Como el cierre es el último asiento, aparece al final.

### 3.5. Estado

```ts
const [active, setActive] = useState<FilterId>("todas");
```

- Sin persistencia.
- Sin sincronización con la URL.
- Sin `useMemo`: el filtrado de 13 elementos es barato y el código es más simple.
- Si la lista creciera, se valoraría `useMemo` o filtrado en servidor.

---

## 4. Render de una entrada

`Entrada` es una función local del mismo archivo. Recibe `entry: TimelineEntry` y devuelve un `<article>`.

### Estructura

```text
<article id={id} class="entrada entrada--{kind}" aria-labelledby="{id}-titulo">
  <div class="entrada__fecha">
    <span class="entrada__dia">{date}</span>
    <span class="entrada__anio">{year}</span>
  </div>
  <div class="entrada__cuerpo">
    <div class="entrada__firma">
      <div>
        <p class="entrada__autor">{author ?? "El Expediente"}</p>
        <p class="entrada__cargo">{role}</p>
      </div>
      <span class="sello" data-verdict={verdict}>{verdictLabels[verdict]}</span>
    </div>
    <h3 id="{id}-titulo">{headline}</h3>
    <blockquote class="entrada__cita">{quote}</blockquote>
    <div class="entrada__contraste">
      <div><span>{leftLabel}</span><p>{left}</p></div>
      <div><span>{rightLabel}</span><p>{right}</p></div>
    </div>
    <dl class="entrada__cifras">{metrics}</dl>
    <div class="plazo" data-state={deadline.state}>{deadline}</div>
    <footer class="entrada__pie">
      <ul class="etiquetas">{tags}</ul>
      <a class="fuente" href={source.url} target="_blank" rel="noopener noreferrer">
        {source.outlet}<span>{source.label}</span>
      </a>
    </footer>
  </div>
</article>
```

### Decisiones de marcado

- `<article>`: cada asiento es una unidad editorial autónoma y anclable.
- `<h3>`: el `<h2>` de la sección es «Del “no programéis” al “faltan ingenieros”»; cada asiento baja un nivel.
- `<blockquote>`: la cita es textual y se distingue del comentario.
- `<dl>`: las métricas son pares etiqueta/valor.
- `<footer>`: etiquetas y fuente cierran el asiento.
- `aria-labelledby`: el artículo se anuncia con su titular, no con todo el contenido.

### Render condicional

```tsx
{entry.quote ? <blockquote>…</blockquote> : null}
{entry.metrics ? <dl>…</dl> : null}
{entry.deadline ? <div className="plazo">…</div> : null}
{entry.source ? <a>…</a> : null}
```

No se usan contenedores vacíos. Los campos opcionales no dejan huecos.

---

## 5. Controles de filtro

```tsx
<div className="filtros" role="group" aria-label="Filtrar el registro">
  {filters.map((filter) => (
    <button
      key={filter.id}
      type="button"
      className="filtro"
      aria-pressed={active === filter.id}
      aria-controls="registro-lista"
      onClick={() => setActive(filter.id)}
    >
      {filter.label}
      <span>{countFor(filter.id)}</span>
    </button>
  ))}
</div>
<p className="registro__cuenta" aria-live="polite">
  {visibles.length} de {timeline.length} asientos
  {active !== "todas" ? " · veredicto al final" : ""}
</p>
```

Decisiones:

- `<button type="button">` evita envíos de formulario accidentales.
- `aria-pressed` comunica el estado de cada filtro.
- `aria-controls` relaciona el botón con la lista.
- `aria-live="polite"` anuncia el recuento sin interrumpir.
- El recuento visible es el de asientos **visibles**, no el del botón; la diferencia se explica con «· veredicto al final».

---

## 6. Estilos y responsive

### Clases principales

| Clase | Función |
| --- | --- |
| `.registro` | Contenedor general. |
| `.registro__barra` | Fila de filtros y recuento. |
| `.registro__lista` | Lista de asientos; dibuja la línea de margen con `::before`. |
| `.entrada` | Rejilla fecha + cuerpo. |
| `.entrada--{kind}` | Variante por tipo. |
| `.entrada__fecha` | Columna de fecha; `::after` dibuja el punto de la línea. |
| `.sello` | Veredicto como sello girado; color por `data-verdict`. |
| `.entrada__contraste` | Dos columnas con filete central. |
| `.entrada__cifras` | Métricas en rejilla. |
| `.plazo` | Plazo original con estado. |
| `.entrada__pie` | Etiquetas y fuente. |
| `.etiquetas` | Lista de etiquetas. |
| `.fuente` | Enlace externo. |

### Responsive

- **860 px**: `.entrada` pasa a una columna; `.entrada__fecha` se vuelve horizontal; `.entrada__anio` se oculta; `.entrada__contraste` pasa a una columna; `.entrada__cifras` a dos columnas.
- **720 px**: `.entrada__firma` y `.entrada__pie` se apilan.
- **480 px**: ajustes de tamaño y espaciado.

### Movimiento

No hay animaciones de entrada. La línea de margen es estática. El scroll suave global respeta `prefers-reduced-motion` mediante la regla correspondiente.

### Impresión

`@media print` oculta navegación y controles, y asegura que los asientos y las fuentes se impriman con contraste.

---

## 7. Accesibilidad

- Los filtros son botones nativos, no `div` con `onClick`.
- `aria-pressed` refleja el estado.
- `aria-controls` apunta a `#registro-lista`.
- `aria-live="polite"` anuncia el recuento.
- Cada artículo tiene `aria-labelledby` a su titular.
- Las citas usan `<blockquote>`; las fuentes son enlaces reales.
- Los sellos tienen texto visible; el color no es la única señal.
- El plazo tiene texto «Vencido»/«En plazo», no solo color.
- El foco es visible.
- En móvil, la fecha no depende solo del año oculto: `date` incluye el año en la mayoría de los asientos o el contexto lo aclara.

### Pruebas manuales de accesibilidad

1. Tabular por los cuatro filtros y activarlos con Enter/Espacio.
2. Comprobar que el recuento se anuncia al cambiar de filtro.
3. Navegar con lector de pantalla por un asiento y verificar que se anuncia su titular.
4. Comprobar el contraste de los sellos y del plazo.
5. Verificar que el enlace externo se anuncia como enlace y abre en pestaña nueva.

---

## 8. Rendimiento

- El componente cliente importa `timeline` completo (~16 KB de datos).
- El filtrado recorre 13 elementos por render; es despreciable.
- No hay imágenes en los asientos.
- No hay librerías de animación ni de fechas.
- La hidratación es pequeña: un `useState` y un componente.
- Si la cronología crece:
  - Medir el bundle.
  - Considerar dividir `timeline` por año.
  - Considerar filtrar en servidor con `searchParams` y convertir los filtros en enlaces.
  - Considerar virtualización solo si hay cientos de asientos.

---

## 9. Alternativas descartadas

| Alternativa | Por qué se descartó |
| --- | --- |
| Filtrado en servidor con `searchParams` | Añade navegación completa por cada filtro y complejidad de URL; para 13 asientos no compensa. |
| Filtros con `<details>`/CSS sin JS | Menos accesible y con peor control del estado activo; no permite el recuento dinámico. |
| Guardar el filtro en `localStorage` | El estado persistido sorprende al volver; no se ha pedido. |
| Sincronizar con la URL | Útil, pero no necesario; queda en backlog. |
| Animación de revelado con `IntersectionObserver` | Contradice el principio de movimiento y el diseño de expediente. |
| Librería de animación | Innecesaria. |
| Ordenar por fecha con `Date` | Las fechas son texto editorial en español y algunas son imprecisas (`jul 2023`, `2026`); el orden del array es la fuente de verdad. |
| Paginación | 13 asientos no la necesitan. |
| Buscador | Añade UI y estado; no se ha pedido. |

---

## 10. Archivos afectados

| Archivo | Cambio |
| --- | --- |
| `data/timeline.ts` | Tipos, datos, `verdictLabels` y `filters`. |
| `components/Timeline.tsx` | Componente cliente, filtros, recuento y render de entradas. |
| `app/page.tsx` | Sección `#registro`, título, sumario y montaje de `<Timeline />`. |
| `app/globals.css` | Registro, filtros, entradas, sellos, plazos, responsive, impresión. |
| `spec/features/002-timeline-de-profecias/*` | Documentación. |

---

## 11. Verificación

### Automática

```bash
npm run typecheck
npm run build
```

### Manual

1. Abrir `http://localhost:3000#registro`.
2. Comprobar que se muestran 13 asientos con el filtro inicial.
3. Activar cada filtro y comprobar conteos: 13, 7, 3, 5 visibles.
4. Comprobar que el cierre aparece en los cuatro filtros.
5. Comprobar `aria-pressed` en el botón activo.
6. Comprobar el texto del recuento y el anuncio `aria-live`.
7. Navegar a `#anthropic-s1` y verificar el desplazamiento.
8. Revisar los plazos de Mostaque, Zuckerberg, Amodei y Suleyman.
9. Revisar las métricas de Octoverse y del S-1.
10. Comprobar que todos los enlaces externos abren en pestaña nueva con `rel`.
11. Revisar a 360, 768 y 1280 px.
12. Revisar con `prefers-reduced-motion: reduce`.
13. Revisar la impresión.
14. Desactivar JavaScript y comprobar que los 13 asientos siguen visibles.

### Evidencia esperada

- Salida de `typecheck` y `build`.
- Captura de cada filtro.
- Confirmación del HTML con los 13 asientos.

---

## 12. Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| Confundir `kind` y `verdict` | Mapa `coincide` explícito + spec + pruebas manuales. |
| Perder el cierre al filtrar | `|| entry.kind === "cierre"` + CA-005. |
| Duplicar IDs | Revisión de `data/timeline.ts`; los IDs son únicos. |
| Fechas desordenadas | Mantener el array en orden; no reordenar en la UI. |
| Bundle grande | Umbral de ~50 entradas; medir antes de crecer. |
| Enlaces externos inseguros | `target="_blank"` + `rel="noopener noreferrer"`. |
| Responsive roto | Revisión a 360/768/1280 px. |
| Accesibilidad de filtros | Botones nativos + `aria-pressed` + `aria-live`. |

---

## 13. Futuro

- **Filtros en la URL** con `searchParams` o `history.replaceState` para compartir una vista.
- **Tests** de `coincide`, `countFor` y render con Vitest/Testing Library.
- **Validación de datos** (IDs únicos, fechas ordenadas, fuente y plazo en predicciones).
- **División de datos** por año si la cronología crece.
- **Filtro por año** solo si el volumen lo justifica.
- **Enlace permanente** a cada asiento ya existe; podría añadirse un botón «copiar enlace».

---

## 14. Trazabilidad

| Requisito | Implementación |
| --- | --- |
| RF-001 | `timeline` importado en `Timeline.tsx`. |
| RF-002 | Orden del array; `filter` preserva el orden. |
| RF-003 | `Entrada` renderiza todos los campos. |
| RF-004 | Render condicional con `? :`. |
| RF-005 | `verdictLabels` + `data-verdict`. |
| RF-006 | `filters` en `data/timeline.ts`. |
| RF-007 | Mapa `coincide`. |
| RF-008 | `|| entry.kind === "cierre"`. |
| RF-009 | `countFor`. |
| RF-010 | `.registro__cuenta`. |
| RF-011 | `aria-pressed`. |
| RF-012 | `aria-live="polite"`. |
| RF-013 | `id={entry.id}` + `aria-labelledby`. |
| RF-014 | Bloque `.plazo`. |
| RF-015 | `<dl class="entrada__cifras">`. |
| RF-016 | Enlace `.fuente` con `rel`. |
| RF-017 | `useState<FilterId>("todas")`. |
| RF-018 | Sin `IntersectionObserver` ni animaciones de entrada. |
