import styles from './ProcessFigure.module.css'

type Props = {
  slug: string
  locale: 'es' | 'en'
  step: number
}

function Burst() {
  return (
    <g className={styles.accent} transform="translate(62 62)">
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 22.5})`} d="M-5 -14 -6 -61 6 -61 5 -14Z" />
      ))}
      <circle r="19" />
      <circle r="9" fill="var(--black)" />
    </g>
  )
}

function Ribbon() {
  return (
    <g>
      {[0, 32, 64].map((x) => (
        <path key={x} transform={`translate(${x} 0)`} d="M0 60 30 0H60L30 60Z" />
      ))}
    </g>
  )
}

function PrintSheet({ step, es }: { step: number; es: boolean }) {
  if (step === 0) {
    return (
      <>
        <g transform="translate(28 72)">
          <rect className={styles.guide} width="124" height="124" />
          <Burst />
        </g>
        <g transform="translate(208 104)">
          <rect className={styles.guide} width="124" height="60" />
          <Ribbon />
        </g>
        <g textAnchor="middle">
          <text x="90" y="221">
            A × 1
          </text>
          <text x="270" y="221">
            B × 1
          </text>
        </g>
        <text x="18" y="254">
          {es ? 'Dos diseños' : 'Two designs'}
        </text>
      </>
    )
  }

  const packing = step === 1
  return (
    <>
      <g transform="translate(22 66)">
        <rect className={styles.line} width="214" height="150" />
        <g transform="translate(13 13)">
          {packing && <path className={styles.guide} d="M0 0H124V124H0Z M128 0H188V124H128Z" />}
          <Burst />
          <g transform="translate(188 0) rotate(90)">
            <Ribbon />
          </g>
        </g>
      </g>
      {packing ? (
        <>
          <path className={styles.line} d="M223 74V84M236 74V84M223 79H247M161 204V226H245V203" />
          <circle cx="161" cy="204" r="2.5" className={styles.accent} />
          <text x="251" y="83">
            10 mm
          </text>
          <path
            d="M255 146a21 21 0 1 1 40 0m-9 -6 9 7 7 -10"
            fill="none"
            stroke="var(--coral)"
            strokeWidth="3"
          />
          <text x="305" y="145">
            90°
          </text>
          <text x="251" y="208">
            3 mm
          </text>
        </>
      ) : (
        <>
          <path
            className={styles.line}
            d="M9 66H18M22 53V62M240 66H249M236 53V62M9 216H18M22 220V229M240 216H249M236 220V229"
          />
          <text className={styles.large} x="254" y="145">
            PNG
          </text>
          <text x="255" y="169">
            300 DPI
          </text>
        </>
      )}
      <text x="18" y="254" className={packing ? undefined : styles.file}>
        {packing
          ? es
            ? 'Margen y separación'
            : 'Margin and spacing'
          : es
            ? 'hoja-01.png'
            : 'sheet-01.png'}
      </text>
    </>
  )
}

function RecipeFlow({ step, es }: { step: number; es: boolean }) {
  if (step === 0)
    return (
      <>
        <g textAnchor="middle">
          <rect x="18" y="61" width="146" height="45" rx="4" className={styles.line} />
          <text x="91" y="89">
            {es ? 'Editor web' : 'Web editor'}
          </text>
          <rect x="196" y="61" width="146" height="45" rx="4" className={styles.line} />
          <text x="269" y="89">
            ChatGPT
          </text>
          <path
            d="M91 106V184m-5-6 5 6 5-6M269 106v16m-5-6 5 6 5-6M269 164v20m-5-6 5 6 5-6"
            className={styles.line}
          />
          <rect x="196" y="125" width="146" height="39" rx="4" className={styles.accent} />
          <text x="269" y="150" fill="var(--black)">
            {es ? 'Servidor MCP' : 'MCP server'}
          </text>
          <rect x="18" y="187" width="324" height="35" rx="4" />
          <text x="180" y="210" fill="var(--black)">
            PostgreSQL · Supabase
          </text>
        </g>
        <text x="18" y="254">
          {es ? 'Permisos de la cuenta' : 'Account permissions'}
        </text>
      </>
    )
  if (step === 1)
    return (
      <>
        <text x="18" y="75" className={styles.file}>
          propose_recipe_update
        </text>
        <rect x="18" y="89" width="324" height="66" rx="4" className={styles.line} />
        <text x="32" y="115">
          − {es ? 'Patatas frescas' : 'Fresh potatoes'}
        </text>
        <text x="32" y="141" fill="var(--coral)">
          + {es ? 'Patatas congeladas' : 'Frozen chips'}
        </text>
        <path d="M32 155v37m-5-6 5 6 5-6" className={styles.line} />
        <text x="49" y="180" className={styles.file} fill="var(--coral)">
          proposal_id
        </text>
        <text x="18" y="215" className={styles.file}>
          apply_recipe_update
        </text>
        <text x="18" y="254">
          {es ? 'Validar antes de escribir' : 'Validate before writing'}
        </text>
      </>
    )
  return (
    <>
      <text x="18" y="83">
        {es ? 'Propuesta del chat' : 'Chat proposal'}
      </text>
      <text x="18" y="131">
        {es ? 'Receta guardada' : 'Saved recipe'}
      </text>
      <g textAnchor="middle" className={styles.title}>
        <text x="294" y="88">
          v1
        </text>
        <text x="294" y="136" fill="var(--coral)">
          v2
        </text>
      </g>
      <path d="M18 104H342M18 152H342" stroke="var(--border)" />
      <path d="M24 176l22 22m0-22-22 22" stroke="var(--coral)" strokeWidth="4" />
      <text x="63" y="195" className={styles.title}>
        {es ? 'Versión desfasada' : 'Stale version'}
      </text>
      <text x="18" y="254">
        {es ? 'Volver a leer y proponer' : 'Read again and propose'}
      </text>
    </>
  )
}

export default function ProcessFigure({ slug, locale, step }: Props) {
  if (!Number.isInteger(step) || step < 0 || step > 2) return null
  const print = slug === 'dtfetris'
  if (!print && slug !== 'holy-seitan') return null

  const es = locale === 'es'
  const simulation = es ? 'Simulación' : 'Simulation'
  const [title, description] = print
    ? [
        [
          es ? 'Piezas' : 'Pieces',
          es ? 'Una copia de A y otra de B.' : 'One copy each of A and B.',
        ],
        [
          es ? 'Distribución' : 'Packing',
          es
            ? 'B gira 90°. Margen de 10 mm y separación de 3 mm.'
            : 'B rotates 90°. A 10 mm margin and a 3 mm gap.',
        ],
        [
          es ? 'Exportación' : 'Export',
          es ? 'Ambas piezas en hoja-01.png a 300 DPI.' : 'Both pieces in sheet-01.png at 300 DPI.',
        ],
      ][step]
    : [
        [
          es ? 'Acceso' : 'Access',
          es
            ? 'El editor web y ChatGPT acceden a las mismas recetas en PostgreSQL. ChatGPT usa el servidor MCP con los permisos de la cuenta conectada.'
            : 'The web editor and ChatGPT access the same recipes in PostgreSQL. ChatGPT uses the MCP server with the connected account’s permissions.',
        ],
        [
          es ? 'Propuesta' : 'Proposal',
          es
            ? 'Cambiar patatas frescas por congeladas. El servidor comprueba el identificador de la propuesta antes de guardar.'
            : 'Replace fresh potatoes with frozen chips. The server checks the proposal ID before saving.',
        ],
        [
          es ? 'Conflicto' : 'Conflict',
          es
            ? 'Si la receta pasa de v1 a v2, se rechaza la propuesta basada en v1. Hay que leer la receta actual y proponer de nuevo.'
            : 'When the recipe changes from v1 to v2, the proposal based on v1 is rejected. Read the current recipe and propose again.',
        ],
      ][step]

  return (
    <svg
      className={styles.figure}
      viewBox="0 0 360 270"
      role="img"
      lang={locale}
      aria-label={`${simulation}. ${title}. ${description}`}
    >
      <text x="18" y="35" className={styles.title}>
        {title}
      </text>
      <text x="342" y="33" textAnchor="end">
        {simulation}
      </text>
      <path d="M18 45H342M18 233H342" stroke="var(--border)" />
      {print ? <PrintSheet step={step} es={es} /> : <RecipeFlow step={step} es={es} />}
      <text x="342" y="254" textAnchor="end">
        {step + 1} / 3
      </text>
    </svg>
  )
}
