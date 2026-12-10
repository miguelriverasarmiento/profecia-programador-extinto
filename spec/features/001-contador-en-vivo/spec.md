# 001 — Contador en vivo del expediente

- **Estado**: Implementado
- **Tipo**: Feature de portada / datos derivados
- **Depende de**: `data/timeline.ts`, `data/sources.ts`
- **Implementación**: `app/page.tsx`, `app/globals.css`
- **Última revisión**: 1 de diciembre de 2026

---

## 1. Contexto

La portada necesita abrir el expediente con un saldo: cuántas promesas se han anotado, cuántas fallaron dentro de su plazo, cuántas fueron rectificadas, cuántas siguen abiertas y cuántos programadores «faltan». Ese bloque se llama **Registro de promesas** y funciona como la primera prueba de la tesis.

El riesgo editorial es evidente: si las cifras se escriben a mano, se desincronizan en cuanto se añade o se corrige un asiento. La solución es derivarlas de la fuente de verdad.

> **Definición de «en vivo»**: en esta feature significa **derivado de `data/timeline.ts` y `data/sources.ts` en cada render**, no escrito a mano. No significa que un reloj, una API o un websocket actualicen las cifras en el navegador. El sitio es estático y el saldo se calcula en el servidor.

---

## 2. Objetivo

Mostrar en la portada un resumen cuantitativo del expediente que:

1. Sea siempre coherente con la cronología.
2. No requiera editar JSX al añadir, quitar o reclasificar un asiento.
3. Distinga con claridad los datos derivados de la afirmación editorial.
4. Refuerce la tesis sin convertir la página en un dashboard.

---

## 3. Usuarios y escenarios

### US-001 — Lector que llega por primera vez

Como lector, quiero ver en pocos segundos el balance del expediente para decidir si me interesa la cronología.

### US-002 — Editor que actualiza datos

Como editor, quiero añadir un asiento en `data/timeline.ts` y que el saldo se actualice solo, sin tocar la portada.

### US-003 — Lector que desconfía del titular

Como lector escéptico, quiero que cada cifra remita a una fuente y que el saldo distinga «fallida» de «en curso» y de «rectificada».

### US-004 — Lector con lector de pantalla

Como usuario de tecnología de asistencia, quiero que el bloque se anuncie como una lista de definiciones y que el tampón decorativo no se lea.

---

## 4. Alcance

### Incluye

- Bloque «Registro de promesas» en la portada.
- Fecha de cierre visible.
- Cinco filas de saldo.
- Nota con el número de asientos documentados.
- Enlace a las fuentes con su número.
- Tampón «Sin cumplir» decorativo.
- Estilos responsive, de impresión y de movimiento reducido.

### No incluye

- Contador que avance con el reloj.
- Animación de números (odómetro).
- Actualización por API, polling o websockets.
- Filtros del saldo.
- Comparación histórica del saldo a lo largo del tiempo.
- Gráficos o sparklines.
- Persistencia de ningún tipo.

---

## 5. Requisitos funcionales

### RF-001 — Bloque de portada

La portada debe incluir un `<aside>` con el título «Registro de promesas» y una fecha de cierre visible.

### RF-002 — Cinco filas de saldo

El bloque debe mostrar exactamente estas cinco filas, en este orden:

1. Predicciones anotadas
2. Fallidas dentro de su plazo
3. Rectificadas por su autor
4. Todavía en plazo
5. Programadores que faltan

### RF-003 — Predicciones anotadas

El valor debe ser el número de entradas de `timeline` con `kind === "prediccion"`.

### RF-004 — Fallidas dentro de su plazo

El valor debe ser el número de entradas con `verdict === "fallida"`. No debe contarse una entrada `matizada`, `encurso` o `giro` como fallida.

### RF-005 — Rectificadas por su autor

El valor debe ser el número de entradas con `verdict === "giro"`. Se cuenta el veredicto, no el `kind`: una predicción rectificada cuenta aquí aunque su `kind` siga siendo `prediccion`.

### RF-006 — Todavía en plazo

El valor debe ser el número de entradas con `verdict === "encurso"`.

### RF-007 — Asientos documentados

La nota del bloque debe indicar el total de entradas de `timeline` (`timeline.length`) como «asientos documentados».

### RF-008 — Programadores que faltan

El valor debe ser `0`, fijo, como afirmación editorial de cierre. No se deriva de los datos y no debe presentarse como una medición. La nota metodológica y el contexto de la página explican la tesis.

### RF-009 — Enlace a fuentes

El enlace «Ver las N fuentes» debe usar `sources.length`; no debe escribirse el número a mano.

### RF-010 — Fecha de corte

La fecha de cierre debe ser la misma que la del resto del sitio: **19 de noviembre de 2026**. En la implementación actual aparece como `19.11.2026` en la cabecera del saldo, la edición y el tampón, y como «19 de noviembre de 2026» en la sección de fuentes y los metadatos.

### RF-011 — Render en servidor

El bloque debe formar parte del HTML renderizado. No debe depender de JavaScript para mostrar las cifras.

### RF-012 — Sin cifras manuales

Las cifras de RF-003 a RF-007 y RF-009 deben calcularse a partir de los datos. La única cifra editorial permitida es el `0` de RF-008.

### RF-013 — Tampón decorativo

El tampón «Sin cumplir» debe ser decorativo (`aria-hidden="true"`), con la fecha del cierre. No debe ser el único lugar donde se comunica el veredicto.

---

## 6. Requisitos no funcionales

### RNF-001 — Accesibilidad semántica

El bloque debe usar una lista de definiciones (`<dl>` con `<dt>`/`<dd>`), un título asociado con `aria-labelledby` y una jerarquía de encabezados coherente.

### RNF-002 — Contraste y foco

El texto y los enlaces deben cumplir contraste suficiente; el foco debe ser visible con `:focus-visible`.

### RNF-003 — Responsive

El bloque debe leerse a 360 px, 768 px y 1280 px sin solapamientos. En pantallas estrechas, el tampón no debe tapar cifras ni texto.

### RNF-004 — Movimiento reducido

La animación de estampación del tampón solo puede ejecutarse dentro de `@media (prefers-reduced-motion: no-preference)`. Con `reduce`, el contenido debe ser visible y estático.

### RNF-005 — Impresión

El saldo debe imprimirse con contraste y sin elementos decorativos que interfieran.

### RNF-006 — Mantenibilidad

El cálculo debe vivir en `app/page.tsx` a partir de `timeline`, sin duplicar la lógica en el componente de la cronología.

### RNF-007 — Rendimiento

El bloque no debe añadir JavaScript de cliente. Se renderiza en el servidor.

---

## 7. Criterios de aceptación

### CA-001 — Saldo con los datos actuales

```gherkin
Dado que data/timeline.ts contiene 13 asientos
Y 6 tienen kind "prediccion"
Y 2 tienen verdict "fallida"
Y 2 tienen verdict "giro"
Y 1 tiene verdict "encurso"
Cuando se renderiza la portada
Entonces el saldo muestra 6, 2, 2, 1 y 0
Y la nota dice "13 asientos documentados"
```

### CA-002 — Nueva predicción

```gherkin
Dado que se añade una entrada con kind "prediccion" y verdict "encurso"
Cuando se vuelve a renderizar la portada
Entonces "Predicciones anotadas" aumenta en 1
Y "Todavía en plazo" aumenta en 1
Y el total de asientos aumenta en 1
Sin editar app/page.tsx
```

### CA-003 — Predicción rectificada

```gherkin
Dado que una entrada pasa de verdict "fallida" a verdict "giro"
Cuando se renderiza la portada
Entonces "Fallidas dentro de su plazo" disminuye en 1
Y "Rectificadas por su autor" aumenta en 1
```

### CA-004 — Predicción matizada

```gherkin
Dado que una entrada tiene verdict "matizada"
Cuando se calcula el saldo
Entonces no se cuenta como fallida
Y no se cuenta como en curso
Y no se cuenta como rectificada
```

### CA-005 — Fuentes

```gherkin
Dado que data/sources.ts contiene 13 fuentes
Cuando se renderiza la portada
Entonces el enlace dice "Ver las 13 fuentes"
```

### CA-006 — Sin JavaScript

```gherkin
Dado que el navegador tiene JavaScript desactivado
Cuando se carga la portada
Entonces el saldo y sus cifras siguen visibles
```

### CA-007 — Fecha coherente

```gherkin
Dado que el corte de datos es el 19 de noviembre de 2026
Cuando se revisa la portada, la cabecera, los metadatos y las fuentes
Entonces todas las fechas de corte coinciden
```

### CA-008 — Accesibilidad

```gherkin
Dado un lector de pantalla
Cuando recorre el bloque
Entonces escucha el título "Registro de promesas"
Y cada cifra con su etiqueta
Y no escucha el tampón decorativo
```

### CA-009 — Movimiento reducido

```gherkin
Dado prefers-reduced-motion: reduce
Cuando se carga la portada
Entonces el tampón aparece sin animación
Y todo el contenido es visible
```

---

## 8. Contrato de datos y semántica

| Fila | Expresión | Valor actual | Nota |
| --- | --- | --- | --- |
| Predicciones anotadas | `timeline.filter(e => e.kind === "prediccion").length` | 6 | Incluye predicciones fallidas, matizadas, en curso y rectificadas. |
| Fallidas dentro de su plazo | `timeline.filter(e => e.verdict === "fallida").length` | 2 | No incluye `matizada` ni `encurso`. |
| Rectificadas por su autor | `timeline.filter(e => e.verdict === "giro").length` | 2 | Incluye una entrada `kind: "giro"` y una `kind: "prediccion"` con `verdict: "giro"`. |
| Todavía en plazo | `timeline.filter(e => e.verdict === "encurso").length` | 1 | Mostaque, plazo 2028. |
| Programadores que faltan | `0` | 0 | Afirmación editorial, no dato derivado. |
| Asientos documentados | `timeline.length` | 13 | Incluye origen, predicciones, evidencias, giros y cierre. |
| Fuentes | `sources.length` | 13 | Se muestra en el enlace de la portada. |

### Reglas de interpretación

- **Predicción** es un `kind`; **veredicto** es un juicio. No se mezclan.
- Un asiento puede ser `kind: "prediccion"` y `verdict: "giro"`; cuenta como predicción y como rectificación, no como fallida.
- Un asiento `kind: "evidencia"` con `verdict: "matizada"` no es una predicción ni una fallida.
- El cierre (`kind: "cierre"`) no se cuenta en ninguna fila, pero sí en el total de asientos.
- El `0` de «Programadores que faltan» es una tesis, no un conteo. Si se quisiera convertir en dato, habría que definir una fuente y un método, y cambiar esta spec.

---

## 9. Casos límite

| Caso | Comportamiento esperado |
| --- | --- |
| `timeline` vacío | El saldo muestra 0 en las cuatro filas derivadas y la nota «0 asientos». No debe haber división por cero ni error. |
| Entrada con veredicto desconocido | TypeScript lo impide (`Verdict` es una unión cerrada). Si se añade un veredicto, hay que actualizar el tipo, las etiquetas y esta spec. |
| Entrada duplicada | No afecta al saldo, pero rompe las anclas de la cronología. Se detecta en revisión manual. |
| Fuente eliminada | `sources.length` baja y el enlace se actualiza; la revisión debe comprobar que no queda una cita huérfana. |
| Fecha de corte cambiada | Debe cambiarse en portada, cabecera, metadatos, fuentes y tampón. |
| Texto largo en una etiqueta | El `dl` debe envolver sin romper la rejilla; revisar a 360 px. |
| Impresión | El tampón no debe generar una página extra ni tapar el saldo. |

---

## 10. Riesgos

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Interpretar «en vivo» como un reloj | Expectativa incorrecta y posible feature no pedida. | Definición explícita en este documento y en el roadmap. |
| Contar `kind` en lugar de `verdict` | Cifras editorialmente falsas. | Tabla de semántica y criterios CA-003/CA-004. |
| Añadir una cifra a mano | Deriva con los datos. | Revisión de código y checklist. |
| Confundir el `0` editorial con un dato | Pérdida de rigor. | Se explica en la nota y en la metodología. |
| Tampón que tapa contenido en móvil | Mala lectura. | Revisión a 360 px y reglas responsive. |

---

## 11. Métricas de éxito

- 0 cifras derivadas escritas a mano.
- 0 discrepancias entre el saldo y `data/timeline.ts` en la revisión.
- El bloque se ve sin JavaScript.
- El bloque pasa la revisión a 360/768/1280 px.
- El tampón no se anima con `prefers-reduced-motion: reduce`.

---

## 12. Preguntas abiertas

1. ¿Se quiere en el futuro un contador que avance con el reloj? Si sí, debe ser una spec nueva (001b), con componente cliente, fallback sin JS y decisión sobre qué se cuenta (días desde ChatGPT, tiempo hasta 2028, etc.).
2. ¿Debe el saldo mostrar también el número de evidencias? Hoy no se muestra para no convertir la portada en un panel.
3. ¿Debe el `0` editorial convertirse en un dato calculado? No mientras no exista una definición verificable de «programadores que faltan».

---

## 13. Trazabilidad

| Elemento | Archivo |
| --- | --- |
| Cálculo del saldo | `app/page.tsx` (constantes `predicciones`, `fallidas`, `giros`, `enPlazo`) |
| Datos | `data/timeline.ts` |
| Fuentes | `data/sources.ts` |
| Estilos | `app/globals.css` (`.saldo`, `.tampon`, responsive, impresión) |
| Metadatos y fecha | `app/layout.tsx` |
| Reglas editoriales | `AGENTS.md`, `spec/constitution/mission.md` |
