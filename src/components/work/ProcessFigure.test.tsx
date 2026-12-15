import { render, within } from '@testing-library/react'
import { expect, it } from 'vitest'
import ProcessFigure from './ProcessFigure'
import { publishedProjects } from '@/lib/projects'

it.each(['es', 'en'] as const)(
  'shows a labelled figure only for the selected chapters in %s',
  (locale) => {
    const { container } = render(
      <>
        {publishedProjects().flatMap((p) =>
          p.chapterIds.map((chapter) => {
            const id = p.slug + '/' + chapter
            return <ProcessFigure key={id} id={id} locale={locale} />
          })
        )}
      </>
    )
    const figures = within(container).getAllByRole('img')
    expect(figures).toHaveLength(4)
    const labels =
      locale === 'es'
        ? ['tinta', 'versión 2', 'copia anterior', 'Híbrida 13/13']
        : ['PNG artwork', 'version 2', 'previous forecast', 'Hybrid 13/13']
    for (const label of labels)
      expect(
        figures.some((f) =>
          f.getAttribute('aria-label')?.toLowerCase().includes(label.toLowerCase())
        )
      ).toBe(true)
    const chart = figures.find((f) => f.textContent?.includes('9 / 13'))!
    expect(chart).toHaveAccessibleName(/9\/13.*10\/13.*13\/13/)
  }
)
