import type { MetadataRoute } from 'next'
import { BLOG_CATEGORIES, getAllPosts } from '@/lib/blog'

const SITE_URL = 'https://www.exquisitecamping.co.zw'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const latest = posts[0]?.updatedAt ?? posts[0]?.publishedAt

  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: latest, changeFrequency: 'weekly', priority: 0.8 },
    ...BLOG_CATEGORIES.map((c) => ({
      url: `${SITE_URL}/blog/category/${c.key}`,
      lastModified: latest,
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.updatedAt ?? p.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
