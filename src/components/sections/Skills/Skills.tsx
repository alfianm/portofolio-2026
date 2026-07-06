import { Container } from '~/components/shared/Container'
import { SectionMarker } from '~/components/shared/SectionMarker'
import { skillGroups } from '~/data/skills'
import { useParallax } from '~/hooks/useParallax'
import { SkillCard } from './SkillCard'

export function Skills() {
  // Background subtle parallax shift — PRD 3.4.
  const bgRef = useParallax<HTMLDivElement>({ speed: 0.18, disableOnMobile: true })

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 overflow-hidden border-y border-border bg-surface/30 py-24 sm:py-28"
      aria-label="Keahlian"
    >
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute inset-0 -z-10 schema-grid opacity-40 will-change-transform"
      />

      <Container>
        <div className="max-w-2xl">
          <SectionMarker label="~/skills" tone="flux" />
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Teknologi yang biasa saya pakai.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Bukan daftar datar. Ini peta tumpukan yang benar-benar saya pakai untuk
            mengirim produk end-to-end — dari database sampai antarmuka.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <SkillCard key={group.id} group={group} index={i} />
          ))}
        </div>
      </Container>
    </section>
  )
}
