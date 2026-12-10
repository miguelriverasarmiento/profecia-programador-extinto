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

export const verdictLabels: Record<Verdict, string> = {
  origen: "Punto de partida",
  fallida: "Fallida",
  matizada: "Matizada",
  encurso: "En curso",
  evidencia: "Evidencia",
  giro: "Rectificación",
  cierre: "Veredicto",
};

export const filters = [
  { id: "todas", label: "Todo el expediente" },
  { id: "prediccion", label: "Predicciones" },
  { id: "giro", label: "Rectificaciones" },
  { id: "evidencia", label: "La evidencia" },
] as const;

export const timeline: TimelineEntry[] = [
  {
    id: "chatgpt",
    date: "30 nov 2022",
    year: "2022",
    kind: "origen",
    verdict: "origen",
    author: "OpenAI",
    role: "Lanzamiento de ChatGPT",
    headline: "La máquina empieza a escribir código",
    quote:
      "We’ve trained a model called ChatGPT which interacts in a conversational way.",
    contrast: {
      leftLabel: "El detonante",
      left:
        "Una demo capaz de escribir, explicar y corregir código en segundos, disponible para cualquiera con un navegador.",
      rightLabel: "Lo que vino después",
      right:
        "Una conversación pública que confundió una capacidad técnica con una sentencia sobre el empleo. La profecía había empezado.",
    },
    tags: ["OpenAI", "Hype", "Punto de partida"],
    source: {
      outlet: "OpenAI",
      label: "Introducing ChatGPT",
      url: "https://openai.com/index/chatgpt/",
    },
  },
  {
    id: "karpathy",
    date: "24 ene 2023",
    year: "2023",
    kind: "prediccion",
    verdict: "matizada",
    author: "Andrej Karpathy",
    role: "Investigador de IA · ex director de IA en Tesla",
    headline: "El inglés, nuevo lenguaje de programación",
    quote: "The hottest new programming language is English.",
    contrast: {
      leftLabel: "La predicción",
      left:
        "La barrera para crear software caería: bastaría con describir lo que quieres en lenguaje natural.",
      rightLabel: "Lo que pasó",
      right:
        "La barrera bajó de verdad, pero no desapareció. El 84% de los desarrolladores usa o planea usar IA; a la vez, el 66% dice que su mayor frustración es el código «casi correcto». Especificar, revisar y depurar sigue siendo el trabajo.",
    },
    tags: ["Lenguaje natural", "Productividad"],
    source: {
      outlet: "X / Twitter",
      label: "Publicación original",
      url: "https://x.com/karpathy/status/1617979122625712128",
    },
  },
  {
    id: "mostaque",
    date: "jul 2023",
    year: "2023",
    kind: "prediccion",
    verdict: "encurso",
    author: "Emad Mostaque",
    role: "Fundador y CEO de Stability AI",
    headline: "«No habrá programadores en cinco años»",
    quote: "There will be no programmers in five years.",
    contrast: {
      leftLabel: "La predicción",
      left: "Para 2028, la IA generativa habría eliminado la profesión.",
      rightLabel: "Lo que pasó",
      right:
        "En 2026 hay más de 180 millones de desarrolladores en GitHub y se sumaron 36 millones en un año. El plazo vence en 2028: la desaparición no está en los datos, pero la presión sobre el empleo junior es real.",
    },
    tags: ["2028", "Stability AI", "Plazo abierto"],
    source: {
      outlet: "The Decoder",
      label: "In five years, there will be no programmers left",
      url: "https://the-decoder.com/in-five-years-there-will-be-no-programmers-left-believes-stability-ai-ceo/",
    },
    deadline: { date: "2028", state: "abierto" },
  },
  {
    id: "huang-2024",
    date: "feb 2024",
    year: "2024",
    kind: "prediccion",
    verdict: "fallida",
    author: "Jensen Huang",
    role: "Fundador y CEO de NVIDIA · World Government Summit, Dubái",
    headline: "«Es un error enseñar a programar a los niños»",
    quote:
      "It is our job to create computing technology such that nobody has to program… It is a mistake to teach kids to code.",
    contrast: {
      leftLabel: "La predicción",
      left:
        "La IA convertiría a todo el mundo en programador; aprender a programar dejaría de ser una ventaja.",
      rightLabel: "Lo que pasó",
      right:
        "El código generado por IA se disparó, pero también la demanda de quienes saben evaluarlo. En 2025, el propio Huang dijo que el número de ingenieros de software en NVIDIA estaba creciendo y que las pérdidas de empleo por IA eran «complete nonsense».",
    },
    tags: ["NVIDIA", "Educación", "Rectificó en 2025"],
    source: {
      outlet: "The Register",
      label: "Jensen Huang says AI is ending era of teaching kids to code",
      url: "https://www.theregister.com/2024/02/27/jensen_huang_coders",
    },
  },
  {
    id: "pichai",
    date: "oct 2024",
    year: "2024",
    kind: "evidencia",
    verdict: "evidencia",
    author: "Sundar Pichai",
    role: "CEO de Google y Alphabet",
    headline: "La IA ya escribe una cuarta parte del código nuevo de Google",
    quote:
      "More than a quarter of all new code at Google is generated by AI, then reviewed and accepted by engineers.",
    contrast: {
      leftLabel: "El dato",
      left:
        "La IA generaba más del 25% del código nuevo de Google; en abril de 2025 la cifra superaba el 30%.",
      rightLabel: "Lo que significa",
      right:
        "La automatización de líneas es real. La frase clave es «reviewed and accepted by engineers»: el humano sigue en el circuito y conserva la responsabilidad final.",
    },
    tags: ["Google", "Revisión humana"],
    source: {
      outlet: "The Hill",
      label: "More than 25 percent of Google's new code is written by AI",
      url: "https://thehill.com/policy/technology/4962336-google-ceo-says-more-than-25-percent-of-companys-new-code-written-by-ai/",
    },
  },
  {
    id: "zuckerberg",
    date: "ene 2025",
    year: "2025",
    kind: "prediccion",
    verdict: "fallida",
    author: "Mark Zuckerberg",
    role: "Fundador y CEO de Meta · Joe Rogan Experience",
    headline: "Un ingeniero de nivel medio hecho de IA en 2025",
    quote:
      "Probably in 2025, we at Meta, as well as the other companies that are basically working on this, are going to have an AI that can effectively be a sort of mid-level engineer.",
    contrast: {
      leftLabel: "La predicción",
      left:
        "Meta tendría agentes capaces de sustituir a ingenieros de nivel medio ese mismo año.",
      rightLabel: "Lo que pasó",
      right:
        "2025 terminó sin una sustitución verificable. La IA multiplicó el código y los pull requests, pero trasladó el cuello de botella a la revisión. El «mid-level» no desapareció: cambió de tarea.",
    },
    tags: ["Meta", "Agentes", "Plazo 2025"],
    source: {
      outlet: "Business Insider",
      label: "Zuckerberg says AI could soon do the work of Meta's midlevel engineers",
      url: "https://www.businessinsider.com/mark-zuckerberg-meta-ai-replace-engineers-coders-joe-rogan-podcast-2025-1",
    },
    deadline: { date: "2025", state: "vencido" },
  },
  {
    id: "amodei",
    date: "mar 2025",
    year: "2025",
    kind: "prediccion",
    verdict: "matizada",
    author: "Dario Amodei",
    role: "CEO de Anthropic · Council on Foreign Relations",
    headline: "«La IA escribirá el 90% del código en 3-6 meses»",
    quote:
      "I think we’ll be there in three to six months, where AI is writing 90 percent of the code. And then in twelve months, we may be in a world where AI is writing essentially all of the code.",
    contrast: {
      leftLabel: "La predicción",
      left: "Casi todo el código sería escrito por IA en un año.",
      rightLabel: "Lo que pasó",
      right:
        "En septiembre de 2026, Anthropic reportó que Claude escribió más del 90% de las contribuciones a su código: llegó, pero unos 18 meses después. Y no eliminó a sus ingenieros: la plantilla creció más de cinco veces, hasta unos 5.300 empleados, y el rol pasó a dirigir y revisar.",
    },
    tags: ["Anthropic", "90%", "18 meses después"],
    source: {
      outlet: "StackChief · análisis del S-1",
      label: "Anthropic S-1: Claude writes most code, headcount grew 5x",
      url: "https://stackchief.com/blog/Anthropic%20S-1%20Filing%3A%20Claude%20Writes%20Most%20Code%2C%20Headcount%20Grew%205x",
    },
    deadline: { date: "sep 2025", state: "vencido" },
  },
  {
    id: "huang-2025",
    date: "oct 2025",
    year: "2025",
    kind: "giro",
    verdict: "giro",
    author: "Jensen Huang",
    role: "CEO de NVIDIA · AI Summit, Bombay",
    headline: "«Las pérdidas de empleo por IA son complete nonsense»",
    quote:
      "The number of engineers, software engineers, is actually increasing. People talk about AI reducing jobs, complete nonsense.",
    contrast: {
      leftLabel: "El giro",
      left:
        "El mismo CEO que en 2024 dijo que no hacía falta aprender a programar afirmó que la IA estaba aumentando la contratación de ingenieros.",
      rightLabel: "El contexto",
      right:
        "No fue una rectificación formal, pero sí un cambio de énfasis: la profecía de la desaparición dejó de encajar incluso con el discurso de quien la popularizó.",
    },
    tags: ["NVIDIA", "Rectificación", "2025"],
    source: {
      outlet: "NDTV Profit",
      label: "Nvidia CEO sees tech jobs growing",
      url: "https://www.ndtvprofit.com/technology/promise-of-ai-nvidia-ceo-sees-tech-jobs-growing-trashes-mass-unemployment-fears-11577504",
    },
  },
  {
    id: "octoverse",
    date: "28 oct 2025",
    year: "2025",
    kind: "evidencia",
    verdict: "evidencia",
    author: "GitHub",
    role: "Octoverse 2025",
    headline: "180 millones de desarrolladores después",
    quote:
      "Every second, more than one new developer on average joined GitHub—over 36 million in the past year.",
    contrast: {
      leftLabel: "El dato",
      left:
        "180M+ de desarrolladores; 36M nuevos en un año; 630M de repositorios; 43,2M de pull requests fusionados al mes; 80% de los nuevos usan Copilot en su primera semana.",
      rightLabel: "Lo que significa",
      right:
        "El ecosistema no se encogió: batió récords. TypeScript superó a Python y JavaScript como lenguaje más usado. La IA se volvió estándar, no sustituta.",
    },
    metrics: [
      { value: "180M+", label: "desarrolladores" },
      { value: "+36M", label: "en un año" },
      { value: "43,2M", label: "PRs fusionados/mes" },
      { value: "80%", label: "nuevos usan Copilot" },
    ],
    tags: ["Octoverse", "Datos", "2025"],
    source: {
      outlet: "GitHub Blog",
      label: "Octoverse 2025: a new developer joins GitHub every second",
      url: "https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/",
    },
  },
  {
    id: "suleyman",
    date: "feb 2026",
    year: "2026",
    kind: "prediccion",
    verdict: "giro",
    author: "Mustafa Suleyman",
    role: "CEO de Microsoft AI · Financial Times",
    headline: "La oficina automática, en 18 meses (o no)",
    quote:
      "Most of those tasks will be fully automated by an AI within the next 12 to 18 months.",
    contrast: {
      leftLabel: "La predicción",
      left:
        "La mayoría de las tareas de oficina estarían totalmente automatizadas a mediados de 2027.",
      rightLabel: "El giro",
      right:
        "En junio aclaró que hablaba de tareas, no de puestos. En octubre compartió el pronóstico de Daron Acemoglu: solo un 5% del trabajo humano se automatizaría en diez años. La profecía se encogió antes de cumplirse.",
    },
    tags: ["Microsoft AI", "Tareas ≠ puestos", "Rectificación"],
    source: {
      outlet: "Windows Latest",
      label: "AI won't take your job anytime soon",
      url: "https://windowslatest.com/2026/10/07/ai-wont-take-your-job-anytime-soon-microsofts-ai-boss-says-only-5-of-human-work-will-be-replaced-in-10-years",
    },
    deadline: { date: "mediados de 2027", state: "abierto" },
  },
  {
    id: "anthropic-s1",
    date: "26 oct 2026",
    year: "2026",
    kind: "evidencia",
    verdict: "matizada",
    author: "Anthropic",
    role: "Folleto de salida a bolsa (Form S-1)",
    headline: "El 90% del código, y cinco veces más plantilla",
    quote:
      "Over 90% of the contributions to our codebase in September 2026 were written by Claude.",
    contrast: {
      leftLabel: "El dato",
      left:
        "Claude escribió más del 90% de las contribuciones al código en septiembre de 2026; el código por ingeniero se multiplicó por 45.",
      rightLabel: "El matiz",
      right:
        "La plantilla creció más de cinco veces, hasta unos 5.300 empleados, y el rol pasó a dirigir y revisar. La puerta de entrada se estrechó: la contratación técnica junior cayó del 27% al 9%.",
    },
    metrics: [
      { value: ">90%", label: "código escrito por Claude" },
      { value: "5x", label: "plantilla desde 2024" },
      { value: "45x", label: "código por ingeniero" },
      { value: "27→9%", label: "contratación junior" },
    ],
    tags: ["Anthropic", "S-1", "2026"],
    source: {
      outlet: "StackChief · análisis del S-1",
      label: "Claude writes most code, headcount grew 5x",
      url: "https://stackchief.com/blog/Anthropic%20S-1%20Filing%3A%20Claude%20Writes%20Most%20Code%2C%20Headcount%20Grew%205x",
    },
  },
  {
    id: "bls",
    date: "2026",
    year: "2026",
    kind: "evidencia",
    verdict: "evidencia",
    author: "Bureau of Labor Statistics (EE. UU.)",
    role: "Occupational Outlook Handbook · proyección 2025-2035",
    headline: "La demanda proyectada no se desploma",
    quote:
      "Overall employment of software developers, quality assurance analysts, and testers is projected to grow 10 percent from 2025 to 2035.",
    contrast: {
      leftLabel: "El dato",
      left:
        "+10% de crecimiento proyectado; +185.400 puestos; 1,9 millones de empleos en 2025.",
      rightLabel: "Lo que significa",
      right:
        "Es más del triple del crecimiento medio de todas las ocupaciones (3%). El informe cita la expansión de la IA como motor de demanda de software, no solo como sustituto.",
    },
    tags: ["BLS", "Empleo", "Proyección"],
    source: {
      outlet: "U.S. Bureau of Labor Statistics",
      label: "Software Developers, QA Analysts, and Testers",
      url: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm",
    },
  },
  {
    id: "veredicto",
    date: "19 nov 2026",
    year: "2026",
    kind: "cierre",
    verdict: "cierre",
    headline: "El programador no desapareció. Se movió de sitio.",
    contrast: {
      leftLabel: "La conclusión",
      left:
        "La IA escribe más código que nunca y hay más desarrolladores que nunca. Las dos cosas son verdad al mismo tiempo.",
      rightLabel: "La advertencia",
      right:
        "El empleo agregado crece, pero la entrada se estrecha y la revisión se convierte en el cuello de botella. Quien solo sepa teclear código lo tendrá peor; quien sepa especificar, verificar y diseñar sistemas, mejor.",
    },
    tags: ["2026", "Veredicto", "Cierre"],
  },
];
