import { Skills } from '@/components/sections/Skills'
import { sectionMetadata } from '@/lib/metadata'

export const metadata = sectionMetadata('skills')

export default function SkillsPage() {
  return (
    <div className="page-container page-content">
      <Skills />
    </div>
  )
}
