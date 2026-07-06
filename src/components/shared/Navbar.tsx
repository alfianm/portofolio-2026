import { useEffect, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { cn } from '~/utils/cn'
import { navItems, profile } from '~/data/profile'
import { ThemeToggle } from './ThemeToggle'
import { Button } from '~/components/ui/button'
import { CloseIcon, MenuIcon } from './Icons'

export function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')

  // Ubah style saat scroll (transparent -> solid), PRD 3.1
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lacak section aktif (hanya di home)
  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === 'undefined') return
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [isHome])

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    setOpen(false)
    if (!isHome) return // biarkan anchor navigasi ke /#id
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/65'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8"
        aria-label="Navigasi utama"
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-md"
          onClick={(e) => handleNavClick(e as React.MouseEvent, 'top')}
          aria-label={`${profile.name} — beranda`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-md border border-border bg-surface font-mono text-lg font-bold text-signal shadow-sm">
            {profile.initials}
            <span className="text-flux">_</span>
          </span>
          <span className="font-display text-base font-semibold tracking-tight">
            {profile.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground',
                isHome && active === item.id && 'text-foreground',
              )}
              aria-current={isHome && active === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
          <div className="mx-1 h-5 w-px bg-border" />
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          'overflow-hidden border-t border-border bg-background/95 backdrop-blur-md transition-[max-height,opacity] duration-300 md:hidden',
          open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="rounded-md px-3 py-3 font-mono text-sm text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              <span className="text-signal">~/</span>
              {item.label.toLowerCase()}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
