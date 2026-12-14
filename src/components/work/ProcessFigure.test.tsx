import { render } from '@testing-library/react'
import { expect, it } from 'vitest'
import ProcessFigure from './ProcessFigure'

it.each([
  ['es', ['Seitán', 'Congeladas', 'Tropezones aparte'], ['seitán', 'congeladas', 'tropezones']],
  ['en', ['Seitan', 'Frozen', 'Toppings on the side'], ['seitan', 'frozen', 'toppings']],
] as const)('illustrates the three Holy Seitan edits in %s', (locale, labels, descriptions) => {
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
