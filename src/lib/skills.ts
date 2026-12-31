import type { Locale } from './i18n/translations'

export type Skill = {
  n: string
  name: string
  desc: string
}

const devData: Record<Locale, Skill[]> = {
  es: [
    {
      n: '01',
      name: 'Front-end',
      desc: 'Desarrollo interfaces accesibles con Angular, React, Next.js y TypeScript. Las preparo para que crezcan con el producto y conserven el diseño al llegar a producción.',
    },
    {
      n: '02',
      name: 'Back-end',
      desc: 'Diseño las APIs, modelo los datos y defino qué lógica de negocio corresponde a cada servicio. Decido qué separar y qué simplificar según lo que necesite el producto.',
    },
  ],
  en: [
    {
      n: '01',
      name: 'Front-end',
      desc: 'I build accessible interfaces with Angular, React, Next.js and TypeScript. I make sure they can grow with the product and stay true to the design in production.',
    },
    {
      n: '02',
      name: 'Back-end',
      desc: 'I design APIs, model data and decide which business rules belong in each service. Product needs guide what I split up and what I simplify.',
    },
  ],
}

const foundationsData: Record<Locale, Skill[]> = {
  es: [
    {
      n: '03',
      name: 'UX / UI',
      desc: 'Comparo la interfaz con el diseño original. Reviso la jerarquía visual, cómo responde cada elemento y si es accesible.',
    },
    {
      n: '04',
      name: 'Pensamiento de producto',
      desc: 'Identifico quién usa el producto, qué intenta hacer y dónde encuentra fricción antes de decidir qué construir.',
    },
    {
      n: '05',
      name: 'IA aplicada',
      desc: 'Doy a los agentes acceso a las convenciones del proyecto y preparo comprobaciones que pueden repetir en cada revisión.',
    },
  ],
  en: [
    {
      n: '03',
      name: 'UX / UI',
      desc: 'I compare the interface with the original design, checking the visual hierarchy, how each element responds and whether it is accessible.',
    },
    {
      n: '04',
      name: 'Product thinking',
      desc: "I identify who uses the product, what they're trying to do and where they encounter friction before deciding what to build.",
    },
    {
      n: '05',
      name: 'Applied AI',
      desc: 'I build tools that let AI agents look up project conventions and run the same checks in each review.',
    },
  ],
}

export function getDev(locale: Locale): Skill[] {
  return devData[locale]
}

export function getFoundations(locale: Locale): Skill[] {
  return foundationsData[locale]
}
