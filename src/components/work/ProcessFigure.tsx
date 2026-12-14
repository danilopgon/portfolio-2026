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
  const chips = es ? 'Patatas' : 'Chips'
  const seitan = es ? 'Seitán' : 'Seitan'
  return (
    <>
      {step === 0 && (
        <>
          <text x="18" y="94" className={styles.title}>
            190 °C
          </text>
          <text x="342" y="94" textAnchor="end" className={styles.title}>
            18 min
          </text>
          <rect x="18" y="110" width="324" height="42" rx="5" className={styles.accent} />
          <text x="32" y="137" fill="var(--black)">
            {chips}
          </text>
          <path d="M18 178H205l-7 -7m7 7-7 7" className={styles.guide} />
          <rect x="218" y="157" width="124" height="42" rx="5" />
          <text x="280" y="184" fill="var(--black)" textAnchor="middle">
            {seitan}
          </text>
          <text x="18" y="254">
            {es ? 'Freidora de aire' : 'Air fryer'}
          </text>
        </>
      )}
      {step === 1 && (
        <>
          <g
            transform="translate(78 133)"
            className={styles.line}
            strokeWidth="3"
            strokeLinecap="round"
          >
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <path key={angle} transform={`rotate(${angle})`} d="M0 0V-48M-13-36L0-24 13-36" />
            ))}
          </g>
          <text x="150" y="98">
            {es ? 'Frescas' : 'Fresh'}
          </text>
          <path d="M146 93H213" stroke="var(--coral)" strokeWidth="2" />
          <text x="149" y="146" className={styles.title} fill="var(--coral)">
            {es ? 'Congeladas' : 'Frozen'}
          </text>
          <text x="150" y="180">
            18 min · 190 °C
          </text>
          <text x="18" y="254">
            {es ? 'Patatas del kebab' : 'Chips for the kebab'}
          </text>
        </>
      )}
      {step === 2 && (
        <>
          <g transform="translate(101 136)">
            <path
              d="M-67 0h-15M67 0h15"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <circle r="68" className={styles.line} strokeWidth="3" />
            <circle r="59" />
            <path
              d="M-37-4Q-29-40 12-36M-21 32Q21 48 36 6"
              fill="none"
              stroke="var(--black)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
          <path d="M195 136H233l-8-8m8 8-8 8" className={styles.line} strokeWidth="2" />
          <circle cx="289" cy="136" r="44" className={styles.line} strokeWidth="2" />
          {[
            [274, 119],
            [299, 117],
            [286, 138],
            [306, 144],
            [269, 150],
            [291, 161],
          ].map(([x, y], i) => (
            <rect
              key={x}
              x={x - 8}
              y={y - 6}
              width="16"
              height="12"
              rx="3"
              transform={`rotate(${i * 35} ${x} ${y})`}
              className={styles.accent}
            />
          ))}
          <text x="18" y="254">
            {es ? 'Tropezones aparte' : 'Toppings on the side'}
          </text>
        </>
      )}
    </>
  )
}

export default function ProcessFigure({ slug, locale, step }: Props) {
  if (!Number.isInteger(step) || step < 0 || step > 2) return null
  const print = slug === 'dtfetris'
  if (!print && slug !== 'holy-seitan') return null

  const es = locale === 'es'
  const simulation = print ? (es ? 'Simulación' : 'Simulation') : es ? 'Receta' : 'Recipe'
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
          es ? 'Plato de kebab' : 'Kebab plate',
          es
            ? 'Patatas en la freidora de aire durante 18 minutos a 190 °C. Añado el seitán al final.'
            : 'Air-fry the chips for 18 minutes at 190 °C. Add seitan near the end.',
        ],
        [
          es ? 'Corrección' : 'Correction',
          es
            ? 'Cambio las patatas frescas por congeladas y mantengo los 18 minutos a 190 °C.'
            : 'Use frozen chips instead of fresh potatoes. Keep 18 minutes at 190 °C.',
        ],
        [
          'Gachas',
          es
            ? 'Conservo las cantidades originales y sirvo los tropezones aparte.'
            : 'Keep the original quantities and serve the toppings on the side.',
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
