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

function Recipe({ step, es }: { step: number; es: boolean }) {
  const ingredient = es ? 'Limón' : 'Lemon'
  return (
    <>
      <g transform="translate(68 129) rotate(-23)">
        <circle r="48" className={styles.accent} />
        <circle r="41" fill="var(--black)" />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${45 * i})`}
            d="M-12 -35Q0 -40 12 -35L2 -7Q0 -4 -2 -7Z"
          />
        ))}
        <path className={styles.accent} d="M0 -51Q13 -78 48 -66Q34 -42 0 -51" />
      </g>
      <text x="68" y="206" textAnchor="middle">
        {ingredient}
      </text>
      {step === 0 && (
        <>
          <text x="145" y="101">
            {es ? 'Cambiar a' : 'Change to'}
          </text>
          <text x="143" y="164" className={styles.large} style={{ fontSize: 70 }}>
            30 ml
          </text>
          <path d="M144 178H325" stroke="var(--coral)" strokeWidth="3" />
          <text x="145" y="203">
            {es ? 'Sin guardar' : 'Unsaved'}
          </text>
        </>
      )}
      {step === 1 && (
        <>
          <text x="145" y="119" className={styles.large}>
            − 15 ml
          </text>
          <path d="M145 139H330" stroke="var(--dim)" />
          <text x="145" y="190" className={styles.large} fill="var(--coral)">
            + 30 ml
          </text>
        </>
      )}
      {step === 2 && (
        <>
          <path d="M153 94V178" className={styles.line} />
          <circle cx="153" cy="94" r="6" stroke="currentColor" fill="var(--black)" />
          <circle cx="153" cy="178" r="8" className={styles.accent} />
          <text x="176" y="100">
            v1 · 15 ml
          </text>
          <text x="176" y="155">
            {es ? 'Guardado' : 'Saved'}
          </text>
          <text x="175" y="197" className={styles.title}>
            v2 · 30 ml
          </text>
        </>
      )}
      <text x="18" y="254">
        {es ? 'Receta de hummus' : 'Hummus recipe'}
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
          es ? 'Propuesta' : 'Proposal',
          es
            ? 'Usar 30 ml de limón en el hummus. Sin guardar.'
            : 'Use 30 ml of lemon juice in the hummus. Unsaved.',
        ],
        [
          es ? 'Cambios' : 'Changes',
          es
            ? 'El limón del hummus pasa de 15 a 30 ml.'
            : 'Lemon juice in the hummus changes from 15 to 30 ml.',
        ],
        [
          es ? 'Historial' : 'History',
          es
            ? 'La versión 2 guarda 30 ml de limón en el hummus. La primera conserva 15 ml.'
            : 'Version 2 saves 30 ml of lemon juice in the hummus. Version 1 retains 15 ml.',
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
      {print ? <PrintSheet step={step} es={es} /> : <Recipe step={step} es={es} />}
      <text x="342" y="254" textAnchor="end">
        {step + 1} / 3
      </text>
    </svg>
  )
}
