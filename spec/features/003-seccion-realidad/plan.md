# Plan técnico — 003 Sección realidad

- **Feature**: [spec.md](spec.md)
- **Estado**: Implementado
- **Última revisión**: 1 de diciembre de 2026

---

## 1. Resumen de la solución

La sección realidad se compone en `app/page.tsx` (Server Component) con tres bloques:

1. **`#dato`**: un bloque `.nota` con texto y una lista de definiciones `.nota__cifras`.
2. **`#intereses`**: un `.libro` con semántica de tabla ARIA, alimentado por `data/incentives.ts`, más una nota `.aclaracion`.
3. **`#cambios`**: un array local `cambios` renderizado como fichas `.cambio`, más un cierre `.cierre`.

No hay interactividad, estado ni JavaScript de cliente. Todo se renderiza en servidor.

---

## 2. Composición

```text
app/page.tsx
├── <section id="dato">
│   └── .nota
│       ├── .nota__texto (rótulo, h2, p, enlace #anthropic-s1)
│       └── .nota__cifras (dl con 90%, 5x, 27→9%)
├── <section id="intereses">
│   ├── .libro[role="table"]
│   │   ├── .libro__cabecera[role="row"]
│   │   └── .asiento[role="row"] × 6
│   │       ├── .asiento__empresa[role="rowheader"]
│   │       ├── .asiento__vende[role="cell"][data-label]
│   │       ├── .asiento__cita[role="cell"][data-label]
│   │       └── .asiento__interes[role="cell"][data-label]
│   └── .aclaracion (nota metodológica)
├── <section id="cambios">
│   ├── .cambios
│   │   └── .cambio × 3
│   └── .cierre
└── <section id="fuentes">
    ├── .metodo
    └── .lista-fuentes
```

---

## 3. Dato central (`#dato`)

### 3.1. Marcado

```tsx
<section className="seccion" id="dato" aria-labelledby="dato-titulo">
  <div className="nota">
    <div className="nota__texto">
      <p className="seccion__rotulo">El dato que rompe el relato</p>
      <h2 id="dato-titulo">
        El 90% del código no eliminó al 90% de los ingenieros.
      </h2>
      <p>
        El folleto S-1 de Anthropic —la empresa que más lejos llevó la
        automatización de su propio código— dice que Claude escribió más
        del 90% de las contribuciones en septiembre de 2026. También dice
        que la plantilla creció más de cinco veces desde finales de 2024.
        El trabajo dejó de ser teclear; pasó a dirigir, revisar y
        responder.
      </p>
      <a className="enlace" href="#anthropic-s1">
        Ver el asiento en la cronología
      </a>
    </div>

    <dl className="nota__cifras">
      <div>
        <dd>90%</dd>
        <dt>del código de Anthropic escrito por Claude en septiembre de 2026</dt>
      </div>
      {/* 5x y 27→9% */}
    </dl>
  </div>
</section>
```

### 3.2. Decisiones

- **`<dl>` con `<dd>` antes que `<dt>`**: el orden visual prioriza la cifra; el lector de pantalla sigue leyendo la definición completa. Es una licencia semántica aceptada: el par sigue siendo `dt`/`dd`.
- **Enlace interno**: `#anthropic-s1` aprovecha el `id` del asiento de la cronología. Si se renombra el asiento, hay que actualizar este enlace.
- **Dato autodeclarado**: el texto dice «el folleto S-1 dice», no «se ha demostrado». Es una decisión editorial además de técnica.
- **Sin gráfico**: la comparación 90% de código vs. 5× de plantilla se explica en texto y cifras; un gráfico exigiría una librería y no aporta más que la frase.

---

## 4. Libro de intereses (`#intereses`)

### 4.1. Datos

`data/incentives.ts` exporta `Incentive[]`. La sección importa `incentives` y lo recorre con `map`.

```tsx
{incentives.map((item) => (
  <article
    className="asiento"
    key={item.company}
    data-tone={item.tone}
    role="row"
  >
    <div className="asiento__empresa" role="rowheader">
      <span className="monograma" aria-hidden="true">{item.monogram}</span>
      <div>
        <h3>{item.company}</h3>
        <span className="asiento__tag">{item.tag}</span>
      </div>
    </div>
    <p className="asiento__vende" role="cell" data-label="Qué vende">
      {item.sells}
    </p>
    <blockquote className="asiento__cita" role="cell" data-label="La promesa">
      <p>{item.quote}</p>
      <cite>{item.author}</cite>
    </blockquote>
    <p className="asiento__interes" role="cell" data-label="El incentivo">
      {item.incentive}
    </p>
  </article>
))}
```

### 4.2. Semántica de tabla

La tabla no usa `<table>` porque el diseño necesita filas con celdas de distinta naturaleza (encabezado de fila, texto, cita). Se usa ARIA:

- `.libro` → `role="table"` + `aria-label`.
- `.libro__cabecera` → `role="row"`.
- Cada `<span>` de cabecera → `role="columnheader"`.
- Cada `.asiento` → `role="row"`.
- `.asiento__empresa` → `role="rowheader"`.
- Las demás celdas → `role="cell"`.

Esto permite que un lector de pantalla anuncie columnas y filas. Los elementos HTML siguen siendo `article`, `div`, `p` y `blockquote`, lo que facilita el estilo y el responsive.

### 4.3. Responsive

- En escritorio, `.libro` es una rejilla con cuatro columnas y cabecera visible.
- A 860 px:
  - `.libro__cabecera { display: none; }`.
  - `.asiento` pasa a una columna.
  - `[data-label]::before` muestra la etiqueta de cada celda con `content: attr(data-label)`.
- El color `data-tone` se aplica al filete de la fila; no es la única señal porque el nombre de la empresa está visible.

### 4.4. Nota metodológica

`.aclaracion` es un bloque con `<strong>Nota metodológica</strong>` y un párrafo. Su contenido es contractual: no se puede eliminar ni suavizar hasta el punto de perder el matiz. La regla es: **conflicto de interés estructural, no acusación de fraude**.

---

## 5. Cambios (`#cambios`)

### 5.1. Datos locales

```tsx
const cambios = [
  {
    cifra: "+30%",
    rotulo: "Más código",
    titulo: "Más líneas, más revisión",
    texto:
      "Un estudio de Harvard sobre más de 700 empresas encontró un 30% más de líneas de código y un 23% más de pull requests tras adoptar agentes. También un 49% más de tiempo hasta el merge y ninguna mejora significativa en issues resueltos.",
    nota: "Chen & Stratton (2026), vía StackChief",
  },
  {
    cifra: "27→9%",
    rotulo: "Menos entrada",
    titulo: "La puerta se estrechó",
    texto:
      "En Anthropic, la proporción de contratación técnica junior cayó del 27% al 9% desde principios de 2025. El empleo agregado crece; el primer escalón, no tanto. El riesgo no es que desaparezca la profesión, sino que se cierre la entrada.",
    nota: "Anthropic, informe de empleo 2026",
  },
  {
    cifra: "66%",
    rotulo: "Menos confianza",
    titulo: "El coste del «casi correcto»",
    texto:
      "El 66% de los desarrolladores señala como su mayor frustración el código que parece bien pero no lo está. El 45% tarda más en depurar código generado por IA. La verificación humana no es un residuo del pasado: es el nuevo cuello de botella.",
    nota: "Stack Overflow Developer Survey 2025",
  },
];
```

### 5.2. Render

```tsx
<div className="cambios">
  {cambios.map((cambio) => (
    <article className="cambio" key={cambio.titulo}>
      <span className="cambio__cifra">{cambio.cifra}</span>
      <span className="cambio__rotulo">{cambio.rotulo}</span>
      <h3>{cambio.titulo}</h3>
      <p>{cambio.texto}</p>
      <small>{cambio.nota}</small>
    </article>
  ))}
</div>

<div className="cierre">
  <p className="seccion__rotulo">Lo que no cambió</p>
  <p className="cierre__grande">
    Decidir qué construir, comprobar que funciona y responder cuando falla.
  </p>
</div>
```

### 5.3. Decisiones

- **Array local**: las tres fichas son estables y no se reutilizan fuera de la página. Extraerlas a `data/changes.ts` añadiría un archivo sin beneficio inmediato. Queda como deuda.
- **`<small>` para la nota**: expresa visual y semánticamente que es una nota secundaria. Si se necesita una fuente enlazable, se cambiará a `<a>`.
- **Tres fichas, no cuatro**: el diseño mantiene una rejilla de tres columnas en escritorio. Añadir una cuarta obliga a revisar el CSS.
- **Cierre separado**: «Lo que no cambió» no es una ficha más; es la conclusión de la sección.

---

## 6. Estilos

### Clases principales

| Clase | Función |
| --- | --- |
| `.nota` | Rejilla texto + cifras del dato central. |
| `.nota__texto` | Texto y enlace. |
| `.nota__cifras` | Lista de tres cifras. |
| `.libro` | Tabla de intereses. |
| `.libro__cabecera` | Cabecera de columnas. |
| `.asiento` | Fila/rejilla de empresa. |
| `.asiento__empresa` | Monograma, nombre y etiqueta. |
| `.asiento__cita` | Cita y autor. |
| `.asiento__interes` | Texto del incentivo. |
| `.aclaracion` | Nota metodológica. |
| `.cambios` | Rejilla de tres fichas. |
| `.cambio` | Ficha individual. |
| `.cierre` | Conclusión. |
| `.descargo` | Descargo de la sección de fuentes. |

### Responsive

- **1100/980 px**: ajustes de rejilla y tipografía.
- **860 px**: `.libro__cabecera` oculta; `.asiento` apilado; `[data-label]::before` visible; `.cambios` a una columna; `.cambio` con borde inferior.
- **720 px**: `.aclaracion` a una columna; ajustes de titulares.
- **480 px**: ajustes finales de tamaño.

### Impresión

`@media print` elimina navegación y barra de progreso, y asegura contraste. La tabla de intereses debe imprimirse con su cabecera y sus filas.

---

## 7. Accesibilidad

- La tabla ARIA permite navegar por filas y columnas con lector de pantalla.
- `aria-label` describe la tabla.
- Los monogramas son decorativos (`aria-hidden`).
- Las citas usan `<blockquote>` y `<cite>`.
- Las cifras usan `<dl>`/`<dt>`/`<dd>`.
- El enlace a `#anthropic-s1` es un enlace real, con foco visible.
- El color de `data-tone` no es la única señal de identidad.
- En móvil, `data-label` añade contexto visible a cada celda.
- Los encabezados mantienen la jerarquía (`h2` de sección, `h3` de empresa/ficha).

### Pruebas manuales

1. Recorrer `#intereses` con lector de pantalla y comprobar que anuncia tabla, columnas y filas.
2. Navegar con Tab por el enlace a la cronología y por los enlaces de fuentes.
3. Comprobar el contraste de `.asiento__cita`, `.asiento__interes` y `.cambio small`.
4. Revisar a 360 px que `data-label` se ve y no hay scroll horizontal.
5. Imprimir y comprobar que la tabla no pierde la cabecera.

---

## 8. Rendimiento

- Todo el contenido se renderiza en servidor.
- No hay imágenes ni gráficos.
- El array de incentivos tiene seis elementos; el de cambios, tres.
- No hay JavaScript adicional.
- Las únicas peticiones externas son las fuentes de Google y los enlaces de fuentes (solo al hacer clic).

---

## 9. Alternativas descartadas

| Alternativa | Por qué se descartó |
| --- | --- |
| `<table>` HTML nativo | El diseño de filas con cita y monograma no encaja; se optó por ARIA sobre una rejilla. |
| Librería de tablas | Innecesaria para seis filas. |
| Gráfico de barras del 90% | Añade dependencia y no aporta más que la cifra. |
| Calculadora de empleo | Fuera de alcance y contraria al tono editorial. |
| Extraer `cambios` a `data/` | No hay reutilización; se deja como deuda. |
| Enlazar cada cita a una fuente individual | Hoy la fuente está en el listado final y en la cronología; se valorará si crece. |
| Acusar de mentira | Contradice la constitución. |

---

## 10. Archivos afectados

| Archivo | Cambio |
| --- | --- |
| `app/page.tsx` | Secciones `#dato`, `#intereses`, `#cambios`, nota metodológica, descargo y array `cambios`. |
| `data/incentives.ts` | Seis empresas con promesa e incentivo. |
| `data/sources.ts` | Fuentes citadas. |
| `data/timeline.ts` | Asiento `anthropic-s1` y datos relacionados. |
| `app/globals.css` | `.nota`, `.libro`, `.asiento`, `.cambios`, `.cambio`, `.cierre`, `.aclaracion`, `.descargo`, responsive, impresión. |
| `spec/features/003-seccion-realidad/*` | Documentación. |

---

## 11. Verificación

### Automática

```bash
npm run typecheck
npm run build
```

### Manual

1. Abrir `http://localhost:3000#dato` y comprobar titular, texto y cifras.
2. Comprobar el enlace a `#anthropic-s1`.
3. Abrir `#intereses` y comprobar las seis filas y sus cuatro columnas.
4. Comprobar que cada fila tiene empresa, qué vende, promesa e incentivo.
5. Comprobar la nota metodológica.
6. Revisar la tabla con lector de pantalla.
7. Abrir `#cambios` y comprobar las tres fichas y el cierre.
8. Revisar a 360, 768 y 1280 px.
9. Revisar la impresión.
10. Comprobar que todos los enlaces externos abren en pestaña nueva con `rel`.
11. Buscar en el texto cualquier atribución de mentira y confirmar que no existe.
12. Confirmar que la fecha de corte de fuentes es 19 de noviembre de 2026.

### Evidencia esperada

- Salida de `typecheck` y `build`.
- Captura de las tres secciones en escritorio y móvil.
- Confirmación de la tabla accesible.

---

## 12. Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| Mezclar código con empleo | Texto explícito y revisión editorial. |
| Tratar el S-1 como auditoría | Decir «el folleto dice» y mantener el matiz. |
| Acusar de fraude | Nota metodológica y descargo. |
| Tabla inaccesible | ARIA + `data-label` + revisión con lector. |
| Cifras sin fuente | `sources.ts` y notas en cada ficha. |
| Texto demasiado largo en móvil | Fichas apiladas y tipografía ajustada. |
| Enlaces caídos | Revisión periódica. |

---

## 13. Futuro

- Extraer `cambios` a `data/changes.ts` con `sources` propias.
- Añadir URL de fuente a cada ficha de cambio.
- Validar que cada cita de `incentives` tenga una fuente en `sources`.
- Añadir una nota sobre la calidad metodológica de los estudios citados.
- Revisar las cifras si se publican datos posteriores al 19.11.2026.
- Evaluar una versión imprimible de la tabla de intereses.

---

## 14. Trazabilidad

| Requisito | Implementación |
| --- | --- |
| RF-001 | `<section id="dato">` + `h2#dato-titulo`. |
| RF-002 | `.nota__texto > p`. |
| RF-003 | `.nota__cifras` con tres `<div>`. |
| RF-004 | Enlace `href="#anthropic-s1"`. |
| RF-005 | `<section id="intereses">` + rótulo y titular. |
| RF-006 | `incentives.map`. |
| RF-007 | Columnas de `.asiento`. |
| RF-008 | `<blockquote>` + `<cite>`. |
| RF-009 | Campo `incentive`. |
| RF-010 | `data-tone={item.tone}`. |
| RF-011 | `.aclaracion`. |
| RF-012 | `role="table"`, `row`, `columnheader`, `rowheader`, `cell`. |
| RF-013 | `data-label` + CSS a 860 px. |
| RF-014 | `<section id="cambios">` + titular. |
| RF-015 | Array `cambios` con tres elementos. |
| RF-016 | Render de cifra, rótulo, título, texto y nota. |
| RF-017 | `.cierre`. |
| RF-018 | `sources.map` + `rel="noopener noreferrer"`. |
| RF-019 | `.descargo`. |
| RF-020 | Texto de corte en `#fuentes`. |
