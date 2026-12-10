# 003 — Sección realidad

- **Estado**: Implementado
- **Tipo**: Feature editorial / evidencia, intereses y cambios
- **Depende de**: `app/page.tsx`, `data/incentives.ts`, `data/sources.ts`, `data/timeline.ts`
- **Implementación**: secciones `#dato`, `#intereses` y `#cambios` en `app/page.tsx`
- **Última revisión**: 1 de diciembre de 2026

---

## 1. Contexto

La cronología documenta lo que se dijo. La sección realidad responde a la otra mitad de la tesis: **qué pasó** y **a quién le convenía el relato**.

Se compone de tres bloques:

1. **El dato que rompe el relato** (`#dato`): el 90% del código de Anthropic escrito por Claude, su plantilla multiplicada por cinco y la caída de la contratación junior.
2. **¿A quién le convenía el relato?** (`#intereses`): un libro de seis empresas con lo que venden, la promesa que hicieron y el incentivo estructural que las conecta.
3. **Lo que sí cambió** (`#cambios`): tres desplazamientos reales —más código, menos entrada y menos confianza— y una frase final sobre lo que no cambió.

La sección debe sostener una tesis crítica sin convertirse en una acusación de fraude. La nota metodológica es tan importante como las cifras.

---

## 2. Objetivo

Ofrecer al lector:

1. Un dato central que contradiga la lectura simplista de «la IA eliminó a los programadores».
2. Un mapa de intereses comerciales que explique por qué el relato era atractivo.
3. Un balance honesto de lo que sí cambió en la profesión.
4. Una conclusión que distinga tarea de puesto y código de empleo.
5. Fuentes verificables para cada afirmación.

---

## 3. Usuarios y escenarios

### US-001 — Lector convencido por el titular

Como lector, quiero ver el dato que rompe la historia de la desaparición para entender por qué la tesis no es solo una opinión.

### US-002 — Lector que sospecha del hype

Como lector, quiero ver qué vendía cada empresa que anunció la desaparición y qué ganaba con ese relato, sin que se me pida creer que mentían.

### US-003 — Desarrollador que vive el cambio

Como desarrollador, quiero reconocer lo que sí cambió —más revisión, menos entrada, más desconfianza— para no sentir que el sitio niega mi experiencia.

### US-004 — Lector que quiere fuentes

Como lector, quiero que las cifras tengan una fuente y que la nota metodológica explique sus límites.

### US-005 — Lector en móvil

Como lector en móvil, quiero que la tabla de intereses se convierta en fichas legibles, con etiquetas claras para cada dato.

---

## 4. Alcance

### Incluye

- Sección `#dato` con titular, texto, tres cifras y enlace a la cronología.
- Sección `#intereses` con seis empresas, tabla accesible y nota metodológica.
- Sección `#cambios` con tres fichas y cierre «Lo que no cambió».
- Fuentes enlazadas desde la cronología y el listado final.
- Diseño responsive: tabla en escritorio, fichas apiladas en móvil.
- Estilos de impresión y movimiento reducido.

### No incluye

- Gráficos, dashboards o calculadoras interactivas.
- Comparación automática de empresas.
- Datos en tiempo real.
- Afirmaciones sobre intenciones personales o fraude.
- Una sección de comentarios o debate.
- Nuevas fuentes sin revisión editorial.
- Una página independiente para cada empresa.

---

## 5. Requisitos funcionales

### 5.1. Dato central (`#dato`)

#### RF-001 — Sección y titular

Debe existir una sección con `id="dato"` y un titular «El 90% del código no eliminó al 90% de los ingenieros.».

#### RF-002 — Texto explicativo

El texto debe explicar que el folleto S-1 de Anthropic declara que Claude escribió más del 90% de las contribuciones al código en septiembre de 2026, y que la plantilla creció más de cinco veces desde finales de 2024.

#### RF-003 — Cifras

Debe mostrarse una lista de definiciones con:

- `90%` — código de Anthropic escrito por Claude en septiembre de 2026.
- `5x` — plantilla desde finales de 2024; unos 5.300 empleados.
- `27→9%` — caída de la contratación técnica junior.

#### RF-004 — Enlace interno

Debe incluir un enlace «Ver el asiento en la cronología» hacia `#anthropic-s1`.

### 5.2. Libro de intereses (`#intereses`)

#### RF-005 — Sección y encabezado

Debe existir una sección con `id="intereses"`, rótulo «Sigue el incentivo» y titular «¿A quién le convenía el relato?».

#### RF-006 — Seis empresas

Debe mostrarse una fila por cada elemento de `incentives`:

1. NVIDIA
2. Anthropic
3. Microsoft / GitHub
4. Google
5. Meta
6. Stability AI

#### RF-007 — Columnas

Cada fila debe mostrar:

- Empresa (nombre, monograma y etiqueta).
- Qué vende.
- La promesa (cita y autor).
- El incentivo.

#### RF-008 — Cita y autor

La promesa debe mostrarse como cita textual con su autor y año. No debe atribuirse una frase a quien no la dijo.

#### RF-009 — Incentivo estructural

El texto del incentivo debe explicar el conflicto de interés comercial, no una intención personal. No debe usar la palabra «mintió» ni equivalentes.

#### RF-010 — Color por empresa

Cada fila debe llevar `data-tone` con el tono definido en `incentives.ts` (`lime`, `amber`, `red`, `cyan`, `violet`, `muted`) para el filete decorativo. El color no debe ser la única forma de identificar la empresa.

#### RF-011 — Nota metodológica

Debe mostrarse una nota que aclare que el sitio no afirma que los directivos mintieran, sino que señala un conflicto de interés estructural y un sesgo de hype. La verificación está en el contraste entre predicción y resultado.

#### RF-012 — Tabla accesible

El contenedor debe usar `role="table"` con `aria-label="Empresas, promesas e incentivos"`. La cabecera debe usar `role="row"` y `role="columnheader"`. Cada fila debe usar `role="row"`, y sus celdas `role="rowheader"` o `role="cell"`.

#### RF-013 — Etiquetas en móvil

En pantallas estrechas, cada celda debe mostrar su etiqueta mediante `data-label` («Qué vende», «La promesa», «El incentivo»), porque la cabecera de la tabla se oculta.

### 5.3. Cambios (`#cambios`)

#### RF-014 — Sección y titular

Debe existir una sección con `id="cambios"`, rótulo «Lo que sí cambió» y titular «La profesión no murió. Se endureció.».

#### RF-015 — Tres fichas

Deben mostrarse exactamente tres fichas:

| Cifra | Rótulo | Título | Nota |
| --- | --- | --- | --- |
| `+30%` | Más código | Más líneas, más revisión | Chen & Stratton (2026), vía StackChief |
| `27→9%` | Menos entrada | La puerta se estrechó | Anthropic, informe de empleo 2026 |
| `66%` | Menos confianza | El coste del «casi correcto» | Stack Overflow Developer Survey 2025 |

#### RF-016 — Contenido de cada ficha

Cada ficha debe incluir cifra, rótulo, título, texto y nota de fuente. El texto debe distinguir el dato de su interpretación.

#### RF-017 — Cierre

Debe mostrarse un bloque final con el rótulo «Lo que no cambió» y la frase «Decidir qué construir, comprobar que funciona y responder cuando falla.».

### 5.4. Fuentes y método

#### RF-018 — Fuentes

Las cifras deben remitir a fuentes públicas. El listado final de `sources` debe incluir las fuentes citadas y abrir cada enlace en pestaña nueva con `rel="noopener noreferrer"`.

#### RF-019 — Descargo

Debe mantenerse el descargo que aclara que la tesis es crítica con el hype, no una acusación de fraude, y que las empresas citadas hacen productos útiles.

#### RF-020 — Fecha de corte

La sección de fuentes debe indicar el corte de datos: 19 de noviembre de 2026.

---

## 6. Requisitos no funcionales

### RNF-001 — Legibilidad

Los textos deben ser claros, en español, sin jerga innecesaria. Las cifras deben tener contexto y no presentarse como sentencias aisladas.

### RNF-002 — Rigor

Las cifras deben ser atribuibles. Los datos autodeclarados (S-1) deben identificarse como tales. No se deben mezclar porcentajes de código con porcentajes de empleo.

### RNF-003 — Responsive

A 860 px o menos:

- La cabecera del libro de intereses se oculta.
- Cada fila se convierte en una ficha apilada.
- Las etiquetas `data-label` aparecen.
- Las fichas de cambios pasan a una columna.

A 720 px o menos:

- El bloque de cierre y los textos se ajustan.
- No debe haber scroll horizontal.

### RNF-004 — Accesibilidad

- La tabla debe ser navegable y comprensible con lector de pantalla.
- Las citas deben usar `<blockquote>` y `<cite>`.
- Los encabezados deben respetar la jerarquía.
- Las cifras deben leerse con su etiqueta.
- El color no debe ser la única señal.
- El foco debe ser visible.

### RNF-005 — Impresión

Las tres secciones deben imprimirse con contraste, sin navegación ni controles.

### RNF-006 — Movimiento

No hay animaciones en esta sección. Se respeta `prefers-reduced-motion` en el resto del sitio.

### RNF-007 — Mantenibilidad

Los datos de intereses deben vivir en `data/incentives.ts`. Las fuentes, en `data/sources.ts`. Las tres fichas de cambios viven hoy en `app/page.tsx`; si crecen, se extraerán a `data/changes.ts`.

---

## 7. Criterios de aceptación

### CA-001 — Dato central

```gherkin
Dado que se carga la sección #dato
Entonces se lee el titular "El 90% del código no eliminó al 90% de los ingenieros."
Y se muestran las cifras 90%, 5x y 27→9%
Y el enlace "Ver el asiento en la cronología" apunta a #anthropic-s1
```

### CA-002 — Enlace interno

```gherkin
Dado el enlace de #dato
Cuando se activa
Entonces el navegador desplaza al asiento anthropic-s1 de la cronología
```

### CA-003 — Seis empresas

```gherkin
Dado data/incentives.ts con seis elementos
Cuando se renderiza #intereses
Entonces se muestran seis filas
Y cada una tiene empresa, qué vende, promesa e incentivo
```

### CA-004 — Tabla accesible

```gherkin
Dado un lector de pantalla
Cuando recorre #intereses
Entonces se anuncia una tabla
Y se anuncian las columnas Empresa, Qué vende, La promesa y El incentivo
Y cada fila se asocia con su empresa
```

### CA-005 — Nota metodológica

```gherkin
Dado que se lee la sección de intereses
Entonces aparece la nota "Este sitio no afirma que los directivos mintieran"
Y se explica el conflicto de interés estructural
```

### CA-006 — Cambios

```gherkin
Dado que se carga #cambios
Entonces se muestran tres fichas: +30%, 27→9% y 66%
Y cada una tiene título, texto y nota de fuente
Y se lee el cierre "Decidir qué construir, comprobar que funciona y responder cuando falla."
```

### CA-007 — Responsive

```gherkin
Dado un viewport de 360 px
Cuando se recorre #intereses
Entonces la cabecera de la tabla no se muestra
Y cada fila se lee como ficha apilada
Y aparece la etiqueta "Qué vende", "La promesa" o "El incentivo" antes de cada dato
Y no hay scroll horizontal
```

### CA-008 — Fuentes

```gherkin
Dado el listado de fuentes
Cuando se activa un enlace
Entonces se abre en pestaña nueva
Y tiene rel="noopener noreferrer"
```

### CA-009 — Sin acusación de fraude

```gherkin
Dado el texto de la sección
Cuando se busca una atribución de mentira
Entonces no se encuentra
Y sí se encuentra una explicación de conflicto de interés estructural
```

### CA-010 — Impresión

```gherkin
Dado que se imprime la página
Cuando se revisa la sección realidad
Entonces las cifras, las citas y el cierre se imprimen con contraste
Y no aparecen controles de navegación
```

---

## 8. Contrato de datos

### 8.1. `Incentive`

| Campo | Uso |
| --- | --- |
| `company` | Nombre visible y `key` de React. |
| `monogram` | Decorativo; `aria-hidden`. |
| `tone` | Color del filete vía `data-tone`. |
| `sells` | Columna «Qué vende». |
| `author` | Autor y año de la cita. |
| `quote` | Cita textual de la promesa. |
| `incentive` | Explicación del conflicto estructural. |
| `tag` | Etiqueta corta de la empresa. |

### 8.2. `SourceLink`

| Campo | Uso |
| --- | --- |
| `outlet` | Medio o institución. |
| `title` | Título del enlace. |
| `url` | URL pública. |
| `note` | Contexto y fecha. |

### 8.3. `cambios` (local)

| Campo | Uso |
| --- | --- |
| `cifra` | Dato destacado. |
| `rotulo` | Categoría corta. |
| `titulo` | Titular de la ficha. |
| `texto` | Explicación. |
| `nota` | Fuente o contexto. |

---

## 9. Casos límite

| Caso | Comportamiento esperado |
| --- | --- |
| `incentives` vacío | La tabla no debe renderizar filas; la sección quedaría sin contenido. Debe revisarse antes de publicar. |
| Empresa sin `tone` | TypeScript lo impide; si se añade un tono nuevo, actualizar CSS y tipo. |
| Cita con comillas internas | Debe escaparse correctamente en JSX. |
| Texto largo en «El incentivo» | Debe envolver sin romper la rejilla; revisar a 360 px. |
| Enlace de fuente caído | Debe sustituirse o anotarse; no dejar un enlace roto. |
| Cifra actualizada | Debe cambiar en `app/page.tsx`, en la cronología si aplica y en las fuentes. |
| Nuevo cambio | Añadir al array `cambios` y revisar el responsive de tres a cuatro fichas. |
| Impresión | La tabla debe imprimirse legible, sin cabecera oculta. |

---

## 10. Riesgos

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Mezclar código generado con empleo | La tesis pierde rigor. | RF-003/RF-016 y revisión editorial. |
| Atribuir intenciones | Acusación no probada. | Nota metodológica y RF-009. |
| S-1 tratado como auditoría | Sobrestimar el dato. | Identificarlo como autodeclarado en el texto. |
| Cifras desactualizadas | Pérdida de credibilidad. | Fecha de corte y revisión periódica. |
| Tabla inaccesible en móvil | Mala experiencia. | `data-label` y fichas apiladas. |
| Dependencia de una sola fuente | Fragilidad. | Cruzar con Stack Overflow, BLS y Octoverse. |
| Exceso de texto | La sección se vuelve pesada. | Fichas y columnas; recortar lo que no aporte. |

---

## 11. Métricas de éxito

- 6 empresas en el libro de intereses.
- 3 cifras en `#dato` y 3 fichas en `#cambios`.
- 1 nota metodológica visible.
- 1 enlace funcional a `#anthropic-s1`.
- 0 afirmaciones de fraude.
- 0 enlaces externos sin `rel`.
- Lectura correcta a 360/768/1280 px.
- Tabla comprensible con lector de pantalla.

---

## 12. Preguntas abiertas

1. ¿Debe cada ficha de cambio tener su propia URL de fuente en el modelo? Hoy solo tiene una nota textual.
2. ¿Debe `cambios` vivir en `data/changes.ts`? Sí, si crece o se reutiliza.
3. ¿Debe el libro de intereses incluir más empresas? Solo si hay una promesa y un incentivo verificables.
4. ¿Debe mostrarse el 45 % de desarrolladores que tardan más en depurar? Hoy está en el texto de la tercera ficha, no como cifra destacada.
5. ¿Debe actualizarse el dato central si Anthropic publica cifras nuevas? Sí, con revisión de fuentes y fecha de corte.

---

## 13. Trazabilidad

| Elemento | Archivo |
| --- | --- |
| Sección `#dato` | `app/page.tsx` |
| Sección `#intereses` | `app/page.tsx` + `data/incentives.ts` |
| Sección `#cambios` | `app/page.tsx` (array local `cambios`) |
| Nota metodológica | `app/page.tsx` (`.aclaracion`) |
| Descargo | `app/page.tsx` (`.descargo`) |
| Fuentes | `data/sources.ts` |
| Estilos | `app/globals.css` (`.nota`, `.libro`, `.asiento`, `.cambios`, `.cambio`, `.cierre`, `.aclaracion`, `.descargo`) |
| Reglas editoriales | `AGENTS.md`, `spec/constitution/mission.md` |
