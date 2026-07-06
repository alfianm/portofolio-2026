import { useEffect, useRef, useState } from 'react'
import { Container } from '~/components/shared/Container'
import { SectionMarker } from '~/components/shared/SectionMarker'
import { useParallax } from '~/hooks/useParallax'
import { cn } from '~/utils/cn'

interface JourneyItem {
  phase: string
  title: string
  body: string
}

// Timeline karier (kronologis, dari CV).
const journey: JourneyItem[] = [
  {
    phase: '2019 — 2020 · PT Kadetech Media Nasional',
    title: 'Awal karier fullstack',
    body: 'Mulai sebagai fullstack developer: membangun portal berita, sistem monitoring penagihan, dan aplikasi kasir (POS). Fondasi kuat di CodeIgniter dan Laravel.',
  },
  {
    phase: '2020 — 2023 · PT Majapahit Teknologi Indonesia',
    title: 'Puluhan proyek klien',
    body: 'Mengerjakan beragam proyek: e-commerce, company profile, POS, booking, sampai integrasi payment gateway (Xendit, GoPay/OVO). Terbiasa cepat memahami kebutuhan bisnis yang berbeda-beda.',
  },
  {
    phase: '2023 — 2026 · PLN Indonesia Power',
    title: 'Sistem internal enterprise',
    body: 'Membangun aplikasi internal skala perusahaan (CTR, INNOVATION IP, LIQUID, TJSL, TOR/KAK) dengan Laravel + Filament + Livewire — lengkap dengan workflow approval bertingkat, tanda tangan digital, integrasi LDAP/Active Directory, dan Oracle Database.',
  },
  {
    phase: 'Pendidikan',
    title: 'S1 Teknik Informatika',
    body: 'STMIK Dharma Negara Bandung (2022).',
  },
]

export function About() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [fill, setFill] = useState(0)

  const leftDeco = useParallax<HTMLDivElement>({ speed: 0.25, disableOnMobile: true })
  const rightDeco = useParallax<HTMLDivElement>({ speed: -0.2, disableOnMobile: true })

  // Garis progress timeline "terisi" seiring scroll — PRD 3.4.
  useEffect(() => {
    const el = timelineRef.current
    if (!el || typeof window === 'undefined') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) {
      setFill(1)
      return
    }

    let rafId = 0
    let ticking = false
    const update = () => {
      ticking = false
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const start = vh * 0.72
      const p = Math.min(1, Math.max(0, (start - rect.top) / (rect.height * 0.9)))
      setFill((prev) => (Math.abs(prev - p) > 0.004 ? p : prev))
    }
    const onScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(update)
        ticking = true
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-28" aria-label="Tentang saya">
      {/* Dekorasi parallax kiri/kanan */}
      <div
        ref={leftDeco}
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-32 h-64 w-64 rounded-full blur-3xl will-change-transform"
        style={{ background: 'radial-gradient(circle, var(--ember) 0%, transparent 70%)', opacity: 0.1 }}
      />
      <div
        ref={rightDeco}
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-24 h-72 w-72 rounded-full blur-3xl will-change-transform"
        style={{ background: 'radial-gradient(circle, var(--signal) 0%, transparent 70%)', opacity: 0.1 }}
      />

      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Narasi */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionMarker label="~/about" tone="ember" />
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Sedikit cerita tentang saya.
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Saya fullstack developer dengan pengalaman lebih dari 6 tahun di backend dan
              frontend. Terbiasa membangun aplikasi web dari nol memakai berbagai bahasa dan
              framework — paling dalam di ekosistem PHP/Laravel.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Belakangan fokus pada sistem internal enterprise di PLN Indonesia Power:
              aplikasi dengan workflow approval bertingkat, dokumen &amp; tanda tangan
              digital, serta integrasi ke direktori dan database perusahaan. Nyaman bekerja
              mandiri maupun dalam tim.
            </p>
          </div>

          {/* Timeline */}
          <div ref={timelineRef} className="relative pl-10">
            {/* track + fill */}
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" aria-hidden="true">
              <div
                className="w-px origin-top bg-gradient-to-b from-signal via-flux to-ember"
                style={{ height: `${fill * 100}%`, transition: 'height 120ms linear' }}
              />
            </div>

            <ol className="flex flex-col gap-10">
              {journey.map((item, i) => {
                const ratio = journey.length > 1 ? i / (journey.length - 1) : 0
                const on = fill >= ratio - 0.02
                return (
                  <li key={item.phase} className="relative">
                    {/* node */}
                    <span
                      className={cn(
                        'absolute -left-[38px] top-1 grid h-4 w-4 place-items-center rounded-full border-2 bg-background transition-colors duration-300',
                        on ? 'border-signal' : 'border-border',
                      )}
                      aria-hidden="true"
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full transition-colors duration-300',
                          on ? 'bg-signal' : 'bg-border',
                        )}
                      />
                    </span>
                    <p className="font-mono text-xs uppercase tracking-wider text-muted">
                      {item.phase}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{item.body}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  )
}
