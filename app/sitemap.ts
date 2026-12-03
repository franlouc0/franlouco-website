import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'
import { getAllArticleIds, getArticleById } from '@/lib/articles'
import { getAllWorkIds, getWorkById } from '@/lib/work'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL
  
  // Get all articles for sitemap (sorted for stable output)
  const articleIds = getAllArticleIds().sort()
  const articleEntries = articleIds.map((id) => {
    const article = getArticleById(id)
    return {
      url: `${baseUrl}/articles/${id}`,
      lastModified: article ? new Date(article.date) : new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }
  })

  // Incomplete work pages stay reachable, but they are omitted until a case study exists.
  const workIds = getAllWorkIds().sort()
  const workEntries = workIds.flatMap((id) => {
    const work = getWorkById(id)
    if (!work || work.noindex) return []
    return [{
      url: `${baseUrl}/work/${id}`,
      ...(work.datePublished ? { lastModified: new Date(work.datePublished) } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    }]
  })

  return [
    {
      url: baseUrl,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date('2026-11-30'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/media`,
      lastModified: new Date('2026-12-03'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/methodology`,
      lastModified: new Date('2026-12-03'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    ...workEntries,
    ...articleEntries,
  ]
}
