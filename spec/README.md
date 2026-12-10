# Especificaciones — El Expediente

Documentación de producto y técnica de **La profecía del programador extinto**, escrita con la metodología **Spec-Driven Development (SDD)**.

La regla de este directorio es sencilla: primero se acuerda **qué** significa «hecho», después **cómo** se construye y, por último, se ejecuta y se verifica. El código y los datos son la implementación; los documentos de `spec/` son el contrato que la explica y la limita.

---

## 1. Qué es SDD en este proyecto

SDD es un flujo de trabajo en el que la especificación precede a la implementación y actúa como fuente de verdad funcional. En este repositorio se concreta en cinco artefactos:

1. **Constitución** (`spec/constitution/`): misión, principios editoriales, stack y hoja de ruta. Cambia poco y obliga a todo lo demás.
2. **Especificación** (`spec.md`): problema, usuarios, alcance, requisitos, criterios de aceptación y reglas de contenido. No prescribe tecnología salvo cuando es una restricción del producto.
3. **Plan** (`plan.md`): decisiones técnicas, arquitectura, contratos de datos, alternativas descartadas, accesibilidad, rendimiento y verificación.
4. **Tareas** (`tasks.md`): descomposición ejecutable, con estado y trazabilidad a los requisitos.
5. **Implementación y verificación**: el código en `app/`, `components/` y `data/`, más las comprobaciones de `npm run typecheck` y `npm run build`.

El orden importa: una feature no se considera terminada porque «funciona en local», sino porque cumple sus criterios de aceptación y sus tareas de verificación.

---

## 2. Mapa del directorio

```text
spec/
├── README.md                         # Este documento: método, índice y convenciones
├── constitution/
│   ├── mission.md                    # Para qué existe el sitio y qué principios lo gobiernan
│   ├── tech-stack.md                 # Stack, arquitectura, datos, calidad y restricciones
│   └── roadmap.md                    # Estado de las features, fases y backlog
└── features/
    ├── 001-contador-en-vivo/
    │   ├── spec.md                   # Qué debe mostrar el saldo del expediente
    │   ├── plan.md                   # Cómo se deriva de data/timeline.ts
    │   └── tasks.md                  # Tareas y verificación
    ├── 002-timeline-de-profecias/
    │   ├── spec.md                   # Cronología, filtros, veredictos y plazos
    │   ├── plan.md                   # Componente cliente, contrato de datos y CSS
    │   └── tasks.md
    └── 003-seccion-realidad/
        ├── spec.md                   # Dato central, intereses y cambios reales
        ├── plan.md                   # Secciones, tabla accesible y fichas responsive
        └── tasks.md
```

---

## 3. Estado del portfolio

| Feature | Estado | Código principal | Documentos |
| --- | --- | --- | --- |
| `001-contador-en-vivo` | Implementado | `app/page.tsx`, `data/timeline.ts` | [spec](features/001-contador-en-vivo/spec.md) · [plan](features/001-contador-en-vivo/plan.md) · [tareas](features/001-contador-en-vivo/tasks.md) |
| `002-timeline-de-profecias` | Implementado | `components/Timeline.tsx`, `data/timeline.ts` | [spec](features/002-timeline-de-profecias/spec.md) · [plan](features/002-timeline-de-profecias/plan.md) · [tareas](features/002-timeline-de-profecias/tasks.md) |
| `003-seccion-realidad` | Implementado | `app/page.tsx`, `data/incentives.ts`, `data/sources.ts` | [spec](features/003-seccion-realidad/spec.md) · [plan](features/003-seccion-realidad/plan.md) · [tareas](features/003-seccion-realidad/tasks.md) |

Estados posibles:

- **Propuesto**: existe la necesidad, pero no hay spec aprobada.
- **En curso**: la spec y el plan están aprobados; la implementación no cumple aún todos los criterios.
- **Implementado**: cumple los criterios de aceptación y las verificaciones del plan.
- **Diferido**: se ha decidido no hacerlo por ahora; queda registrado para no perder el contexto.

---

## 4. Convenciones de los documentos

### Identificadores

- `RF-00X`: requisito funcional.
- `RNF-00X`: requisito no funcional (accesibilidad, rendimiento, mantenibilidad, etc.).
- `CA-00X`: criterio de aceptación, redactado como situación verificable.
- `T00X`: tarea de implementación o verificación.
- `D00X`: decisión técnica relevante dentro de un plan.
- `US-00X`: historia de usuario.

### Estados de las tareas

- `[x]`: hecho y verificado.
- `[ ]`: pendiente.
- `[~]`: en curso.
- `[-]`: descartado; se explica el motivo.

### Fechas

- La fecha de revisión de cada documento es la de su última edición.
- El **corte de datos** del sitio es el **19 de noviembre de 2026**. No es lo mismo que la fecha de revisión.
- Si se actualizan datos, hay que revisar las tres ubicaciones indicadas en `AGENTS.md`: portada, metadatos y sección de fuentes. En la implementación actual también aparecen la edición de cabecera y el tampón del saldo.

### Alcance de la especificación

- `spec.md` describe comportamiento observable y reglas editoriales.
- `plan.md` describe la solución técnica y sus compromisos.
- `tasks.md` no sustituye a los otros dos: los ejecuta.

---

## 5. Flujo de trabajo para un cambio

1. **Detectar**: una cifra nueva, una fuente caída, una predicción que vence o una sección que no se entiende.
2. **Actualizar la spec**: añadir o modificar requisitos y criterios de aceptación. Si el cambio es editorial, revisar también `mission.md`.
3. **Actualizar el plan**: explicar el impacto técnico, los archivos afectados y las alternativas.
4. **Descomponer**: añadir tareas con identificador y marcar las que ya existan.
5. **Implementar**: mantener el estilo, los tipos y la estructura existentes.
6. **Verificar**: `npm run typecheck`, `npm run build` y la lista manual de la feature.
7. **Registrar**: actualizar el estado en `roadmap.md` y, si procede, la fecha de corte.

### Reglas de oro

- No se inventan datos, citas, fechas ni URLs. Si falta una fuente, la entrada no se publica como verificada.
- No se escribe una cifra a mano si puede derivarse de `data/`. La excepción debe estar justificada en la spec (por ejemplo, el «0» editorial de «Programadores que faltan»).
- No se convierte una automatización de tareas en una eliminación de puestos.
- No se afirma que un directivo mintió. Se documenta el conflicto de interés estructural y se contrasta la predicción con su plazo.
- Si el plazo no ha vencido, el veredicto es `encurso`.
- Los enlaces externos abren en pestaña nueva con `rel="noopener noreferrer"`.
- Todo el texto visible está en español; los identificadores del código siguen el vocabulario del dominio ya existente (`timeline`, `verdict`, `incentives`, etc.).

---

## 6. Fuente de verdad

| Necesidad | Dónde vive |
| --- | --- |
| Hitos, citas, veredictos, plazos y métricas | `data/timeline.ts` |
| Empresas, promesas e incentivos | `data/incentives.ts` |
| Fuentes numeradas | `data/sources.ts` |
| Composición editorial | `app/page.tsx` |
| Navegación y filtros | `components/SiteNav.tsx`, `components/Timeline.tsx` |
| Sistema visual | `app/globals.css` |
| Metadatos y OG | `app/layout.tsx`, `app/opengraph-image.tsx` |

Los documentos de `spec/` no duplican los datos: describen sus reglas y remiten a los archivos. Si un documento y el código discrepan, primero se comprueba cuál es la intención; después se corrigen ambos.

---

## 7. Definición de terminado

Una feature está terminada cuando:

- [ ] Su `spec.md` tiene alcance, requisitos y criterios de aceptación sin ambigüedades.
- [ ] Su `plan.md` identifica archivos, contratos y riesgos.
- [ ] Sus tareas están marcadas y las pendientes tienen motivo.
- [ ] `npm run typecheck` pasa.
- [ ] `npm run build` pasa.
- [ ] La verificación manual de la feature se ha hecho en escritorio y en los puntos de ruptura indicados.
- [ ] Se ha revisado con `prefers-reduced-motion: reduce`.
- [ ] El HTML renderizado contiene el contenido principal sin depender del JavaScript de interacción.
- [ ] El estado está actualizado en `roadmap.md`.

---

## 8. Lectura recomendada

1. [Misión y principios](constitution/mission.md)
2. [Stack y arquitectura](constitution/tech-stack.md)
3. [Hoja de ruta](constitution/roadmap.md)
4. La spec de la feature que se vaya a tocar.
