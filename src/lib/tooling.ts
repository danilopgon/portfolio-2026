import type { Locale } from './i18n/translations'

export type Tool = {
  slug: string
  name: string
  kind: string
  summary: string
  detail: string
  stack: string[]
}

export type ToolingArea = {
  slug: string
  name: string
  description: string
}

// Keep the flagship concrete and the supporting areas capability-based.
const featuredData: Record<Locale, Tool> = {
  es: {
    slug: 'apereview',
    name: 'ApeReview',
    kind: 'Servidor MCP',
    summary:
      '¿Qué acordó el equipo la última vez que revisó un cambio parecido? Con ApeReview, los agentes pueden consultar esas decisiones y las convenciones del proyecto.',
    detail:
      'Construí el servidor MCP con Python y FastAPI. La búsqueda de texto completo usa FTS5 de SQLite. Lo preparé para incorporar nuevas entradas a medida que el equipo documenta sus decisiones.',
    stack: ['Python', 'FastAPI', 'MCP', 'SQLite + FTS5', 'Retrieval'],
  },
  en: {
    slug: 'apereview',
    name: 'ApeReview',
    kind: 'MCP server',
    summary:
      'What did the team agree on the last time it reviewed a similar change? ApeReview lets agents look up those decisions and the conventions the team follows.',
    detail:
      'I built the MCP server with Python and FastAPI. It uses SQLite FTS5 for full-text search. I designed it to accept new entries as the team documents its decisions.',
    stack: ['Python', 'FastAPI', 'MCP', 'SQLite + FTS5', 'Retrieval'],
  },
}

const areasData: Record<Locale, ToolingArea[]> = {
  es: [
    {
      slug: 'delivery',
      name: 'Requisitos y diseño',
      description:
        'Creo herramientas que contrastan el código con los requisitos y los criterios de aceptación. Para revisar la interfaz, comparan sus dimensiones y estilos con los del diseño.',
    },
    {
      slug: 'quality',
      name: 'Calidad de software',
      description:
        'Combino el análisis estático con la revisión de los cambios en su contexto. También preparo comprobaciones que el equipo puede repetir en la interfaz y en las APIs.',
    },
    {
      slug: 'operations',
      name: 'Fiabilidad y operaciones',
      description:
        'Uso IA para diagnosticar incidencias en producción. Propongo medidas para reducir su impacto y compruebo si funcionan mediante pruebas y datos técnicos.',
    },
  ],
  en: [
    {
      slug: 'delivery',
      name: 'Requirements & design',
      description:
        'I build tools to check code against requirements and acceptance criteria. For UI reviews, they compare the dimensions and styles of the interface with the design.',
    },
    {
      slug: 'quality',
      name: 'Software quality',
      description:
        'I combine static analysis with a review of each change in context. I also prepare checks the team can repeat against the interface and APIs.',
    },
    {
      slug: 'operations',
      name: 'Reliability & operations',
      description:
        'I use AI to diagnose production incidents. I propose ways to limit their impact, then use tests and technical data to check whether the changes work.',
    },
  ],
}

export function getFeaturedTool(locale: Locale): Tool {
  return featuredData[locale]
}

export function getToolingAreas(locale: Locale): ToolingArea[] {
  return areasData[locale]
}
