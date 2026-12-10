# Plan técnico — 001 Contador en vivo del expediente

- **Feature**: [spec.md](spec.md)
- **Estado**: Implementado
- **Última revisión**: 1 de diciembre de 2026

---

## 1. Resumen de la solución

El saldo se calcula en `app/page.tsx`, un Server Component, a partir de `data/timeline.ts` y `data/sources.ts`. No hay componente cliente, estado, efecto ni fetching. Las cifras se renderizan en el HTML y se actualizan solas cuando cambia la fuente de datos.

La solución tiene tres piezas:

1. **Cálculo**: cuatro `filter` sobre `timeline` y un `length` para el total.
2. **Presentación**: un `<aside className="saldo">` con un `<dl>` de cinco filas.
3. **Estilos**: `.saldo`, `.tampon` y reglas responsive/impresión en `app/globals.css`.

---

## 2. Flujo

```text
data/timeline.ts
        │
        ├── filter(kind === "prediccion") ──► predicciones ──┐
        ├── filter(verdict === "fallida")  ──► fallidas     │
        ├── filter(verdict === "giro")     ──► giros        ├──► app/page.tsx ──► HTML del saldo
        ├── filter(verdict === "encurso")  ──► enPlazo      │
        └── length                         ──► asientos     ┘
                                                              │
data/sources.ts ──► length ──► enlace "Ver las N fuentes" ───┘
```

No hay paso de hidratación: el bloque es estático.

---

## 3. Implementación actual

### 3.1. Cálculo en el módulo

En `app/page.tsx`:

```tsx
const predicciones = timeline.filter((entry) => entry.kind === "prediccion");
const fallidas = timeline.filter((entry) => entry.verdict === "fallida");
const giros = timeline.filter((entry) => entry.verdict === "giro");
const enPlazo = timeline.filter((entry) => entry.verdict === "encurso");
```

Se calculan una vez por render del módulo, no dentro del JSX. Esto evita repetir la lógica y mantiene el componente legible.

### 3.2. Marcado

```tsx
<aside className="saldo" aria-labelledby="saldo-titulo">
  <div className="saldo__cabecera">
    <h2 id="saldo-titulo">Registro de promesas</h2>
    <span>Cerrado a 19.11.2026</span>
  </div>

  <dl className="saldo__lista">
    <div>
      <dt>Predicciones anotadas</dt>
      <dd>{predicciones.length}</dd>
    </div>
    {/* … */}
    <div className="saldo__total">
      <dt>Programadores que faltan</dt>
      <dd>0</dd>
    </div>
  </dl>

  <p className="saldo__nota">
    Saldo calculado sobre {timeline.length} asientos documentados.
    Cada cifra remite a una fuente pública.
  </p>

  <span className="tampon" aria-hidden="true">
    Sin cumplir
    <small>19 · 11 · 2026</small>
  </span>
</aside>
```

Decisiones de marcado:

- `<aside>` porque es un resumen tangencial al hilo principal, no el contenido central.
- `<dl>` porque cada cifra es una definición de su etiqueta.
- `<div>` intermedio dentro de `<dl>` para agrupar cada par `dt`/`dd` y aplicar rejilla.
- `aria-labelledby` enlaza el bloque con su título.
- El tampón lleva `aria-hidden="true"` porque es decorativo y su información ya está en el texto y en la sección de fuentes.

### 3.3. Enlace a fuentes

```tsx
<a className="enlace" href="#fuentes">
  Ver las {sources.length} fuentes
</a>
```

El número sale de `sources.length`. Si se añade o elimina una fuente, el texto cambia sin tocar el JSX.

### 3.4. Fecha de corte

La fecha se repite en cinco lugares de la implementación:

1. Cabecera: `Edición 001 / 19.11.2026`.
2. Saldo: `Cerrado a 19.11.2026`.
3. Tampón: `19 · 11 · 2026`.
4. Fuentes: `Corte de datos: 19 de noviembre de 2026`.
5. Metadatos: `publishedTime` y `modifiedTime` en `app/layout.tsx`.

No están centralizadas. Es una decisión aceptada por el tamaño del proyecto, pero implica una revisión manual. Una mejora futura sería exportar una constante `DATA_CUTOFF` desde `data/` y usarla en los textos que lo permitan.

---

## 4. Decisiones técnicas

### D001 — Derivar en render, no escribir a mano

**Decisión**: calcular las cifras con `filter` sobre `timeline`.

**Motivo**: el saldo debe ser una consecuencia de los datos, no una copia. Es la regla de `AGENTS.md` y evita la deriva editorial.

**Consecuencia**: cualquier cambio de clasificación en `data/timeline.ts` cambia el saldo sin tocar la portada.

### D002 — Cuatro cifras derivadas y una editorial

**Decisión**: derivar predicciones, fallidas, giros y en plazo; mantener `0` fijo en «Programadores que faltan».

**Motivo**: las cuatro primeras son conteos verificables. La quinta es una afirmación de la tesis: no hay una definición operativa de «programadores que faltan» que permita calcularla. Fingir que es un dato sería peor.

**Consecuencia**: la spec y la nota deben dejar claro que el `0` es editorial. No se presenta como una medición.

### D003 — Sin componente cliente

**Decisión**: no crear un `Counter` con `useState` ni animaciones.

**Motivo**: no hay interactividad que lo justifique. Un contador animado contradice el principio de diseño «solo la estampación del tampón» y añade hidratación innecesaria.

**Consecuencia**: el saldo funciona sin JavaScript. Si en el futuro se quiere un contador que avance, será una feature nueva con su propia spec.

### D004 — Mantener el cálculo en `app/page.tsx`

**Decisión**: no extraer un hook ni un componente para cuatro filtros.

**Motivo**: la lógica es trivial y se lee mejor junto al marcado que la usa. Extraerla añadiría un archivo sin beneficio.

**Consecuencia**: si el saldo se reutiliza en otra página, se extraerá a `lib/` o `data/` con una función pura y tests.

### D005 — El total de asientos va en la nota

**Decisión**: mostrar `timeline.length` en el texto de la nota, no como una sexta fila.

**Motivo**: el total no es una promesa ni un veredicto; es el denominador. La nota lo explica sin competir con las cinco filas.

**Consecuencia**: el bloque mantiene cinco filas y una nota; no se convierte en un panel de métricas.

---

## 5. Alternativas descartadas

| Alternativa | Por qué se descartó |
| --- | --- |
| Escribir las cifras directamente en el JSX | Se desincronizan y contradicen la regla del proyecto. |
| Calcular en un componente cliente con `useEffect` | Añade JavaScript y un parpadeo innecesario; el dato es estático. |
| Usar una API o CMS | El proyecto no tiene backend y no lo necesita. |
| Animación de odómetro | Rompe el lenguaje visual y el principio de movimiento reducido. |
| Gráfico de barras o donut | Convierte el expediente en dashboard y añade una dependencia. |
| Contar `kind` para las rectificaciones | Perdería la rectificación de Suleyman (`kind: "prediccion"`, `verdict: "giro"`). |
| Convertir «Programadores que faltan» en `timeline.length` menos algo | No hay una definición verificable; sería un dato inventado. |

---

## 6. Archivos afectados

| Archivo | Cambio |
| --- | --- |
| `app/page.tsx` | Cálculo, marcado del saldo, enlace a fuentes, fecha y tampón. |
| `data/timeline.ts` | Fuente de verdad; sin cambios para esta feature. |
| `data/sources.ts` | Fuente del número de fuentes. |
| `app/globals.css` | `.saldo`, `.saldo__lista`, `.saldo__nota`, `.tampon`, responsive, impresión, movimiento reducido. |
| `app/layout.tsx` | Fecha de corte en metadatos. |
| `spec/features/001-contador-en-vivo/*` | Documentación. |

---

## 7. Accesibilidad

- El bloque es un `<aside>` con `aria-labelledby="saldo-titulo"`.
- El título es `<h2>`; no compite con el `<h1>` de la portada.
- La lista es un `<dl>`; cada `<dt>` tiene su `<dd>`.
- El tampón es decorativo (`aria-hidden="true"`); la información está en el texto.
- El enlace a fuentes es un enlace real, con foco visible.
- El contraste del rojo sobre papel y de la tinta sobre papel cumple.
- En móvil, el tampón se reposiciona para no tapar cifras.
- Con `prefers-reduced-motion: reduce`, no hay animación.

### Comprobaciones manuales

1. Navegar con Tab: el enlace de fuentes y el botón de la cronología deben recibir foco visible.
2. Con un lector de pantalla, comprobar que el bloque se anuncia como lista de definiciones.
3. Con zoom al 200 %, comprobar que no hay solapamientos.
4. Imprimir: el saldo debe verse y el tampón no debe tapar texto.

---

## 8. Rendimiento

- El bloque no añade JavaScript de cliente.
- Los cuatro `filter` recorren un array de 13 elementos; el coste es despreciable.
- No hay imágenes ni fuentes adicionales para el saldo.
- El cálculo se hace en build/render estático.

Si `timeline` creciera a miles de entradas, el cálculo seguiría siendo barato, pero el bundle de la cronología sería el problema principal (ver plan 002).

---

## 9. Verificación

### Automática

```bash
npm run typecheck
npm run build
```

### Manual

1. Abrir `http://localhost:3000`.
2. Comprobar que el saldo muestra 6, 2, 2, 1 y 0 con los datos actuales.
3. Comprobar que la nota dice «13 asientos documentados».
4. Comprobar que el enlace dice «Ver las 13 fuentes» y lleva a `#fuentes`.
5. Añadir temporalmente una entrada `kind: "prediccion"`, `verdict: "encurso"` y verificar que el saldo sube en 1 en predicciones y en plazo; revertir.
6. Cambiar temporalmente una entrada de `fallida` a `giro` y verificar el movimiento entre filas; revertir.
7. Revisar a 360, 768 y 1280 px.
8. Revisar con `prefers-reduced-motion: reduce`.
9. Revisar la impresión.
10. Verificar que la fecha de corte coincide en cabecera, saldo, tampón, fuentes y metadatos.

### Evidencia esperada

- Captura o nota de la revisión responsive.
- Salida de `npm run typecheck` y `npm run build`.
- Confirmación de que el HTML del servidor contiene las cifras.

---

## 10. Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| Deriva entre el saldo y los datos | Cálculo derivado + revisión al añadir asientos. |
| Fechas de corte desincronizadas | Checklist de cinco ubicaciones. |
| Confusión del `0` editorial con un dato | Nota y spec explícitas. |
| Tampón que tapa contenido en móvil | Reglas responsive y revisión a 360 px. |
| Cambio de veredicto que altera el saldo sin querer | Revisar `data/timeline.ts` y el diff del saldo. |

---

## 11. Futuro

- **001b — Contador con reloj**: si se aprueba, deberá ser un componente cliente con `useEffect`, cálculo estable en servidor para el primer render y fallback sin JS. No se implementa ahora.
- **Centralizar la fecha de corte**: exportar `DATA_CUTOFF` y `DATA_CUTOFF_LABEL` desde `data/site.ts`, y usarlas en los textos. Requiere revisar los metadatos, que necesitan una fecha ISO.
- **Tests unitarios**: extraer `getSaldo(timeline)` y probar los conteos con Vitest.
- **Mostrar evidencias**: solo si se decide que el saldo debe crecer; hoy se prefiere mantener cinco filas.

---

## 12. Trazabilidad

| Requisito | Implementación |
| --- | --- |
| RF-001 | `<aside className="saldo">` + `aria-labelledby` |
| RF-002 | `<dl className="saldo__lista">` con cinco `<div>` |
| RF-003 | `predicciones` en `app/page.tsx` |
| RF-004 | `fallidas` |
| RF-005 | `giros` |
| RF-006 | `enPlazo` |
| RF-007 | `{timeline.length}` en `.saldo__nota` |
| RF-008 | `<dd>0</dd>` en `.saldo__total` |
| RF-009 | `{sources.length}` en el enlace |
| RF-010 | Fechas en cabecera, saldo, tampón, fuentes y metadatos |
| RF-011 | Server Component |
| RF-012 | Cálculo con `filter`/`length` |
| RF-013 | `aria-hidden="true"` en `.tampon` |
