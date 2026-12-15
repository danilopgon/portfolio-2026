import { describe, it, expect } from 'vitest'
import { catalog, plainText, publishedProjects, parseProject, selectPublished } from '../projects'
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
    expect([career, llms, JSON.stringify(sitemap())].join('')).not.toContain(
      'https://danilopgon.com'
    )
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
        expect(sitemap().some((row) => row.url === 'https://www.danilopgon.com' + path)).toBe(true)
      }
    }
  })
  it('requires stable anchors and matching, resolvable references', () => {
    const patch = (summary: typeof first.summary) => catalog.parse([{ ...first, summary }])
    for (const target of ['source:0', 'source:999', 'case:escapadas', 'javascript:alert']) {
      const link = '[x](' + target + ')'
      expect(() => patch({ es: link, en: link })).toThrow()
    }
    expect(() => patch({ es: '[x](source:1)', en: 'x' })).toThrow()
    expect(() =>
      catalog.parse([{ ...first, chapterIds: first.chapterIds.map(() => 'same') }])
    ).toThrow()
    expect(plainText('[A](source:1) y [B](case:dtfetris)')).toBe('A y B')
    expect(getPublicCareerMarkdown()).not.toMatch(/\]\((case|source):/)
  })

  it('keeps canonical URLs and localized social descriptions in sync', async () => {
    for (const p of cases)
      for (const locale of ['es', 'en'] as const) {
        const meta = await caseMetadata(Promise.resolve({ slug: p.slug }), locale)
        expect(String(meta.metadataBase)).toBe('https://www.danilopgon.com/')
        expect(meta.description).toBe(p.description?.[locale] ?? plainText(p.summary[locale]))
        expect(meta.openGraph?.description).toBe(meta.description)
        expect(meta.description).not.toMatch(/\]\((case|source):/)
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
