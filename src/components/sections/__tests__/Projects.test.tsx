import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { projectCards } from '@/lib/projects'
import Projects from '../Projects'

afterEach(cleanup)
describe('Projects', () => {
  it('exposes a single internal link per published case in editorial order', () => {
    const projects = projectCards()
    render(<Projects projects={projects} />)
    const links = screen.getAllByRole('link')
    expect(links.map((a) => a.getAttribute('href'))).toEqual(projects.map((p) => '/work/' + p.slug))
    expect(links[0]).toHaveAccessibleName(/DTFetris/)
    expect(screen.getByRole('link', { name: /Lorekeeper/ })).toHaveTextContent('En desarrollo')
    expect(screen.queryByRole('link', { name: /Pirineos/ })).toBeNull()
    projects.forEach((project, index) => {
      expect(links[index]).toHaveTextContent(project.teaser.es)
      expect(links[index].querySelector('img')).toHaveAttribute('alt', '')
    })
    expect(document.querySelector('a a')).toBeNull()
  })
})
