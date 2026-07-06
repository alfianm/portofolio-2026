import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { getProject } from '~/data/projects'
import { Container } from '~/components/shared/Container'
import { Badge } from '~/components/ui/badge'
import { buttonClass } from '~/components/ui/button'
import { SITE, seo } from '~/utils/seo'
import {
  ArrowLeftIcon,
  ExternalLinkIcon,
  GithubIcon,
} from '~/components/shared/Icons'

export const Route = createFileRoute('/projects/$projectId')({
  loader: ({ params }) => {
    const project = getProject(params.projectId)
    if (!project || !project.caseStudy) throw notFound()
    return project
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    return {
      meta: seo({
        title: `${loaderData.title} — Case Study | ${SITE.name}`,
        description: loaderData.tagline,
        image: loaderData.image,
      }),
    }
  },
  component: CaseStudy,
})

const accentText = {
  signal: 'text-signal',
  flux: 'text-flux',
  ember: 'text-ember',
} as const

function CaseStudy() {
  const project = Route.useLoaderData()
  const cs = project.caseStudy!

  return (
    <article className="pt-28 pb-24">
      <Container>
        <Link
          to="/"
          hash="projects"
          className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon className="h-4 w-4" /> semua proyek
        </Link>

        {/* Header */}
        <header className="mt-8 max-w-3xl">
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className={accentText[project.accent]}>~/projects/{project.id}</span>
            <span className="h-1 w-1 rounded-full bg-muted/50" />
            <span>{project.year}</span>
            <span className="h-1 w-1 rounded-full bg-muted/50" />
            <span>{project.role}</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className={`mt-3 text-lg font-medium ${accentText[project.accent]}`}>
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Badge key={s} tone={project.accent}>
                {s}
              </Badge>
            ))}
          </div>

          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={buttonClass({ size: 'sm' })}
                >
                  <ExternalLinkIcon className="h-4 w-4" /> Kunjungi live
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={buttonClass({ variant: 'outline', size: 'sm' })}
                >
                  <GithubIcon className="h-4 w-4" /> Repository
                </a>
              )}
            </div>
          )}
        </header>

        {/* Cover */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
          <img
            src={project.image}
            alt={`Pratinjau ${project.title}`}
            className="aspect-[16/9] w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Body */}
        <div className="mx-auto mt-16 grid max-w-3xl gap-14">
          <Block label="01 · Problem" title="Masalah yang diselesaikan">
            <p>{project.problem}</p>
          </Block>

          <Block label="02 · Approach" title="Pendekatan teknis">
            <p>{project.approach}</p>
          </Block>

          <section aria-labelledby="key-decisions">
            <p className="font-mono text-sm text-signal">03 · Key Decisions</p>
            <h2 id="key-decisions" className="mt-2 font-display text-2xl font-bold tracking-tight">
              Keputusan penting &amp; trade-off
            </h2>
            <div className="mt-6 flex flex-col gap-4">
              {cs.keyDecisions.map((d) => (
                <div
                  key={d.heading}
                  className="rounded-xl border border-border bg-surface p-5 sm:p-6"
                >
                  <h3 className="font-display text-lg font-semibold">{d.heading}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{d.body}</p>
                </div>
              ))}
            </div>
          </section>

          <Block label="04 · Result" title="Hasil">
            <p>{cs.result}</p>
          </Block>
        </div>

        {/* Foot nav */}
        <div className="mx-auto mt-16 max-w-3xl border-t border-border pt-8">
          <Link to="/" hash="projects" className={buttonClass({ variant: 'outline' })}>
            <ArrowLeftIcon className="h-4 w-4" /> Kembali ke daftar proyek
          </Link>
        </div>
      </Container>
    </article>
  )
}

function Block({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section>
      <p className="font-mono text-sm text-signal">{label}</p>
      <h2 className="mt-2 font-display text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 leading-relaxed text-muted [&_p]:text-lg">{children}</div>
    </section>
  )
}
