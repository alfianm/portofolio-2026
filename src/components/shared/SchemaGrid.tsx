import { cn } from '~/utils/cn'

/**
 * Motif signature: grid skema + node & konektor (seperti diagram arsitektur/ER).
 * Murni dekoratif (aria-hidden), tidak menghalangi teks. Dipakai sebagai layer parallax.
 */
export function SchemaGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      {/* Grid halus */}
      <div
        className="absolute inset-0 schema-grid opacity-70"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 60% at 50% 35%, #000 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 60% at 50% 35%, #000 40%, transparent 100%)',
        }}
      />

      {/* Node + konektor */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="var(--signal)" strokeOpacity="0.28" strokeWidth="1">
          <path d="M150 620 L150 430 L420 430 L420 250" />
          <path d="M150 430 L420 430" />
          <path d="M420 250 L720 250 L720 470" />
          <path d="M720 250 L1010 250 L1010 560" />
          <path d="M720 470 L980 470" />
        </g>
        <g fill="var(--flux)">
          <circle cx="150" cy="620" r="3.5" />
          <circle cx="420" cy="250" r="3.5" />
          <circle cx="720" cy="470" r="3.5" />
          <circle cx="1010" cy="560" r="3.5" />
        </g>
        <g fill="var(--signal)">
          <circle cx="150" cy="430" r="4" style={{ animation: 'pulse-node 3.2s ease-in-out infinite' }} />
          <circle cx="720" cy="250" r="4" style={{ animation: 'pulse-node 3.2s ease-in-out infinite 0.8s' }} />
          <circle cx="1010" cy="250" r="4" style={{ animation: 'pulse-node 3.2s ease-in-out infinite 1.6s' }} />
          <circle cx="980" cy="470" r="3.5" style={{ animation: 'pulse-node 3.2s ease-in-out infinite 2.2s' }} />
        </g>
      </svg>
    </div>
  )
}
