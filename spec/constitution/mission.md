# Constitución — Misión y principios

- **Proyecto**: La profecía del programador extinto / El Expediente.
- **Tipo**: web editorial estática, en español, sobre las predicciones de desaparición de los programadores entre 2022 y 2026.
- **Corte de datos**: 19 de noviembre de 2026.
- **Última revisión de este documento**: 1 de diciembre de 2026.

---

## 1. Resumen

Entre noviembre de 2022 y noviembre de 2026, varios CEO y figuras relevantes de la tecnología afirmaron que la IA escribiría todo el código y que los programadores sobrarían. El sitio reúne esas predicciones, las confronta con su plazo original y las compara con datos públicos sobre empleo, adopción de IA y tamaño del ecosistema de desarrollo.

La tesis no es que la IA no haya cambiado nada. La tesis es que **automatizó gran parte de la escritura de código, pero no eliminó la profesión**, y que el relato de la desaparición coincidió con los intereses comerciales de quienes lo emitieron.

El proyecto se lee como un **expediente contable**: papel rayado, tinta casi negra, sellos de veredicto y una línea de margen que ordena la cronología. La forma no es decorativa: un expediente obliga a fechar, citar, contrastar y firmar cada asiento.

---

## 2. Problema que resuelve

El debate público sobre la IA y el empleo sufre tres atajos frecuentes:

1. **Confundir código generado con empleo eliminado.** Que una herramienta escriba más líneas no implica que desaparezcan los puestos que las revisan, las integran y responden por ellas.
2. **Confundir tarea con puesto.** Automatizar una parte del trabajo no equivale a suprimir la ocupación completa.
3. **Juzgar una predicción sin su plazo.** Una profecía de 2023 sobre 2028 no puede evaluarse con los datos de 2024 como si ya hubiera vencido.

El sitio existe para separar esas tres cosas con fechas, fuentes y veredictos explícitos.

---

## 3. Misión

Ofrecer una crónica verificable y legible de cómo se construyó el relato de la desaparición del programador, qué decían exactamente sus autores, cuándo decían que ocurriría y qué muestran los datos disponibles al cierre del expediente.

La misión tiene dos partes inseparables:

- **Documentar el relato**: quién lo dijo, cuándo, con qué palabras y en qué contexto.
- **Contrastarlo con la realidad**: qué pasó con el empleo, la adopción, la productividad y el acceso a la profesión.

---

## 4. Tesis editorial

1. **La automatización fue real.** La IA pasó de autocompletar funciones a escribir más del 90 % del código de una empresa que construye agentes de código. El sitio no niega ese dato; lo pone en primer plano.
2. **La desaparición no ocurrió.** GitHub superó los 180 millones de desarrolladores, la proyección del BLS para 2025-2035 sigue siendo de crecimiento y Anthropic multiplicó su plantilla mientras Claude escribía la mayor parte de su código.
3. **El relato tuvo incentivos.** Las predicciones más catastrofistas salieron, en varios casos, de empresas que vendían la infraestructura, el modelo o la suscripción que supuestamente sustituía al programador. Eso no prueba una mentira; obliga a mirar los datos dos veces.

La conclusión editorial se resume en una frase: **el código se automatiza; la responsabilidad, no.**

---

## 5. Audiencia

### Primaria

- Personas con interés en tecnología, empleo y política tecnológica.
- Desarrolladores que vivieron el ciclo de hype y quieren una reconstrucción documentada.
- Periodistas, docentes y estudiantes que necesitan una cronología con fuentes.

### Secundaria

- Directivos y equipos de producto que toman decisiones sobre adopción de IA.
- Lectores escépticos del hype, pero también lectores que creen que la IA lo cambiará todo: el sitio debe resistir a ambos.

### Lo que la audiencia no es

No es una audiencia que busque un tutorial de programación, una herramienta interactiva de cálculo o un boletín de noticias diario. El sitio es una pieza editorial de lectura lineal, con navegación y filtros como apoyo, no un dashboard.

---

## 6. Principios editoriales

### P1. Datos antes que relato

Ninguna afirmación cuantitativa se publica sin una fuente pública identificable. Las cifras de empresas se tratan como **autodeclaradas** cuando proceden de sus propios documentos (por ejemplo, el folleto S-1 de Anthropic), y se dice así.

### P2. Cada predicción lleva su plazo

Toda predicción fechada incluye el plazo original en el que su autor la enmarcó. El veredicto se calcula contra ese plazo, no contra una interpretación posterior.

### P3. Distinguir código de empleo y tarea de puesto

El sitio puede decir «la IA escribe el 90 % del código». No puede decir «la IA eliminó al 90 % de los ingenieros». Del mismo modo, una tarea automatizada no se presenta como un puesto suprimido.

### P4. Conflicto de interés, no acusación de fraude

No se afirma que los directivos mintieran. Se señala un **conflicto de interés estructural** y un **sesgo de hype**: quien vende el futuro tiende a exagerar su velocidad. La verificación está en el contraste entre predicción y resultado, no en la intención.

### P5. Incertidumbre explícita

Si el plazo no ha vencido, el veredicto es `encurso`. Si el resultado es ambiguo, es `matizada`. Si el autor se corrigió, es `giro`. La web no fuerza un veredicto binario cuando los datos no lo sostienen.

### P6. Fechas visibles y coherentes

El corte de datos aparece en la portada, en los metadatos y en la sección de fuentes. En la implementación actual también aparece en la edición de cabecera y en el tampón del saldo. Un cambio de datos obliga a revisar todas esas ubicaciones.

### P7. Español claro

El texto visible está en español. Se evita la jerga innecesaria y se explican los términos técnicos cuando aparecen. Las citas originales en inglés se conservan y se contextualizan en español.

### P8. Diseño de expediente, no de dashboard

El sistema visual es propio: papel verdoso rayado, filetes, sellos girados y una línea de margen roja. No se usan tarjetas redondeadas, sombras, degradados decorativos ni animaciones de entrada. La única animación permitida es la estampación del tampón al cargar, y se desactiva con `prefers-reduced-motion`.

---

## 7. Principios de producto y experiencia

- **Lectura lineal**: la página cuenta una historia; la navegación ayuda a saltar, no a fragmentar.
- **Contenido primero**: el HTML renderizado contiene la cronología y las secciones principales. Los componentes cliente añaden filtros y navegación activa, pero no son la única vía de acceso al contenido.
- **Accesibilidad**: estructura semántica, encabezados ordenados, `aria-current`, `aria-pressed`, `aria-live`, enlaces con foco visible, contraste suficiente y respeto por `prefers-reduced-motion`.
- **Responsive real**: el sitio se revisa a ~360 px, ~768 px y ~1280 px. Por debajo de 860 px la navegación pasa a una tira desplazable, la cronología a una columna y el libro de intereses a fichas apiladas.
- **Privacidad**: sin cookies, sin rastreadores, sin analítica de terceros.
- **Rendimiento**: sitio estático, sin base de datos ni API; las fuentes se cargan con `<link>` y la imagen OG se genera con `next/og`.

---

## 8. Alcance

### Incluye

- Portada con tesis, saldo de promesas y acceso a la cronología.
- Cronología filtrable de hitos, predicciones, evidencias, rectificaciones y cierre.
- Sección de dato central, libro de intereses y cambios reales.
- Fuentes numeradas y nota metodológica.
- Metadatos SEO, Open Graph e imagen OG.
- Navegación con sección activa, barra de progreso y estilos de impresión.

### No incluye

- Base de datos, API, autenticación o panel de administración.
- Comentarios, boletín, analítica o cookies.
- Contenido en otros idiomas.
- Un contador que se actualice con el reloj, polling o websockets. «En vivo» se define en la spec 001 como derivado de la fuente de verdad en cada render.
- Una herramienta interactiva para calcular el impacto de la IA en el empleo.
- Una versión nativa o aplicación móvil.

---

## 9. Métricas de éxito

### Editoriales

- El 100 % de las predicciones tiene fecha, autor, cargo, cita o paráfrasis, plazo y fuente.
- El 100 % de las entradas con plazo vencido tiene un veredicto distinto de `encurso`.
- Ninguna entrada mezcla «código generado» con «empleo eliminado» sin explicarlo.
- La nota metodológica y el descargo están presentes y son visibles.

### Técnicas

- `npm run typecheck` y `npm run build` pasan sin errores.
- Los recuentos del hero se derivan de `data/timeline.ts`; no hay cifras duplicadas a mano.
- La página funciona sin JavaScript para leer el contenido principal.
- No hay errores de hidratación ni de accesibilidad evidentes en la revisión manual.
- La imagen OG se genera en `/opengraph-image`.

### De experiencia

- La navegación marca la sección visible con `aria-current="location"`.
- Los filtros indican su estado con `aria-pressed` y actualizan el recuento con `aria-live`.
- La lectura es cómoda a 360 px, 768 px y 1280 px.
- Con `prefers-reduced-motion: reduce`, el contenido es visible y el tampón no se anima.

---

## 10. Gobernanza

- **Cambios en la constitución**: requieren una razón explícita y una revisión del resto de documentos afectados. No se cambia la tesis para que encaje con una feature; se cambia la feature.
- **Cambios en una feature**: empiezan por `spec.md`. Si la implementación ya existe y la spec no la refleja, se actualiza la spec con lo que realmente hace el código y se anota la deuda.
- **Cambios de datos**: se actualizan `data/timeline.ts`, `data/incentives.ts` o `data/sources.ts`, y se revisan los recuentos, las fechas de corte y las fuentes.
- **Cambios de diseño**: deben respetar el concepto de expediente y las reglas de `AGENTS.md`. No se reintroducen patrones genéricos (fondo oscuro con acento lima, etiquetas espaciadas, tarjetas idénticas, degradados decorativos).
- **Dependencias**: no se añaden librerías de UI, animación o estado sin justificarlo en un plan. El proyecto prioriza CSS propio y componentes pequeños.

---

## 11. Glosario

| Término | Definición |
| --- | --- |
| **Asiento** | Cada entrada de la cronología. Es la unidad del expediente. |
| **Predicción** | Afirmación fechada sobre lo que ocurriría en el futuro, con un plazo original. |
| **Veredicto** | Juicio editorial sobre una entrada: `origen`, `fallida`, `matizada`, `encurso`, `evidencia`, `giro` o `cierre`. |
| **Plazo** | Fecha o periodo que el autor de la predicción puso como horizonte. |
| **Giro / rectificación** | Cambio de posición del mismo autor o de la misma empresa respecto a una predicción anterior. |
| **Evidencia** | Dato público que ayuda a contrastar una predicción, sin ser en sí mismo una predicción. |
| **Cierre** | Entrada final que resume el veredicto del expediente. |
| **Corte de datos** | Fecha hasta la que se han incorporado datos y fuentes. |
| **Código generado** | Porcentaje o volumen de código producido por IA. No equivale a puestos eliminados. |
| **Tarea** | Unidad de trabajo automatizable. No equivale a un puesto de trabajo. |
| **Conflicto de interés estructural** | Situación en la que el autor de una predicción vende el producto que la predicción favorece. No implica mentira. |
| **Hype** | Expectativa exagerada sobre la velocidad o el alcance de una tecnología. |

---

## 12. Criterios para resolver dudas

Cuando dos lecturas compiten, se aplican en este orden:

1. **¿Hay una fuente pública?** Si no, no se publica como hecho.
2. **¿La afirmación distingue código, tarea, puesto y empleo?** Si no, se reescribe.
3. **¿Respeta el plazo original?** Si no, se corrige el veredicto.
4. **¿Atribuye una intención sin prueba?** Si sí, se reformula como conflicto de interés.
5. **¿Añade claridad o solo volumen?** Si solo volumen, se recorta.
6. **¿Rompe el lenguaje visual del expediente?** Si sí, se descarta.
