# Constitución — Stack y arquitectura

- **Última revisión**: 1 de diciembre de 2026.
- **Alcance**: decisiones técnicas del sitio, no de features concretas. Los detalles de cada feature están en su `plan.md`.

---

## 1. Resumen

El proyecto es una **web editorial estática** construida con Next.js 16 y el App Router. No hay base de datos, API, autenticación ni estado global. El contenido vive en módulos TypeScript dentro de `data/`; la página se compone en un Server Component y solo tres piezas necesitan JavaScript en el cliente: la navegación, los filtros de la cronología y la barra de progreso de lectura.

La arquitectura prioriza:

- **Contenido en el HTML**: la cronología y las secciones principales se renderizan en servidor.
- **Interacción pequeña y local**: estado de React en componentes aislados, sin librerías de estado.
- **CSS propio**: un único `app/globals.css` con variables, sin Tailwind ni UI kits.
- **Datos tipados**: interfaces exportadas y vocabulario de dominio compartido entre datos y vistas.

---

## 2. Versiones y dependencias

| Pieza | Versión / decisión |
| --- | --- |
| Node.js | Runtime compatible con Next.js 16 (el proyecto no fija una versión en `package.json`; se recomienda una LTS actual). |
| Next.js | `16.4.6` |
| React | `19.3.1` |
| React DOM | `19.3.1` |
| TypeScript | `^5.9.3`, `strict: true` |
| Tipos | `@types/node`, `@types/react`, `@types/react-dom` |
| Fuentes | Fraunces, Archivo e IBM Plex Mono vía Google Fonts (`<link>`), no `next/font`. |
| Imagen OG | `next/og` (`ImageResponse`). |
| CSS | Global propio. Sin Tailwind, sin CSS-in-JS, sin librerías de componentes. |
| Datos | Módulos TypeScript estáticos. Sin CMS, sin base de datos, sin API. |
| Tests | No hay runner configurado. La verificación es `tsc --noEmit`, `next build` y una lista manual. |

### Política de dependencias

- No se añade una dependencia de runtime sin una razón documentada en un `plan.md`.
- Las librerías de UI, animación, estado, gráficos o fechas se consideran innecesarias salvo que el requisito no se pueda cumplir con CSS/React/Next.
- Las dependencias de desarrollo deben justificar su coste de mantenimiento.
- `legacy/` está fuera del build y no se actualiza salvo que se pida expresamente.

---

## 3. Estructura del repositorio

```text
.
├── app/
│   ├── layout.tsx              # Metadatos, fuentes, lang="es", skip link
│   ├── page.tsx                # Composición editorial (Server Component)
│   ├── globals.css             # Sistema de diseño completo
│   ├── icon.svg                # Favicon
│   └── opengraph-image.tsx     # Imagen OG 1200×630
├── components/
│   ├── SiteNav.tsx             # Client: sección activa + tira desplazable
│   ├── Timeline.tsx            # Client: filtros y render de asientos
│   └── ReadingProgress.tsx     # Client: barra de progreso
├── data/
│   ├── timeline.ts             # Fuente de verdad de la cronología
│   ├── incentives.ts           # Libro de intereses
│   └── sources.ts              # Fuentes numeradas
├── legacy/                     # Primera versión estática; no entra en el build
├── public/                     # Recursos estáticos
├── spec/                       # Documentación SDD
├── AGENTS.md                   # Reglas operativas del proyecto
├── next.config.ts              # reactStrictMode: true
├── tsconfig.json               # Alias @/*, strict, exclude legacy
└── package.json
```

### Convenciones de rutas

- El alias `@/*` apunta a la raíz del proyecto (`tsconfig.json`).
- Los imports de datos usan `@/data/...`; los de componentes, `@/components/...`.
- `legacy/` está excluido de TypeScript y del build de Next.js.

---

## 4. Modelo de datos

### 4.1. `data/timeline.ts`

Es la fuente de verdad de la cronología y de los recuentos del hero. Exporta:

```ts
export type EntryKind = "origen" | "prediccion" | "evidencia" | "giro" | "cierre";

export type Verdict =
  | "origen"
  | "fallida"
  | "matizada"
  | "encurso"
  | "evidencia"
  | "giro"
  | "cierre";

export interface EntryMetric {
  value: string;
  label: string;
}

export interface EntrySource {
  outlet: string;
  label: string;
  url: string;
}

export interface EntryDeadline {
  date: string;
  state: "vencido" | "abierto";
}

export interface TimelineEntry {
  id: string;
  date: string;
  year: string;
  kind: EntryKind;
  verdict: Verdict;
  author?: string;
  role?: string;
  headline: string;
  quote?: string;
  contrast: {
    leftLabel: string;
    left: string;
    rightLabel: string;
    right: string;
  };
  metrics?: EntryMetric[];
  source?: EntrySource;
  tags: string[];
  deadline?: EntryDeadline;
}
```

Reglas del contrato:

- `id` es único, estable y sirve de ancla (`#anthropic-s1`). No se cambia sin revisar los enlaces internos.
- `kind` describe el tipo de asiento; `verdict` describe el juicio editorial. No son lo mismo: una entrada puede ser `kind: "prediccion"` y `verdict: "giro"` (Suleyman), o `kind: "evidencia"` y `verdict: "matizada"` (S-1 de Anthropic).
- `date` es texto legible en español; `year` se muestra en la columna de fecha y se oculta en móvil para no duplicar.
- `contrast` es obligatorio: toda entrada tiene dos lados (predicción/dato y realidad/matiz).
- `quote` es opcional, pero cuando existe se conserva la cita original y se contextualiza en `contrast`.
- `deadline` solo aparece en predicciones fechadas. `state` es `vencido` o `abierto`.
- `source` es opcional por tipo, pero toda predicción publicada debe tener una fuente en `data/sources.ts` y, preferiblemente, en la entrada.
- `metrics` solo se usa cuando aporta cifras que no caben en el texto.

Exporta también `verdictLabels` (etiqueta visible de cada veredicto) y `filters` (los filtros de la cronología).

### 4.2. `data/incentives.ts`

```ts
export interface Incentive {
  company: string;
  monogram: string;
  tone: "lime" | "amber" | "red" | "cyan" | "violet" | "muted";
  sells: string;
  author: string;
  quote: string;
  incentive: string;
  tag: string;
}
```

- `tone` se mapea a un color de filete en CSS; no debe usarse para transmitir información por sí solo.
- `quote` es la promesa; `incentive` explica el conflicto estructural, no una intención personal.
- `monogram` es decorativo y se marca `aria-hidden`.

### 4.3. `data/sources.ts`

```ts
export interface SourceLink {
  outlet: string;
  title: string;
  url: string;
  note: string;
}
```

- El orden del array determina la numeración visible (`01`, `02`, …).
- Cada URL debe ser pública y estable. Si una fuente desaparece, se sustituye o se anota.
- Las fuentes se muestran con `target="_blank"` y `rel="noopener noreferrer"`.

### 4.4. Datos locales de la página

`app/page.tsx` contiene el array `cambios` con las tres fichas de «Lo que sí cambió». Es contenido editorial estable; si crece o se reutiliza, se extraerá a `data/changes.ts` (deuda registrada en la spec 003).

---

## 5. Renderizado y frontera servidor/cliente

### Server Components

- `app/page.tsx` es un Server Component.
- Calcula `predicciones`, `fallidas`, `giros` y `enPlazo` en el módulo a partir de `timeline`.
- Renderiza la portada, la tesis, el dato, los intereses, los cambios y las fuentes.
- No hay `fetch`, `cookies`, `headers` ni rutas dinámicas: la página es estática.

### Client Components

| Componente | Motivo | Estado |
| --- | --- | --- |
| `SiteNav.tsx` | Detectar la sección visible y centrar el enlace activo en la tira móvil. | `active`, `useRef`, `useEffect`. |
| `Timeline.tsx` | Filtrar asientos sin recargar y anunciar el recuento. | `active`, `useState`. |
| `ReadingProgress.tsx` | Barra de progreso de lectura. | `progress`, `useEffect`, `requestAnimationFrame`. |

Reglas:

- No se añade `"use client"` a un componente que no necesite estado, efectos o APIs del navegador.
- Los componentes cliente reciben datos ya tipados; no hacen fetching.
- La interactividad debe degradar con dignidad: sin JavaScript, el contenido principal sigue en el HTML. Los filtros son botones y no ocultan el contenido inicial.
- Evitar `useEffect` para lo que pueda resolverse en CSS.

---

## 6. Sistema visual

### Variables principales (`:root`)

```css
--papel: #eceee1;
--papel-2: #e4e7d6;
--papel-3: #d9ddc8;
--tinta: #191c14;
--tinta-2: #3f463b;
--gris: #5f6657;
--linea: #c3c9b2;
--linea-fuerte: #a2aa90;
--rojo: #9e2a20;
--ocre: #8a6410;
--azul: #2f4a63;
--ciruela: #5b3a52;
--oliva: #4d6b1e;
--max: 1200px;
--display: "Fraunces", ...;
--sans: "Archivo", ...;
--mono: "IBM Plex Mono", ...;
```

### Reglas de diseño

- Fondo de papel con líneas horizontales mediante `repeating-linear-gradient`.
- Tinta casi negra; un único acento rojo de sello; colores secundarios solo en filetes y etiquetas.
- Sin tarjetas redondeadas, sombras ni degradados decorativos.
- Los veredictos son sellos girados; el resumen de portada es un «Registro de promesas» con tampón «Sin cumplir».
- La única animación de entrada es la estampación del tampón, dentro de `@media (prefers-reduced-motion: no-preference)`.
- No hay revelados al hacer scroll ni marquesinas.

### Tipografía

- **Fraunces**: titulares, con ejes `SOFT` y `WONK`.
- **Archivo**: texto y navegación.
- **IBM Plex Mono**: fechas, cifras y sellos.
- Se cargan con `<link>` en `app/layout.tsx`; no se usa `next/font`.

### Puntos de ruptura

| Ancho | Cambios principales |
| --- | --- |
| 1100 px | Ajustes de rejilla y tipografía. |
| 980 px | Reflujo de bloques de portada y secciones. |
| 860 px | Navegación en tira horizontal; cronología a una columna; año duplicado oculto; libro de intereses como fichas; cambios apilados. |
| 720 px | Cabecera simplificada; firma y pie de entrada en columna; tampón reposicionado. |
| 480 px | Ajustes finales de tamaño y espaciado. |

Cualquier cambio responsive debe revisarse al menos a ~360 px, ~768 px y ~1280 px.

### Impresión

`@media print` elimina navegación, barra de progreso y elementos decorativos, y asegura que el contenido y las fuentes se impriman con contraste.

---

## 7. Accesibilidad

Requisitos permanentes:

- `lang="es"` en `<html>`.
- Skip link al contenido (`#contenido`).
- Un solo `<h1>`; jerarquía de encabezados sin saltos.
- Landmarks: `header`, `nav`, `main`, `footer`, `section` con `aria-labelledby`.
- `aria-current="location"` en el enlace de la sección activa.
- `aria-pressed` en los filtros y `aria-controls` hacia la lista.
- `aria-live="polite"` en el recuento de asientos.
- `aria-hidden="true"` en elementos decorativos (monogramas, tampón, líneas, iconos).
- Foco visible con `:focus-visible`.
- Contraste suficiente entre tinta, papel y rojo.
- Respeto por `prefers-reduced-motion`.
- La tabla de intereses usa `role="table"`, `row`, `columnheader`, `rowheader` y `cell`; en móvil, `data-label` añade la etiqueta visible de cada celda.

---

## 8. SEO, metadatos y Open Graph

- `app/layout.tsx` define `metadata` y `viewport`.
- `metadataBase` usa `NEXT_PUBLIC_SITE_URL` o `http://localhost:3000` como fallback.
- `title`, `description`, `applicationName`, `authors`, `creator`, `category`, `keywords`.
- Open Graph: `type: "article"`, `locale: "es_ES"`, `siteName`, `publishedTime` y `modifiedTime`.
- Twitter: `summary_large_image`.
- `robots`: index/follow.
- `themeColor: "#eceee1"`, `colorScheme: "light"`.
- `app/opengraph-image.tsx` genera una imagen 1200×630 con el mismo papel, filetes y sello.
- Para producción, definir `NEXT_PUBLIC_SITE_URL` antes del build.

---

## 9. Rendimiento y privacidad

- Página estática: no hay API ni base de datos en el camino crítico.
- El bundle cliente se limita a tres componentes pequeños.
- `Timeline.tsx` importa el array completo de `timeline` en el cliente. Es aceptable para 13 asientos; si la cronología supera ~50 entradas, se valorará mover el filtrado al servidor o dividir los datos.
- Las fuentes se cargan desde Google Fonts con `preconnect` y `display=swap`.
- No hay cookies, analítica, píxeles ni rastreadores.
- No se cargan imágenes de terceros en la página principal; la OG se genera en el servidor.
- `reactStrictMode: true`.

---

## 10. Comandos y calidad

```bash
npm install       # instalar dependencias
npm run dev       # desarrollo en http://localhost:3000
npm run typecheck # tsc --noEmit
npm run build     # build de producción
npm start         # servir el build
```

### Puertas de calidad

1. `npm run typecheck` sin errores.
2. `npm run build` sin errores.
3. Revisión manual de la feature (ver su `tasks.md`).
4. Revisión de responsive a 360/768/1280 px.
5. Revisión con `prefers-reduced-motion: reduce`.
6. Inspección del HTML renderizado (`curl http://localhost:3000`) para confirmar que el contenido está en el servidor.
7. Comprobación de metadatos y OG en el `<head>`; `/opengraph-image` responde.

### Tests

No hay runner de tests. Si se añade uno, la propuesta por defecto es:

- **Vitest** para funciones puras de datos (recuentos, filtros, validación de contratos).
- **Playwright** para los flujos críticos (navegación, filtros, enlaces externos, responsive).
- Los tests deben vivir junto al código o en `tests/`, y ejecutarse antes de cada cambio no trivial.

Mientras no exista runner, la verificación manual documentada en `tasks.md` es obligatoria.

---

## 11. Decisiones técnicas registradas

| ID | Decisión | Motivo | Consecuencia |
| --- | --- | --- | --- |
| D-TS-01 | Next.js 16 con App Router y Server Components por defecto. | Contenido estático, SEO y HTML renderizado. | La interactividad se aísla en componentes cliente. |
| D-TS-02 | Datos en módulos TypeScript, no en JSON ni CMS. | Tipado, revisión en code review y cero infraestructura. | Actualizar datos requiere un cambio de código y build. |
| D-TS-03 | CSS global propio, sin Tailwind. | El diseño de expediente exige control fino y no encaja en utilidades genéricas. | Hay que mantener `globals.css` con disciplina. |
| D-TS-04 | Google Fonts con `<link>`, no `next/font`. | Permite cargar los ejes variables de Fraunces (`SOFT`, `WONK`) de forma directa. | Dependencia de red externa en la carga de fuentes. |
| D-TS-05 | Sin base de datos ni API. | El sitio es una pieza editorial, no una aplicación. | No hay comentarios, cuentas ni personalización. |
| D-TS-06 | Sin cookies ni analítica. | Privacidad y coherencia con el discurso del proyecto. | Las métricas de audiencia no se miden en el cliente. |
| D-TS-07 | `legacy/` fuera de TypeScript y del build. | Se conserva como referencia histórica. | No se corrige ni se prueba. |

---

## 12. Riesgos técnicos

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Crecimiento de `data/timeline.ts` | Bundle cliente y mantenibilidad. | Revisar el umbral de ~50 entradas; considerar filtrado en servidor o división por año. |
| Deriva entre datos y documentos | Specs obsoletas. | Actualizar `tasks.md` y `roadmap.md` en cada cambio de datos. |
| Enlaces de fuentes caídos | Pérdida de verificabilidad. | Revisión periódica; sustituir por archivo o nota. |
| Fuentes de Google bloqueadas | Cambio tipográfico. | El stack incluye fallbacks (`Georgia`, `system-ui`, `Consolas`). |
| Regresiones de accesibilidad | Exclusión de lectores. | Checklist manual y revisión de semántica en cada PR. |
| Duplicación de fechas de corte | Inconsistencia editorial. | Buscar `19.11.2026` / `19 de noviembre de 2026` en portada, cabecera, metadatos, fuentes y tampón. |
| Animación no deseada | Contra el principio de diseño. | Solo el tampón; respetar `prefers-reduced-motion`. |

---

## 13. Deuda técnica conocida

- No hay tests automatizados.
- `cambios` vive en `app/page.tsx` en lugar de `data/changes.ts`.
- Las fuentes de las tres fichas de cambios se citan como nota textual, sin URL propia en el modelo.
- No hay validación automática de que cada predicción tenga fuente y plazo.
- El filtrado de la cronología no se refleja en la URL (no se puede compartir un filtro).
- La imagen OG no usa las fuentes del sitio (usa `sans-serif` por limitaciones de `next/og`).

Estas deudas están aceptadas mientras el sitio sea estático y pequeño. Si el proyecto crece, se abordan en el roadmap.
