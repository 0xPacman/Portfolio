import { getAllPosts } from '@/lib/blog'
import { renderSocialCard } from '@/lib/social-card'
import { SHARE_SECTIONS, type ShareSection } from '@/lib/social-image-paths'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return [
    ...SHARE_SECTIONS.map((section) => ({ card: [`${section}.png`] })),
    ...getAllPosts().map(({ slug }) => ({ card: ['blog', `${slug}.png`] })),
    ...getAllPosts('ar').map(({ slug }) => ({ card: ['blog', 'ar', `${slug}.png`] })),
  ]
}

export async function GET(_request: Request, { params }: RouteContext<'/share/v2/[...card]'>) {
  const { card } = await params
  const file = card.at(-1) ?? ''
  if (!file.endsWith('.png')) return new Response('Not found', { status: 404 })

  const name = file.slice(0, -'.png'.length)
  if (card.length === 1 && SHARE_SECTIONS.includes(name as ShareSection)) {
    return renderSocialCard(name as ShareSection)
  }

  if (card[0] === 'blog' && (card.length === 2 || (card.length === 3 && card[1] === 'ar'))) {
    const post = getAllPosts(card.length === 3 ? 'ar' : 'en').find(({ slug }) => slug === name)
    if (post) return renderSocialCard('blog', post)
  }

  return new Response('Not found', { status: 404 })
}
