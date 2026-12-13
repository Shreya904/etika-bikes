import type { ReactNode } from "react";

/** Decorative bamboo stalks: segmented stems with a few leaves. */
export function BambooStalks({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 600"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMax meet"
    >
      <g stroke="currentColor" strokeLinecap="round">
        <line x1="40" y1="30" x2="40" y2="600" strokeWidth="9" strokeDasharray="86 7" />
        <line x1="84" y1="110" x2="84" y2="600" strokeWidth="12" strokeDasharray="104 8" />
        <line x1="124" y1="210" x2="124" y2="600" strokeWidth="7" strokeDasharray="70 6" />
      </g>
      <g fill="currentColor">
        <path d="M44 122c22-6 38-22 44-46-24 4-40 20-44 46z" />
        <path d="M36 210C16 202 4 186 0 164c22 6 34 22 36 46z" />
        <path d="M90 226c24-4 42-20 50-44-26 2-44 18-50 44z" />
        <path d="M128 286c16-2 28-12 32-28-18 2-28 12-32 28z" />
      </g>
    </svg>
  );
}

export function ArrowIcon({
  className = "h-5 w-5",
  direction = "right",
}: {
  className?: string;
  direction?: "left" | "right";
}) {
  return (
    <svg
      className={`${className} ${direction === "left" ? "rotate-180" : ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function ClockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

/** The tour's colour dot and name, e.g. "Yellow Tour". */
export function TourBadge({
  dotClass,
  children,
  className = "text-primary-900",
}: {
  dotClass: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] ${className}`}
    >
      <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClass}`} />
      {children}
    </span>
  );
}

/** Route stops drawn as a path: a node per stop joined by short lines. */
export function RoutePath({
  stops,
  label,
  className = "",
}: {
  stops: string[];
  label: string;
  className?: string;
}) {
  return (
    <ol aria-label={label} className={`flex flex-wrap items-center gap-y-2.5 ${className}`}>
      {stops.map((stop, index) => (
        <li key={stop} className="flex items-center text-sm text-gray-800">
          {index > 0 && (
            <span aria-hidden="true" className="mx-2.5 h-px w-5 bg-bamboo-400 sm:w-7" />
          )}
          <span
            aria-hidden="true"
            className="mr-2 h-2 w-2 shrink-0 rounded-full border border-primary-700 bg-white"
          />
          {stop}
        </li>
      ))}
    </ol>
  );
}

export function tourNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}
