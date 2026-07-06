import { useScrollProgress } from '~/hooks/useScrollProgress'

/** Indikator progress scroll di paling atas halaman (cocok dengan tema parallax, PRD 3.1). */
export function ScrollProgress() {
  const progress = useScrollProgress()
  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-signal via-flux to-signal"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
