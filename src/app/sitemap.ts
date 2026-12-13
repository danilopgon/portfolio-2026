import { publishedProjects } from '@/lib/projects'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publishedProjects().flatMap(({ slug }) => {
      const languages = {
        es: 'https://danilopgon.com/work/' + slug,
        en: 'https://danilopgon.com/en/work/' + slug,
      }
      return Object.values(languages).map((url) => ({ url, alternates: { languages } }))
    }),
    {
      url: 'https://danilopgon.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://danilopgon.com/enlaces',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}
