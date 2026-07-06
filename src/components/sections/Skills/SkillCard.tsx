import { cn } from '~/utils/cn'
import type { SkillGroup } from '~/data/skills'
import { Card } from '~/components/ui/card'
import { useReveal } from '~/hooks/useReveal'

const accentText = {
  signal: 'text-signal',
  flux: 'text-flux',
  ember: 'text-ember',
} as const

const accentDot = {
  signal: 'bg-signal',
  flux: 'bg-flux',
  ember: 'bg-ember',
} as const

export function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.2 })

  return (
    <Card
      ref={ref}
      className={cn(
        'reveal relative overflow-hidden p-6 transition-colors hover:border-border/80',
        visible && 'is-visible',
      )}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="flex items-center gap-2.5">
        <span className={cn('h-2 w-2 rounded-full', accentDot[group.accent])} />
        <span className={cn('font-mono text-sm', accentText[group.accent])}>{group.label}</span>
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">{group.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{group.blurb}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {group.items.map((item, i) => (
          <li
            key={item}
            className={cn(
              'reveal rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-foreground',
              visible && 'is-visible',
            )}
            style={{ transitionDelay: `${index * 90 + 180 + i * 60}ms` }}
          >
            {item}
          </li>
        ))}
      </ul>
    </Card>
  )
}
