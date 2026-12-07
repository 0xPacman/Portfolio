import { Contact } from '@/components/sections/Contact'
import { sectionMetadata } from '@/lib/metadata'

export const metadata = sectionMetadata('contact')

export default function ContactPage() {
  return (
    <div className="page-container page-content">
      <Contact />
    </div>
  )
}
