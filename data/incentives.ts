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

export const incentives: Incentive[] = [
  {
    company: "NVIDIA",
    monogram: "NV",
    tone: "lime",
    sells: "GPUs, redes y software para entrenar y ejecutar IA.",
    author: "Jensen Huang · 2024",
    quote: "«Es un error enseñar a programar a los niños.»",
    incentive:
      "Cuantos más agentes y modelos se ejecuten, más cómputo se vende. La desaparición del programador y la expansión del centro de datos cuentan la misma historia comercial.",
    tag: "Hardware",
  },
  {
    company: "Anthropic",
    monogram: "AN",
    tone: "amber",
    sells: "Modelos, API y agentes de código (Claude Code).",
    author: "Dario Amodei · 2025",
    quote: "«La IA escribirá el 90% del código en 3-6 meses.»",
    incentive:
      "El «código automático» es el argumento de venta de un agente de código. La predicción se cumplió dentro de la propia empresa… y la empresa multiplicó su plantilla por cinco.",
    tag: "Modelos",
  },
  {
    company: "Microsoft / GitHub",
    monogram: "MS",
    tone: "cyan",
    sells: "Copilot, Azure y agentes integrados en la oficina.",
    author: "Mustafa Suleyman · 2026",
    quote: "«La mayoría de tareas de oficina estarán automatizadas en 12-18 meses.»",
    incentive:
      "Cada desarrollador es un asiento de Copilot; cada agente, consumo de nube. El relato de la automatización total también es una previsión de ingresos.",
    tag: "Suscripciones + nube",
  },
  {
    company: "Google",
    monogram: "GO",
    tone: "violet",
    sells: "Gemini, Google Cloud y TPUs.",
    author: "Sundar Pichai · 2024",
    quote: "«Más del 25% del código nuevo de Google lo genera la IA.»",
    incentive:
      "La productividad de la IA vende nube y hardware. El dato era real; la conclusión de que el ingeniero sobraba, no.",
    tag: "Nube + modelos",
  },
  {
    company: "Meta",
    monogram: "ME",
    tone: "red",
    sells: "Modelos abiertos, agentes internos y publicidad.",
    author: "Mark Zuckerberg · 2025",
    quote: "«En 2025 tendremos un ingeniero de nivel medio hecho de IA.»",
    incentive:
      "La promesa de eficiencia es también una señal para inversores: menos coste por ingeniero, más margen por usuario. El plazo pasó sin la sustitución anunciada.",
    tag: "Eficiencia",
  },
  {
    company: "Stability AI",
    monogram: "ST",
    tone: "muted",
    sells: "Modelos generativos de imagen y audio.",
    author: "Emad Mostaque · 2023",
    quote: "«No habrá programadores en cinco años.»",
    incentive:
      "La predicción más extrema llegó de una startup compitiendo por atención en un mercado naciente. El titular fue enorme; el plazo, 2028.",
    tag: "Atención",
  },
];
