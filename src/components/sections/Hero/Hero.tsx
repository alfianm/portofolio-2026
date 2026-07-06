import { useEffect, useRef } from 'react'
import { Container } from '~/components/shared/Container'
import { SchemaGrid } from '~/components/shared/SchemaGrid'
import { buttonClass } from '~/components/ui/button'
import { useParallax } from '~/hooks/useParallax'
import { profile } from '~/data/profile'
import { ArrowRightIcon } from '~/components/shared/Icons'

const techTicker = ['PHP', 'Laravel', 'Filament', 'Livewire', 'JavaScript', 'Tailwind CSS', 'MySQL', 'PostgreSQL']

export function Hero() {
  // Background bergerak lebih lambat dari foreground (parallax depth) — PRD 3.4.
  const bgRef = useParallax<HTMLDivElement>({ speed: 0.35, disableOnMobile: true })
  const contentRef = useRef<HTMLDivElement>(null)

  // Nama & tagline sedikit fade + translate saat mulai scroll turun — PRD 3.4.
  useEffect(() => {
    const el = contentRef.current
    if (!el || typeof window === 'undefined') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return

    let rafId = 0
    let ticking = false
    const update = () => {
      ticking = false
      const vh = window.innerHeight || 800
      const p = Math.min(1, Math.max(0, window.scrollY / (vh * 0.85)))
      el.style.opacity = String(1 - p * 0.9)
      el.style.transform = `translate3d(0, ${(p * 44).toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(update)
        ticking = true
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-16"
      aria-label="Perkenalan"
    >
      {/* Layer background parallax */}
      <div ref={bgRef} className="absolute inset-0 -z-10 will-change-transform">
        <SchemaGrid />
        <div
          className="absolute -left-32 top-10 h-[36rem] w-[36rem] rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--signal) 0%, transparent 65%)', opacity: 0.18 }}
        />
        <div
          className="absolute -right-24 bottom-0 h-[32rem] w-[32rem] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--flux) 0%, transparent 65%)', opacity: 0.14 }}
        />
      </div>

      <Container>
        <div ref={contentRef} className="max-w-3xl will-change-[opacity,transform]">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 font-mono text-sm text-muted backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-flux" />
            <span className="text-signal">$</span> whoami
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Saya {profile.name},{' '}
            <span className="relative whitespace-nowrap text-signal">
              fullstack developer
              <span className="absolute inset-x-0 -bottom-1 h-2 bg-signal/15" aria-hidden="true" />
            </span>
            .
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            6+ tahun membangun aplikasi web fullstack — dari sistem internal enterprise di
            PLN Indonesia Power (Laravel + Filament) sampai e-commerce, company profile, dan
            POS untuk berbagai klien.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className={buttonClass({ size: 'lg', className: 'group' })}>
              Lihat proyek
              <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" className={buttonClass({ variant: 'outline', size: 'lg' })}>
              Ajak kerja sama
            </a>
          </div>

          {/* Tech ticker */}
          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-6">
            <span className="font-mono text-xs uppercase tracking-wider text-muted/70">
              stack
            </span>
            {techTicker.map((tech, i) => (
              <span
                key={tech}
                className="font-mono text-sm text-muted"
                style={{ animation: `float-slow 6s ease-in-out ${i * 0.35}s infinite` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        <a
          href="#projects"
          aria-label="Scroll ke proyek"
          className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1.5 text-muted transition-colors hover:border-signal hover:text-signal"
        >
          <span className="h-2 w-1 animate-bounce rounded-full bg-current" />
        </a>
      </div>
    </section>
  )
}
