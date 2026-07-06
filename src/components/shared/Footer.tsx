import { Link } from '@tanstack/react-router'
import { Container } from './Container'
import { navItems, profile } from '~/data/profile'
import { LinkedinIcon, MailIcon, WhatsappIcon } from './Icons'

export function Footer() {
  const year = new Date().getFullYear()

  const scrollTop = (e: React.MouseEvent) => {
    if (typeof window === 'undefined') return
    if (window.location.pathname === '/') {
      e.preventDefault()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  return (
    <footer className="relative border-t border-border bg-surface/40">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link
              to="/"
              onClick={scrollTop}
              className="flex items-center gap-2.5"
              aria-label={`${profile.name} — beranda`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-md border border-border bg-surface font-mono text-lg font-bold text-signal">
                {profile.initials}
                <span className="text-flux">_</span>
              </span>
              <span className="font-display text-base font-semibold">{profile.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted">{profile.tagline}</p>
            <p className="mt-4 font-mono text-xs text-muted/80">
              Dibalut TanStack Start · React · Tailwind CSS.
            </p>
          </div>

          {/* Navigasi */}
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">
              ~/navigasi
            </p>
            <ul className="flex flex-col gap-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak/sosial */}
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">
              ~/terhubung
            </p>
            <div className="flex items-center gap-2">
              <a
                href={profile.socials.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-md border border-border text-muted transition-colors hover:border-flux hover:text-flux"
              >
                <WhatsappIcon />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-md border border-border text-muted transition-colors hover:border-signal hover:text-signal"
              >
                <LinkedinIcon />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="grid h-10 w-10 place-items-center rounded-md border border-border text-muted transition-colors hover:border-signal hover:text-signal"
              >
                <MailIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row">
          <p>
            &copy; {year} {profile.name}. Semua hak dilindungi.
          </p>
          <p className="font-mono text-xs">
            <span className="text-flux">$</span> status: open to work
          </p>
        </div>
      </Container>
    </footer>
  )
}
