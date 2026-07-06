import { otherProjects } from '~/data/projects'
import { useReveal } from '~/hooks/useReveal'
import { cn } from '~/utils/cn'

export function OtherProjects() {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.08 })

  return (
    <div className="mt-24">
      <div className="max-w-2xl">
        <p className="font-mono text-sm text-flux">~/other-work</p>
        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
          Pengalaman proyek lainnya
        </h3>
        <p className="mt-3 text-muted">
          Sebagian proyek klien selama di PT Majapahit Teknologi Indonesia &amp; PT Kadetech
          Media Nasional — e-commerce, company profile, POS, sampai integrasi payment gateway.
        </p>
      </div>

      <div ref={ref} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((p, i) => (
          <div
            key={`${p.name}-${p.org}`}
            className={cn(
              'reveal flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border/70',
              visible && 'is-visible',
            )}
            style={{ transitionDelay: `${(i % 3) * 80 + Math.floor(i / 3) * 40}ms` }}
          >
            <div className="flex items-start justify-between gap-3">
              <h4 className="font-display text-base font-semibold leading-tight">{p.name}</h4>
              <span className="shrink-0 font-mono text-xs text-muted">{p.period}</span>
            </div>
            <p className="mt-1 font-mono text-xs text-signal">{p.org}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="rounded border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
