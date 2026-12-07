import { articlePath, getAllPosts, getPost } from '@/lib/blog'
import { absoluteUrl, AUTHOR_NAME, sectionPages, SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function GET() {
  const items = getAllPosts('en')
    .map((meta) => {
      const post = getPost(meta.slug, meta.locale)
      const url = escapeXml(absoluteUrl(articlePath(meta.slug, meta.locale)))
      const html = post?.html
        .replace(/(src|href)="\/(?!\/)/g, `$1="${SITE_URL}/`)
        .replaceAll(']]>', ']]]]><![CDATA[>') ?? ''
      const categories = meta.tags
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n')
      const published = new Date(meta.date)
      const pubDate = Number.isNaN(published.getTime())
        ? ''
        : `      <pubDate>${published.toUTCString()}</pubDate>\n`

      return `    <item>
      <title>${escapeXml(meta.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
${pubDate}      <description>${escapeXml(meta.description)}</description>
${categories}
      <content:encoded><![CDATA[${html}]]></content:encoded>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(AUTHOR_NAME)} | Blog</title>
    <link>${absoluteUrl(sectionPages.blog.path)}</link>
    <atom:link href="${absoluteUrl('/feed.xml')}" rel="self" type="application/rss+xml"/>
    <description>Infrastructure, automation, private cloud, and the occasional rabbit hole.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
