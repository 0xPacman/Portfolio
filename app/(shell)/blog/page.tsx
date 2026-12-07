import { Blog } from '@/components/sections/Blog'
import { sectionMetadata } from '@/lib/metadata'

export const metadata = sectionMetadata('blog')

export default function BlogPage() {
  return (
    <div className="page-container page-content">
      <Blog />
    </div>
  )
}
