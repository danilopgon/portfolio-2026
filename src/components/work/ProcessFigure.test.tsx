import { render } from '@testing-library/react'
import { expect, it } from 'vitest'
import ProcessFigure from './ProcessFigure'

it.each([
  [
    'es',
    ['Servidor MCP', 'Patatas congeladas', 'Versión desfasada'],
    ['PostgreSQL', 'identificador', 'se rechaza'],
  ],
  [
    'en',
    ['MCP server', 'Frozen chips', 'Stale version'],
    ['PostgreSQL', 'proposal ID', 'rejected'],
  ],
] as const)('illustrates the Holy Seitan editing flow in %s', (locale, labels, descriptions) => {
  const { container } = render(
    <div>
      {labels.map((label, step) => (
        <ProcessFigure key={label} slug="holy-seitan" locale={locale} step={step} />
      ))}
    </div>
  )
  const figures = container.querySelectorAll('svg')
  expect(figures).toHaveLength(3)
  figures.forEach((figure, step) => {
    expect(figure).toHaveTextContent(labels[step])
    expect(figure).toHaveAccessibleName(expect.stringContaining(descriptions[step]))
  })
})
