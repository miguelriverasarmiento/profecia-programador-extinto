import ReadingProgress from "@/components/ReadingProgress";
import SiteNav from "@/components/SiteNav";
import Timeline from "@/components/Timeline";
import { incentives } from "@/data/incentives";
import { sources } from "@/data/sources";
import { timeline } from "@/data/timeline";

const predicciones = timeline.filter((entry) => entry.kind === "prediccion");
const fallidas = timeline.filter((entry) => entry.verdict === "fallida");
const giros = timeline.filter((entry) => entry.verdict === "giro");
const enPlazo = timeline.filter((entry) => entry.verdict === "encurso");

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

export default function Home() {
  return (
    <>
      <ReadingProgress />

      <header className="cabecera">
        <div className="cabecera__interior">
          <a className="marca" href="#inicio" aria-label="El Expediente, inicio">
            <span className="marca__sigla" aria-hidden="true">
              EE
            </span>
            <span className="marca__nombre">
              El Expediente
              <small>Programadores, promesas y datos</small>
            </span>
          </a>

          <SiteNav />

          <p className="cabecera__edicion">
            Edición 001 <span>/</span> 19.11.2026
          </p>
        </div>
      </header>

      <main id="contenido">
        <section className="portada" id="inicio" aria-labelledby="titulo">
          <div className="portada__grid">
            <div className="portada__texto">
              <p className="antetitulo">
                Crónica de una profesión que iba a desaparecer
              </p>

              <h1 id="titulo">
                La profecía del programador extinto
              </h1>

              <p className="portada__entradilla">
                Varios de los CEO más escuchados de la IA dijeron que el código
                se escribiría solo y que los programadores sobrarían. Cuatro
                años después, la IA escribe más código que nunca. Y hay más
                desarrolladores que nunca.
              </p>

              <div className="portada__acciones">
                <a className="boton" href="#registro">
                  Abrir la cronología
                </a>
                <a className="enlace" href="#fuentes">
                  Ver las {sources.length} fuentes
                </a>
              </div>
            </div>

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
                <div>
                  <dt>Fallidas dentro de su plazo</dt>
                  <dd>{fallidas.length}</dd>
                </div>
                <div>
                  <dt>Rectificadas por su autor</dt>
                  <dd>{giros.length}</dd>
                </div>
                <div>
                  <dt>Todavía en plazo</dt>
                  <dd>{enPlazo.length}</dd>
                </div>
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
          </div>
        </section>

        <section className="seccion" id="tesis" aria-labelledby="tesis-titulo">
          <div className="seccion__cabecera">
            <p className="seccion__rotulo">La tesis</p>
            <h2 id="tesis-titulo">
              No fue una predicción. Fue una campaña de expectativas.
            </h2>
          </div>

          <div className="tesis">
            <div className="tesis__texto">
              <p>
                Entre noviembre de 2022 y noviembre de 2026, la IA pasó de
                autocompletar funciones a escribir más del 90% del código de una
                de las empresas que la construyen. En ese mismo periodo, GitHub
                sumó 36 millones de desarrolladores en un solo año y la Oficina
                de Estadísticas Laborales de EE. UU. mantuvo una proyección de
                crecimiento del 10% para la próxima década.
              </p>
              <p>
                La profecía de la desaparición no falló por falta de potencia.
                Falló porque confundió una tarea —teclear código— con una
                profesión —decidir qué construir, verificarlo y responder por
                ello—.
              </p>
              <p>
                Y falló, también, porque el pesimismo tenía un patrocinador:
                varias de las empresas que anunciaban el fin del programador
                vendían precisamente la herramienta que supuestamente iba a
                sustituirlo. La coincidencia no prueba una mentira. Obliga a
                mirar los datos dos veces.
              </p>

              <blockquote className="declaracion">
                El código se automatiza. La responsabilidad, no.
              </blockquote>
            </div>

            <aside className="resumen">
              <h3>Resumen ejecutivo</h3>
              <ol>
                <li>
                  La IA pasó de autocompletar a escribir más del 90% del código
                  en una empresa que vende agentes de código.
                </li>
                <li>
                  Los desarrolladores en GitHub pasaron de 100 millones en 2023
                  a más de 180 millones en 2025.
                </li>
                <li>
                  El empleo proyectado en EE. UU. sigue creciendo un 10% entre
                  2025 y 2035: más rápido que la media.
                </li>
                <li>
                  El coste real: menos puestos junior, más revisión y más
                  desconfianza en la salida de la IA.
                </li>
              </ol>
              <p className="resumen__nota">
                Cada punto tiene fuente. Están todas al final.
              </p>
            </aside>
          </div>
        </section>

        <section
          className="seccion"
          id="registro"
          aria-labelledby="registro-titulo"
        >
          <div className="seccion__cabecera seccion__cabecera--dividida">
            <div>
              <p className="seccion__rotulo">Cronología</p>
              <h2 id="registro-titulo">
                Del «no programéis» al «faltan ingenieros»
              </h2>
            </div>
            <p className="seccion__sumario">
              Filtra por tipo de prueba. Las fechas importan: una predicción
              solo se puede juzgar contra su plazo original.
            </p>
          </div>

          <Timeline />
        </section>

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
              <div>
                <dd>5x</dd>
                <dt>plantilla desde finales de 2024: unos 5.300 empleados</dt>
              </div>
              <div>
                <dd>27→9%</dd>
                <dt>caída de la contratación técnica junior</dt>
              </div>
            </dl>
          </div>
        </section>

        <section
          className="seccion"
          id="intereses"
          aria-labelledby="intereses-titulo"
        >
          <div className="seccion__cabecera seccion__cabecera--dividida">
            <div>
              <p className="seccion__rotulo">Sigue el incentivo</p>
              <h2 id="intereses-titulo">¿A quién le convenía el relato?</h2>
            </div>
            <p className="seccion__sumario">
              No hace falta suponer mala fe para ver el patrón: las predicciones
              más catastrofistas salieron de empresas que venden la
              infraestructura, el modelo o la suscripción que supuestamente
              sustituye al programador.
            </p>
          </div>

          <div className="libro" role="table" aria-label="Empresas, promesas e incentivos">
            <div className="libro__cabecera" role="row">
              <span role="columnheader">Empresa</span>
              <span role="columnheader">Qué vende</span>
              <span role="columnheader">La promesa</span>
              <span role="columnheader">El incentivo</span>
            </div>

            {incentives.map((item) => (
              <article
                className="asiento"
                key={item.company}
                data-tone={item.tone}
                role="row"
              >
                <div className="asiento__empresa" role="rowheader">
                  <span className="monograma" aria-hidden="true">
                    {item.monogram}
                  </span>
                  <div>
                    <h3>{item.company}</h3>
                    <span className="asiento__tag">{item.tag}</span>
                  </div>
                </div>

                <p className="asiento__vende" role="cell" data-label="Qué vende">
                  {item.sells}
                </p>

                <blockquote
                  className="asiento__cita"
                  role="cell"
                  data-label="La promesa"
                >
                  <p>{item.quote}</p>
                  <cite>{item.author}</cite>
                </blockquote>

                <p
                  className="asiento__interes"
                  role="cell"
                  data-label="El incentivo"
                >
                  {item.incentive}
                </p>
              </article>
            ))}
          </div>

          <div className="aclaracion">
            <strong>Nota metodológica</strong>
            <p>
              Este sitio no afirma que los directivos mintieran. Señala un
              conflicto de interés estructural: quien vende el futuro tiende a
              exagerar su velocidad. La verificación no está en la intención,
              sino en el contraste entre la predicción y el resultado.
            </p>
          </div>
        </section>

        <section
          className="seccion"
          id="cambios"
          aria-labelledby="cambios-titulo"
        >
          <div className="seccion__cabecera seccion__cabecera--dividida">
            <div>
              <p className="seccion__rotulo">Lo que sí cambió</p>
              <h2 id="cambios-titulo">La profesión no murió. Se endureció.</h2>
            </div>
            <p className="seccion__sumario">
              Decir que la IA no eliminó a los programadores no es decir que todo
              siga igual. El trabajo, el acceso y la confianza se movieron.
            </p>
          </div>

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
              Decidir qué construir, comprobar que funciona y responder cuando
              falla.
            </p>
          </div>
        </section>

        <section
          className="seccion"
          id="fuentes"
          aria-labelledby="fuentes-titulo"
        >
          <div className="seccion__cabecera seccion__cabecera--dividida">
            <div>
              <p className="seccion__rotulo">Fuentes y método</p>
              <h2 id="fuentes-titulo">Todo lo anterior tiene una URL.</h2>
            </div>
            <p className="seccion__sumario">
              Corte de datos: 19 de noviembre de 2026. Cuando una predicción
              todavía no ha vencido, el veredicto lo dice: «en curso».
            </p>
          </div>

          <div className="fuentes">
            <div className="metodo">
              <h3>Cómo se hizo</h3>
              <p>
                Sitio estático construido con Next.js 16 y el App Router:
                componentes de servidor por defecto, un componente de cliente
                para los filtros y CSS propio sin dependencias de UI. La
                documentación de Next.js se consultó con Context7.
              </p>
              <ul>
                <li>
                  Las predicciones se juzgan contra su plazo original, no contra
                  una interpretación posterior.
                </li>
                <li>
                  Se distingue «código generado» de «empleo», y «tarea» de
                  «puesto».
                </li>
                <li>
                  Los datos de empresas se tratan como autodeclarados: el S-1 de
                  Anthropic es un documento de venta, no una auditoría
                  independiente.
                </li>
              </ul>

              <div className="descargo">
                <strong>Una aclaración</strong>
                <p>
                  La tesis editorial es crítica con el hype, no una acusación de
                  fraude. Varias de estas empresas hacen productos útiles y sus
                  datos son valiosos. El problema es tomar una proyección
                  comercial como si fuera una ley de la física.
                </p>
              </div>
            </div>

            <ol className="lista-fuentes">
              {sources.map((source, index) => (
                <li key={source.url}>
                  <span className="lista-fuentes__numero" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {source.title}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                    <p>
                      <span>{source.outlet}</span> — {source.note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="pie">
        <p className="pie__lema">
          La profecía del programador extinto
        </p>
        <div className="pie__datos">
          <p>El Expediente · 2022—2026. Sin cookies, sin rastreadores.</p>
          <p>Next.js 16 + Context7. Datos públicos, conclusiones discutibles.</p>
          <a className="enlace" href="#inicio">
            Volver arriba
          </a>
        </div>
      </footer>
    </>
  );
}
