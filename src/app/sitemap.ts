import { publishedProjects } from '@/lib/projects'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publishedProjects().flatMap(({ slug }) => {
      const languages = {
        es: 'https://www.danilopgon.com/work/' + slug,
        en: 'https://www.danilopgon.com/en/work/' + slug,
      }
      return Object.values(languages).map((url) => ({ url, alternates: { languages } }))
    }),
    {
      url: 'https://www.danilopgon.com',
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://www.danilopgon.com/enlaces',
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}
