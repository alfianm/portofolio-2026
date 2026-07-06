import { useEffect, useRef } from 'react'

interface ParallaxOptions {
  /** Kekuatan gerak. Positif = layer bergerak lebih lambat (efek jauh). */
  speed?: number
  /** Matikan efek (mis. untuk elemen tertentu). */
  disabled?: boolean
  /** Nonaktifkan di mobile demi performa (default true, sesuai PRD 3.4). */
  disableOnMobile?: boolean
}

/**
 * Parallax ringan berbasis requestAnimationFrame + transform (tanpa library berat).
 * Menghormati prefers-reduced-motion dan otomatis mati di mobile.
 * Mengembalikan ref untuk ditempel ke elemen layer.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  { speed = 0.2, disabled = false, disableOnMobile = true }: ParallaxOptions = {},
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof window === 'undefined') return

    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobileMq = window.matchMedia('(max-width: 640px)')

    let rafId = 0
    let ticking = false

    const update = () => {
      ticking = false
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight
      const center = rect.top + rect.height / 2
      // -1 (elemen di bawah viewport) .. 0 (tengah) .. 1 (di atas)
      const progress = (center - vh / 2) / (vh / 2 + rect.height / 2)
      const offset = -progress * speed * 100
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`
    }

    const onScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(update)
        ticking = true
      }
    }

    const isEnabled = () =>
      !disabled && !reduceMq.matches && !(disableOnMobile && mobileMq.matches)

    const attach = () => {
      detach()
      if (isEnabled()) {
        update()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
      } else {
        el.style.transform = ''
      }
    }

    const detach = () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }

    attach()
    reduceMq.addEventListener('change', attach)
    mobileMq.addEventListener('change', attach)

    return () => {
      cancelAnimationFrame(rafId)
      detach()
      reduceMq.removeEventListener('change', attach)
      mobileMq.removeEventListener('change', attach)
    }
  }, [speed, disabled, disableOnMobile])

  return ref
}
