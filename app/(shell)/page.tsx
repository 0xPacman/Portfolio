import { About } from '@/components/sections/About'
import { sectionMetadata } from '@/lib/metadata'
import { generateJSONLD, profileStructuredData } from '@/lib/schema'

export const metadata = sectionMetadata('home')

export default function HomePage() {
  return (
    <div className="page-container page-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={generateJSONLD(profileStructuredData())} />
      <About />
    </div>
  )
}
