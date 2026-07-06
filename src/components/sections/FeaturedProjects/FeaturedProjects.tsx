import { Container } from '~/components/shared/Container'
import { SectionMarker } from '~/components/shared/SectionMarker'
import { featuredProjects } from '~/data/projects'
import { ProjectCard } from './ProjectCard'
import { OtherProjects } from './OtherProjects'

export function FeaturedProjects() {
  return (
    <section id="projects" className="relative scroll-mt-20 py-24 sm:py-28" aria-label="Proyek unggulan">
      <Container>
        <div className="max-w-2xl">
          <SectionMarker label="~/projects" tone="signal" />
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Beberapa proyek yang pernah saya garap.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Lima sistem internal yang saya bangun di PLN Indonesia Power dengan Laravel +
            Filament — fokus pada workflow approval, integrasi, dan dokumen. Bukan sekadar
            tempelan tech badge; tiap proyek punya cerita dan keputusan teknisnya.
          </p>
        </div>

        <div className="mt-16 flex flex-col gap-20 sm:gap-24">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <OtherProjects />
      </Container>
    </section>
  )
}
