import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'

const text = z.string().trim().min(1)
const localized = z.object({ es: text, en: text })
const url = z.url({ protocol: /^https$/ })
const chapter = z.object({ heading: text, paragraphs: z.array(text).min(1) })
const chapters = z.array(chapter).min(1)
const project = z
  .object({
    slug: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    name: text,
    order: z.number().int().positive(),
    featured: z.boolean(),
    wip: z.boolean().default(false),
    public: z.boolean(),
    verified: z.iso.date(),
    stack: z.array(text).min(1),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    image: text.regex(/^\/images\/projects\/[\w-]+\.(webp|png)$/),
    repo: url,
    demo: url.optional(),
    sources: z.array(localized.extend({ url })).min(1),
    title: localized,
    teaser: localized,
    summary: localized,
    role: localized,
    status: localized,
    caption: localized,
    chapters: z.object({ es: chapters, en: chapters }),
  })
  .refine((p) => p.chapters.es.length === p.chapters.en.length, 'Translate every chapter')
export const catalog = z
  .array(project)
  .refine((items) => new Set(items.map((p) => p.slug)).size === items.length, 'Duplicate slug')

function parseChapters(markdown: string) {
  return markdown
    .trim()
    .split(/^## /m)
    .slice(1)
    .map((block) => {
      const [heading, ...lines] = block.trim().split('\n')
      return {
        heading,
        paragraphs: lines
          .join('\n')
          .trim()
          .split(/\n\s*\n/),
      }
    })
}

export function parseProject(markdown: string) {
  const { data, content } = matter(markdown)
  const parts = content.trim().split(/^# (es|en)\s*$/m)
  if (parts.length !== 5 || parts[0] || parts[1] !== 'es' || parts[3] !== 'en')
    throw new Error('Expected # es and # en')
  return project.parse({
    ...data,
    chapters: { es: parseChapters(parts[2]), en: parseChapters(parts[4]) },
  })
}

const root = path.join(process.cwd(), 'content/work')
export function publishedProjects() {
  const items = readdirSync(root)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const item = parseProject(readFileSync(path.join(root, file), 'utf8'))
      if (!existsSync(path.join(process.cwd(), 'public', item.image)))
        throw new Error('Missing cover for ' + item.slug)
      return item
    })
  return selectPublished(items)
}

export function selectPublished(items: Project[]) {
  return catalog
    .parse(items)
    .filter((p) => p.public)
    .sort((a, b) => a.order - b.order)
}
export function projectCards() {
  return publishedProjects().map(({ slug, name, featured, wip, teaser, image, width, height }) => ({
    slug,
    name,
    featured,
    wip,
    teaser,
    image,
    width,
    height,
  }))
}
export type ProjectCard = ReturnType<typeof projectCards>[number]
type Project = z.infer<typeof project>
