/** Decorative linework drawn from bicycle parts. All of it is aria-hidden. */

const SPOKES = Array.from({ length: 24 }, (_, index) => (index * 360) / 24);

/** A bicycle wheel: tyre, rim, hub and spokes as fine lines. */
export function WheelRings({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="1.2">
        <circle cx="200" cy="200" r="197" />
        <circle cx="200" cy="200" r="182" />
        <circle cx="200" cy="200" r="16" />
        <circle cx="200" cy="200" r="5" />
        {SPOKES.map((angle) => (
          <line
            key={angle}
            x1="200"
            y1="184"
            x2="200"
            y2="18"
            transform={`rotate(${angle} 200 200)`}
          />
        ))}
      </g>
    </svg>
  );
}

/** A bamboo bicycle frame as a technical line drawing, with a node on each tube. */
export function FrameLines({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 485 315" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="100" cy="215" r="90" />
        <circle cx="100" cy="215" r="80" />
        <circle cx="385" cy="215" r="90" />
        <circle cx="385" cy="215" r="80" />
        <circle cx="100" cy="215" r="6" />
        <circle cx="385" cy="215" r="6" />
        <circle cx="200" cy="220" r="14" />
        {/* frame */}
        <path d="M200 220 182 95 335 98 343 140Z" />
        <path d="M200 220 100 215 182 95" />
        <path d="M343 140 385 215" />
        {/* saddle and handlebar */}
        <path d="M182 95 178 70M158 68h44" />
        <path d="M335 98 330 66M330 66h30" />
      </g>
      <g fill="currentColor">
        <circle cx="191" cy="157" r="3.5" />
        <circle cx="258" cy="96.5" r="3.5" />
        <circle cx="271" cy="180" r="3.5" />
        <circle cx="150" cy="217.5" r="3.5" />
        <circle cx="141" cy="155" r="3.5" />
      </g>
    </svg>
  );
}

const FIBRES = Array.from({ length: 30 }, (_, index) => (index * 360) / 30);

/** A bamboo cane seen end-on: skin, wall, fibres and the hollow centre. */
export function CaneSection({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="1.2">
        <circle cx="100" cy="100" r="97" />
        <circle cx="100" cy="100" r="91" />
        <circle cx="100" cy="100" r="60" />
        <circle cx="100" cy="100" r="55" />
      </g>
      <g fill="currentColor">
        {FIBRES.map((angle) => (
          <circle key={angle} cx="100" cy="24" r="1.8" transform={`rotate(${angle} 100 100)`} />
        ))}
        {FIBRES.map((angle) => (
          <circle
            key={angle}
            cx="100"
            cy="33"
            r="1.2"
            transform={`rotate(${angle + 6} 100 100)`}
          />
        ))}
      </g>
    </svg>
  );
}

/** A horizontal bamboo cane: a thin line broken at each node. */
export function NodeRule({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`bamboo-rule ${className}`} />;
}

/** A single bamboo node marker for lists. */
export function NodeDot({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full border-2 border-primary-600 ${className}`}
    />
  );
}
