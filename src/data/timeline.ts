// Trayectoria (línea de tiempo) + estadísticas. Fuente: sobre-mi.html.
// Orden: primero lo que sigue en curso, luego por fecha de cierre.
// Cifras reales, con redacción honesta.

export interface TimelineEntry {
  id: string;
  /** Año mostrado en el badge. */
  year: string;
  /** Periodo textual (p. ej. "2024-2 – Actualidad"). */
  period: string;
  title: string;
  description: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  /** Aclaración honesta bajo la cifra (opcional). */
  note?: string;
}

export const timeline: TimelineEntry[] = [
  {
    id: 'clevun',
    year: '2026',
    period: 'Feb 2026 – Actualidad',
    title: 'Cofundador y CEO — Clevun',
    description:
      'Dirijo el producto y construyo la plataforma: un CRM con agente de IA que atiende y agenda por WhatsApp para negocios de servicios.',
  },
  {
    id: 'tekapto',
    year: '2026',
    period: 'Ago 2026 – Actualidad',
    title: 'Cofundador y CEO — Tekapto',
    description:
      'Estudio tecnológico que construye webs, automatizaciones y software a medida para empresas y emprendedores.',
  },
  {
    id: 'iceguin',
    year: '2026',
    period: 'Abr – Sept 2026',
    title: 'Cofundador y CEO — Iceguin',
    description:
      'Monitoreo de temperatura para refrigeración comercial. Proyecto en pausa.',
  },
  {
    id: 'ai-engineer',
    year: '2026',
    period: '2026-1 – Actualidad',
    title: 'AI Engineer / AI Native',
    description:
      'Construyo agentes de IA, flujos RAG y automatizaciones end-to-end. Fortalezco mi stack con LangChain, LangGraph, Azure AI, GCP y FastAPI, trabajando con IDEs asistidos por IA para acelerar entregables.',
  },
  {
    id: 'universidad-de-lima',
    year: '2024',
    period: '2024-2 – Actualidad',
    title: 'Universidad de Lima — Administración',
    description:
      'Inicié la carrera en 2024-2, reforzando estrategia, finanzas, operaciones y gestión para construir y liderar negocios de tecnología con enfoque de negocio.',
  },
  {
    id: 'analytics-br',
    year: '2023',
    period: 'Dic 2023 – Dic 2025',
    title: 'CTO — Analytics BR',
    description:
      'Responsable del área de tecnología durante dos años, con foco en ciencia de datos, automatización de procesos, bases de datos y gestión técnica del equipo.',
  },
  {
    id: 'cs50',
    year: '2024',
    period: '2024',
    title: 'Fundamentos sólidos en CS y programación',
    description:
      'Completé HarvardX CS50x y CS50P, consolidando lógica, algoritmos y desarrollo en Python como base para construir soluciones técnicas más robustas.',
  },
  {
    id: 'data-ia-datacamp',
    year: '2024',
    period: '2024',
    title: 'Data + IA aplicada',
    description:
      'Fortalecí SQL, análisis de datos y uso de la API de OpenAI con rutas de DataCamp, integrando capacidades de IA en flujos prácticos de análisis y automatización.',
  },
  {
    id: 'ingles-icpna',
    year: '2022',
    period: '2022',
    title: 'Inglés avanzado profesional',
    description:
      'Completé el Advanced Program of English en ICPNA Perú, fortaleciendo la comunicación técnica y el acceso a formación global en IA y software.',
  },
];

// Estadísticas. Cifras reales; la nota aclara el conteo de "años programando".
// CONFIRMAR FRANK: redacción honesta de la cifra de años (autodidacta + cursos,
// aplicado profesionalmente desde 2024).
export const stats: Stat[] = [
  { value: 15, suffix: '+', label: 'Proyectos completados' },
  {
    value: 6,
    suffix: '+',
    label: 'Años programando',
    note: 'Autodidacta y cursos; aplicado profesionalmente desde 2024',
  },
  { value: 115, suffix: '+', label: 'Certificaciones' },
];
