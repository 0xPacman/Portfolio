import type { Metadata } from 'next'
import Link from 'next/link'
import { sectionPages } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: sectionPages.home.path },
}

export default function AboutRedirect() {
  return (
    <div className="page-container page-content">
      <meta httpEquiv="refresh" content={`0;url=${sectionPages.home.path}`} />
      <Link href={sectionPages.home.path}>Go to the homepage</Link>
    </div>
  )
}
