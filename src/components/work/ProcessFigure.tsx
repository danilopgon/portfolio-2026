import styles from './ProcessFigure.module.css'
import type { Locale } from '@/lib/i18n/translations'

const searches = [
  { es: 'Por palabras', en: 'Keyword', hits: 9 },
  { es: 'Por significado', en: 'Semantic', hits: 10 },
  { es: 'Híbrida', en: 'Hybrid', hits: 13 },
]

function diagram(id: string, locale: Locale) {
  const es = locale === 'es'
  switch (id) {
    case 'lorekeeper/retrieval':
      return {
        title: es ? 'Fuente esperada en primer lugar' : 'Expected source ranked first',
        note: es ? '13 preguntas ficticias' : '13 fictional questions',
        alt: searches.map((row) => row[locale] + ' ' + row.hits + '/13').join('. '),
        body: searches.map((row, i) => (
          <g key={row.en} transform={'translate(18 ' + (84 + i * 63) + ')'}>
            <text>{row[locale]}</text>
            <text x="324" textAnchor="end">
              {row.hits} / 13
            </text>
            <rect y="10" width="324" height="13" fill="var(--border)" />
            <rect
              y="10"
              width={(324 * row.hits) / 13}
              height="13"
              className={i === 2 ? styles.accent : undefined}
            />
          </g>
        )),
      }
    case 'dia-de-gachas/forecast-update':
      return {
        title: es ? 'Una madrugada sin parte nuevo' : 'No new forecast overnight',
        note: es ? 'Incidente · horas en UTC' : 'Incident · times in UTC',
        alt: es
          ? 'A las 00:10, 03:16 y 06:16 UTC se rechazó el mismo fichero. Las consultas siguieron usando la copia anterior.'
          : 'The same file was rejected at 00:10, 03:16 and 06:16 UTC. Lookups kept using the previous forecast.',
        body: (
          <>
            <text x="18" y="91">
              {es ? 'Actualizaciones rechazadas' : 'Rejected updates'}
            </text>
            <path d="M44 145H316" className={styles.guide} />
            {['00:10', '03:16', '06:16'].map((time, i) => (
              <g key={time} transform={'translate(' + [44, 182, 316][i] + ' 145)'}>
                <text y="-15" textAnchor="middle">
                  {time}
                </text>
                <path d="M-6 -6L6 6M6 -6L-6 6" stroke="var(--coral)" strokeWidth="3" />
                <path d="M0 11V60" className={styles.guide} />
              </g>
            ))}
            <path d="M18 207H342" stroke="currentColor" strokeWidth="4" />
            <text x="18" y="237">
              {es
                ? 'Consultas con la última copia válida'
                : 'Lookups using the last valid forecast'}
            </text>
          </>
        ),
      }
    case 'holy-seitan/recipe-version':
      return {
        title: es ? 'Dos ediciones a la vez' : 'Two edits at once',
        note: es ? 'Ejemplo de conflicto' : 'Example conflict',
        alt: es
          ? 'La propuesta usa la versión 1. Si se guarda otra edición, el servidor rechaza la propuesta anterior. Hay que partir de la versión 2.'
          : 'A proposal uses version 1. If another edit is saved, the server rejects the old proposal. Start again from version 2.',
        body: (
          <>
            <text x="18" y="87">
              ChatGPT
            </text>
            <text x="342" y="87" textAnchor="end">
              {es ? 'Editor web' : 'Web editor'}
            </text>
            <path className={styles.guide} d="M26 104V207M334 104V207" />
            <circle cx="26" cy="116" r="5" />
            <text x="41" y="122">
              {es ? 'Propuesta · v1' : 'Proposal · v1'}
            </text>
            <circle cx="334" cy="151" r="5" />
            <text x="319" y="157" textAnchor="end">
              {es ? 'Guarda v2' : 'Saves v2'}
            </text>
            <path d="M20 183l12 12m0 -12l-12 12" stroke="var(--coral)" strokeWidth="3" />
            <text x="41" y="195">
              {es ? 'Se rechaza la edición de v1' : 'Edit based on v1 rejected'}
            </text>
            <text x="18" y="239" className={styles.accent}>
              {es ? 'Nueva propuesta sobre v2' : 'New proposal based on v2'}
            </text>
          </>
        ),
      }
    case 'dtfetris/png-check':
      return {
        title: es ? 'Del plano al PNG' : 'From layout to PNG',
        note: es ? 'Esquema de verificación' : 'Verification diagram',
        alt: es
          ? 'El script superpone los rectángulos previstos a la tinta del PNG. Comprueba los límites de cada pieza y la distancia entre ellas.'
          : 'The script overlays the planned rectangles on the PNG artwork to check each piece’s bounds and the gap between pieces.',
        body: (
          <>
            {[0, 1].map((n) => (
              <g key={n} transform={'translate(' + (18 + 178 * n) + ' 75)'}>
                <text x="73" y="13" textAnchor="middle">
                  {n ? 'PNG' : es ? 'Distribución' : 'Layout'}
                </text>
                <rect y="29" width="146" height="96" className={styles.line} />
                <rect x="10" y="39" width="76" height="76" className={styles.guide} />
                <rect x="102" y="39" width="34" height="76" className={styles.guide} />
                {n === 1 && (
                  <g className={styles.accent}>
                    <path
                      fillRule="evenodd"
                      d="M48 39L86 77L48 115L10 77Z M48 62L63 77L48 92L33 77Z"
                    />
                    <path d="M102 39H136L102 115ZM136 57V115H110Z" />
                  </g>
                )}
                <path d="M86 132v9m0 -5h16m0 -4v9" className={styles.line} />
              </g>
            ))}
            <text x="180" y="246" textAnchor="middle">
              {es ? 'Límites de tinta y separación' : 'Ink boundaries and spacing'}
            </text>
          </>
        ),
      }
  }
}

export default function ProcessFigure({ id, locale }: { id: string; locale: Locale }) {
  const figure = diagram(id, locale)
  if (!figure) return null
  return (
    <figure>
      <svg
        className={styles.figure}
        viewBox="0 0 360 270"
        role="img"
        lang={locale}
        aria-label={[figure.title, figure.note, figure.alt].join('. ')}
      >
        <text x="18" y="31" className={styles.title}>
          {figure.title}
        </text>
        <text x="18" y="53" fill="var(--dim)">
          {figure.note}
        </text>
        {figure.body}
      </svg>
    </figure>
  )
}
