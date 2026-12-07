import { Projects } from '@/components/sections/Projects'
import { sectionMetadata } from '@/lib/metadata'

export const metadata = sectionMetadata('projects')

export default function ProjectsPage() {
  return (
    <div className="page-container page-content">
      <Projects />
    </div>
  )
}
