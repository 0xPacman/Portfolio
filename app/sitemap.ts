import type { MetadataRoute } from 'next'
import { articleAlternates, articlePath, getAllPosts } from '@/lib/blog'
import { absoluteUrl, sectionPages } from '@/lib/site'

export const dynamic = 'force-static'
export const revalidate = false

export default function sitemap(): MetadataRoute.Sitemap {
  const sections = Object.values(sectionPages).map(({ path }) => ({
    url: absoluteUrl(path),
  }))

  const articles = [...getAllPosts('en'), ...getAllPosts('ar')].map((post) => {
    const alternates = articleAlternates(post.slug, post.locale)
    const lastModified = new Date(post.updated ?? post.date)

    return {
      url: absoluteUrl(articlePath(post.slug, post.locale)),
      lastModified: Number.isNaN(lastModified.getTime()) ? undefined : lastModified,
      alternates: alternates
        ? {
            languages: Object.fromEntries(
              Object.entries(alternates).map(([language, path]) => [language, absoluteUrl(path)])
            ),
          }
        : undefined,
    }
  })

  return [...sections, ...articles]
}
