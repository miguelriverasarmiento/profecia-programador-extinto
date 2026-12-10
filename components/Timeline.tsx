"use client";

import { useState } from "react";
import {
  filters,
  timeline,
  verdictLabels,
  type TimelineEntry,
} from "@/data/timeline";

type FilterId = (typeof filters)[number]["id"];

const coincide: Record<FilterId, (entry: TimelineEntry) => boolean> = {
  todas: () => true,
  prediccion: (entry) => entry.kind === "prediccion",
  giro: (entry) => entry.verdict === "giro",
  evidencia: (entry) => entry.kind === "evidencia",
};

function countFor(id: FilterId) {
  if (id === "todas") return timeline.length;
  return timeline.filter(coincide[id]).length;
}

function Entrada({ entry }: { entry: TimelineEntry }) {
  return (
    <article
      id={entry.id}
      className={`entrada entrada--${entry.kind}`}
      aria-labelledby={`${entry.id}-titulo`}
    >
      <div className="entrada__fecha">
        <span className="entrada__dia">{entry.date}</span>
        <span className="entrada__anio">{entry.year}</span>
      </div>

      <div className="entrada__cuerpo">
        <div className="entrada__firma">
          <div>
            <p className="entrada__autor">
              {entry.author ?? "El Expediente"}
            </p>
            {entry.role ? (
              <p className="entrada__cargo">{entry.role}</p>
            ) : null}
          </div>
          <span className="sello" data-verdict={entry.verdict}>
            {verdictLabels[entry.verdict]}
          </span>
        </div>

        <h3 id={`${entry.id}-titulo`}>{entry.headline}</h3>

        {entry.quote ? (
          <blockquote className="entrada__cita">
            <p>{entry.quote}</p>
          </blockquote>
        ) : null}

        <div className="entrada__contraste">
          <div>
            <span>{entry.contrast.leftLabel}</span>
            <p>{entry.contrast.left}</p>
          </div>
          <div>
            <span>{entry.contrast.rightLabel}</span>
            <p>{entry.contrast.right}</p>
          </div>
        </div>

        {entry.metrics ? (
          <dl className="entrada__cifras">
            {entry.metrics.map((metric) => (
              <div key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {entry.deadline ? (
          <div className="plazo" data-state={entry.deadline.state}>
            <span className="plazo__rotulo">Plazo original</span>
            <span className="plazo__linea" aria-hidden="true" />
            <span className="plazo__fecha">{entry.deadline.date}</span>
            <span className="plazo__estado">
              {entry.deadline.state === "vencido" ? "Vencido" : "En plazo"}
            </span>
          </div>
        ) : null}

        <footer className="entrada__pie">
          <ul className="etiquetas">
            {entry.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {entry.source ? (
            <a
              className="fuente"
              href={entry.source.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {entry.source.outlet}
              <span>{entry.source.label}</span>
            </a>
          ) : null}
        </footer>
      </div>
    </article>
  );
}

export default function Timeline() {
  const [active, setActive] = useState<FilterId>("todas");

  const visibles = timeline.filter(
    (entry) => coincide[active](entry) || entry.kind === "cierre",
  );

  return (
    <div className="registro">
      <div className="registro__barra">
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
      </div>

      <div className="registro__lista" id="registro-lista">
        {visibles.map((entry) => (
          <Entrada key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  );
}
