import { getAllPosts } from '@/lib/blog'
import { renderSocialCard } from '@/lib/social-card'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }))
}

export async function GET(_request: Request, { params }: RouteContext<'/blog/[slug]/og.png'>) {
  const { slug } = await params
  const post = getAllPosts().find((entry) => entry.slug === slug)
  return post ? renderSocialCard('blog', post) : new Response('Not found', { status: 404 })
}
