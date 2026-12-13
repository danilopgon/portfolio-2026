import { describe, it, expect } from 'vitest'
import { catalog, publishedProjects, parseProject, selectPublished } from '../projects'
import { caseMetadata, caseParams, casePage } from '@/components/work/Case'
import { getPublicCareerMarkdown } from '../career'
import sitemap from '@/app/sitemap'
import { GET } from '@/app/llms.txt/route'

describe('case publication', () => {
  const cases = publishedProjects()
  const first = cases[0]
  it('requires unique slugs, both languages, status, visibility and sources', () => {
    expect(() => catalog.parse([first, first])).toThrow()
    for (const patch of [
      { slug: '../work' },
      { summary: { es: 'x' } },
      { teaser: { es: 'x' } },
      { status: undefined },
      { public: 'false' },
      { sources: [] },
      { verified: 'today' },
      { chapters: { es: [] } },
    ]) {
      expect(() => catalog.parse([{ ...first, ...patch }])).toThrow()
    }
    expect(() => parseProject('# es')).toThrow()
  })
  it('keeps the approved selection in sync across discovery surfaces', async () => {
    expect(cases.filter((p) => p.featured).map((p) => p.slug)).toEqual([
      'dtfetris',
      'holy-seitan',
      'dia-de-gachas',
    ])
    expect(caseParams()).toHaveLength(6)
    const llms = await GET().text()
    expect(llms).toMatch(/Lorekeeper.*Work in progress/)
    const career = getPublicCareerMarkdown()
    expect(cases.filter((p) => p.wip).map((p) => p.slug)).toEqual(['lorekeeper'])
    expect(JSON.stringify([caseParams(), sitemap(), llms, career])).not.toMatch(
      /escapadas|pirineos/i
    )
    for (const { slug } of cases) {
      expect(career).toContain('/work/' + slug)
      for (const locale of ['es', 'en'] as const) {
        const path = (locale === 'es' ? '' : '/en') + '/work/' + slug
        const meta = await caseMetadata(Promise.resolve({ slug }), locale)
        expect(meta.alternates?.canonical).toBe(path)
        expect(meta.alternates?.languages).toEqual({ es: '/work/' + slug, en: '/en/work/' + slug })
        expect(llms).toContain(path + ')')
        expect(sitemap().some((row) => row.url === 'https://danilopgon.com' + path)).toBe(true)
      }
    }
  })
  it('rejects unknown and unpublished paths', async () => {
    expect(selectPublished([{ ...first, public: false }])).toEqual([])
    for (const slug of ['escapadas', 'unknown']) {
      for (const locale of ['es', 'en'] as const)
        await expect(casePage(Promise.resolve({ slug }), locale)).rejects.toThrow(/404/)
    }
  })
})
