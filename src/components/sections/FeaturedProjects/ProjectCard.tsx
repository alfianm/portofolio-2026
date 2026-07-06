import { Link } from '@tanstack/react-router'
import { cn } from '~/utils/cn'
import type { Project } from '~/data/projects'
import { Badge } from '~/components/ui/badge'
import { buttonClass } from '~/components/ui/button'
import { useParallax } from '~/hooks/useParallax'
import { useReveal } from '~/hooks/useReveal'
import { ArrowUpRightIcon, ExternalLinkIcon, GithubIcon } from '~/components/shared/Icons'

const accentText = {
  signal: 'text-signal',
  flux: 'text-flux',
  ember: 'text-ember',
} as const

const accentBorder = {
  signal: 'group-hover:border-signal/50',
  flux: 'group-hover:border-flux/50',
  ember: 'group-hover:border-ember/50',
} as const

const accentBadge = {
  signal: 'signal',
  flux: 'flux',
  ember: 'ember',
} as const

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.2 })
  // Layer gambar bergerak beda kecepatan dari container (multi-layer depth) — PRD 3.4.
  const imageRef = useParallax<HTMLDivElement>({ speed: 0.12, disableOnMobile: true })
  const reversed = index % 2 === 1

  return (
    <article
      ref={ref}
      className={cn(
        'reveal group grid items-center gap-8 lg:grid-cols-2 lg:gap-14',
        visible && 'is-visible',
      )}
    >
      {/* Media */}
      <div className={cn('order-1', reversed && 'lg:order-2')}>
        <div
          className={cn(
            'relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-colors',
            accentBorder[project.accent],
          )}
        >
          {/* corner node connector (signature) */}
          <span
            className={cn(
              'absolute left-4 top-4 z-10 h-2.5 w-2.5 rounded-full ring-4 ring-surface',
              project.accent === 'signal' && 'bg-signal',
              project.accent === 'flux' && 'bg-flux',
              project.accent === 'ember' && 'bg-ember',
            )}
          />
          <div ref={imageRef} className="absolute inset-0 will-change-transform">
            <img
              src={project.image}
              alt={`Pratinjau ${project.title}`}
              loading="lazy"
              decoding="async"
              className="h-[112%] w-full -translate-y-[6%] scale-105 object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
        </div>
      </div>

      {/* Konten */}
      <div className={cn('order-2', reversed && 'lg:order-1')}>
        <div className="flex items-center gap-3 font-mono text-xs text-muted">
          <span className={accentText[project.accent]}>{project.year}</span>
          <span className="h-1 w-1 rounded-full bg-muted/50" />
          <span>{project.role}</span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {project.title}
        </h3>
        <p className={cn('mt-1.5 text-base font-medium', accentText[project.accent])}>
          {project.tagline}
        </p>

        <p className="mt-4 leading-relaxed text-muted">{project.problem}</p>

        {project.metrics && project.metrics.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {project.metrics.map((m) => (
              <li key={m} className="flex items-center gap-2 text-sm text-foreground">
                <span className={cn('h-1.5 w-1.5 rounded-full', project.accent === 'signal' ? 'bg-signal' : project.accent === 'flux' ? 'bg-flux' : 'bg-ember')} />
                {m}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Badge key={s} tone={accentBadge[project.accent]}>
              {s}
            </Badge>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.caseStudy && (
            <Link
              to="/projects/$projectId"
              params={{ projectId: project.id }}
              className={buttonClass({ size: 'sm', className: 'group/btn' })}
            >
              Baca case study
              <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={buttonClass({ variant: 'outline', size: 'sm' })}
            >
              <ExternalLinkIcon className="h-4 w-4" /> Live
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={buttonClass({ variant: 'ghost', size: 'sm' })}
            >
              <GithubIcon className="h-4 w-4" /> Repo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
