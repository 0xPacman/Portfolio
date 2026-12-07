import type { BlogPosting, BreadcrumbList, Graph, Person, ProfilePage, WebSite } from 'schema-dts'
import { articleLanguage, articlePath, type PostMeta } from '@/lib/blog'
import { articleShareImagePath } from '@/lib/social-image-paths'
import { absoluteUrl, AUTHOR_NAME, sectionPages, SITE_NAME } from '@/lib/site'

const homeUrl = absoluteUrl(sectionPages.home.path)
const websiteId = `${homeUrl}#website`
const authorId = `${homeUrl}#person`
const author = {
  '@type': 'Person',
  '@id': authorId,
  name: AUTHOR_NAME,
  url: homeUrl,
} satisfies Person

export function profileStructuredData(): Graph {
  const profile: ProfilePage = {
    '@type': 'ProfilePage',
    '@id': `${homeUrl}#profile`,
    url: homeUrl,
    name: sectionPages.home.title,
    description: sectionPages.home.description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    mainEntity: {
      ...author,
      alternateName: SITE_NAME,
      jobTitle: 'Cloud Infrastructure Engineer',
      image: absoluteUrl('/media/PDP.png'),
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Casablanca',
        addressCountry: 'MA',
      },
      sameAs: ['https://github.com/0xPacman', 'https://linkedin.com/in/0xpacman'],
    },
  }

  const website: WebSite = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: homeUrl,
    name: SITE_NAME,
    alternateName: AUTHOR_NAME,
    description: sectionPages.home.description,
    publisher: { '@id': authorId },
  }

  return { '@context': 'https://schema.org', '@graph': [website, profile] }
}

export function articleStructuredData(meta: PostMeta, words: number, readingTime: number): Graph {
  const { slug, locale, title, description, date, updated, tags } = meta
  const url = absoluteUrl(articlePath(slug, locale))
  const article: BlogPosting = {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    url,
    headline: title,
    description,
    datePublished: date,
    dateModified: updated,
    inLanguage: articleLanguage(locale),
    wordCount: words,
    timeRequired: `PT${readingTime}M`,
    keywords: tags,
    articleSection: tags[0],
    image: absoluteUrl(articleShareImagePath(slug, locale)),
    mainEntityOfPage: { '@id': url },
    isPartOf: { '@id': websiteId },
    author,
    publisher: { '@id': authorId },
  }
  const breadcrumbs: BreadcrumbList = {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: homeUrl },
      { '@type': 'ListItem', position: 2, name: 'Field notes', item: absoluteUrl(sectionPages.blog.path) },
      { '@type': 'ListItem', position: 3, name: title, item: url },
    ],
  }
  return { '@context': 'https://schema.org', '@graph': [article, breadcrumbs] }
}

export function generateJSONLD(schema: Graph) {
  return { __html: JSON.stringify(schema).replace(/</g, '\\u003c') }
}
