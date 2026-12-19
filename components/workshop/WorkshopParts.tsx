import type { CSSProperties, ReactNode } from "react";
import { CaneSection, FrameLines, WheelRings } from "@/components/decor/BikeDecor";
import { Container } from "@/components/ui/Container";

const greenRule = { "--rule-color": "var(--color-primary-600)" } as CSSProperties;

/** Shared type scale for the workshop pages, matching the homepage headings. */
export const workshopHeading =
  "text-balance text-4xl leading-[1.08] text-primary-800 sm:text-5xl lg:text-6xl";
export const workshopBody = "text-lg leading-relaxed text-gray-800";

/** Small uppercase label with a short bamboo line in front of it. */
export function WorkshopLabel({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-primary-800">
      <span aria-hidden="true" className="h-px w-10 shrink-0 bg-bamboo-400" />
      {children}
    </p>
  );
}

/** Icon holder: a fine ring, like a bamboo node seen end-on. */
export function IconRing({
  children,
  className = "border-primary-700 text-primary-800",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-12 w-12 shrink-0 rounded-full border-2 p-2.5 ${className}`}
    >
      {children}
    </svg>
  );
}

type ClosingDecor = "frame" | "blueprint" | "wheel";

/**
 * The closing block every workshop page ends on: warm bamboo paper standing on a ground
 * line, so it reads as its own section above the dark green footer. Each page picks the
 * drawing that matches its own opening.
 */
export function WorkshopClosing({
  title,
  decor,
  label,
  children,
}: {
  title: string;
  decor: ClosingDecor;
  /** Optional small label shown above the title. */
  label?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-bamboo-100 ${decor === "blueprint" ? "blueprint-grid" : ""}`}
    >
      {decor === "wheel" && (
        <WheelRings className="wheel-spin pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[26rem] w-[26rem] text-bamboo-300 lg:-bottom-56 lg:-left-48 lg:h-[36rem] lg:w-[36rem]" />
      )}
      {decor === "frame" && (
        <CaneSection className="pointer-events-none absolute -left-24 -top-24 -z-10 h-64 w-64 text-bamboo-200 lg:h-96 lg:w-96" />
      )}
      <Container maxWidth="2xl">
        <div className="bamboo-rule" style={greenRule} aria-hidden="true" />
        <div className="grid gap-10 pb-4 pt-16 lg:grid-cols-12 lg:gap-20 lg:pt-24">
          <div className="tour-reveal lg:col-span-6">
            {decor === "blueprint" && (
              <div aria-hidden="true" className="measure-rule mb-8 w-40" style={greenRule} />
            )}
            {label && (
              <div className="mb-6">
                <WorkshopLabel>{label}</WorkshopLabel>
              </div>
            )}
            <h2 className="text-balance text-4xl leading-[1.06] text-primary-900 sm:text-5xl lg:text-6xl">
              {title}
            </h2>
          </div>
          <div className="tour-reveal space-y-5 text-lg leading-relaxed text-gray-900 lg:col-span-6 [&_p]:text-gray-900">
            {children}
          </div>
        </div>

        <div className="mt-10 lg:mt-6">
          {decor === "wheel" ? (
            <CaneSection className="mb-3 ml-auto h-24 w-24 text-bamboo-500 sm:h-28 sm:w-28" />
          ) : (
            <FrameLines className="-mb-1 ml-auto w-44 text-bamboo-500 sm:w-56 lg:-mb-1.5 lg:w-64" />
          )}
          <div aria-hidden="true" className="bamboo-rule" style={{ "--rule-color": "var(--color-bamboo-500)" } as CSSProperties} />
        </div>
      </Container>
      <div aria-hidden="true" className="h-12 lg:h-16" />
    </section>
  );
}
