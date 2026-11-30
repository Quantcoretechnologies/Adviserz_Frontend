import type { CSSProperties } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * The loader from the design (Figma "Group 5", used on Connect Broker): a
 * brand-gradient dot with three soft rings. The component's two states, rings
 * shown and dot alone, are played as a loop: the rings grow out of the dot and
 * settle back. With reduced motion the rings stay still.
 *
 * Proportions are the design's, measured on its 186 px render: dot 84, rings
 * 116 / 154 / 186, in the accent colour at 40% / 15% / 5%.
 */
const DOT = 84 / 186;
const RINGS = [
  { size: 116 / 186, colour: "bg-accent/40", delay: "0s" },
  { size: 154 / 186, colour: "bg-accent/15", delay: "0.15s" },
  { size: 1, colour: "bg-accent/5", delay: "0.3s" },
] as const;

const SIZES = {
  /** Inline, e.g. inside a list or a panel. */
  sm: "size-12",
  /** A section of a page. */
  md: "size-24",
  /** A whole page; the size used in the design. */
  lg: "size-[186px]",
} as const;

interface LoaderProps {
  size?: keyof typeof SIZES;
  /** Read out by screen readers; not shown. */
  label?: string;
  className?: string;
}

export function Loader({
  size = "md",
  label = "Loading",
  className,
}: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("relative shrink-0", SIZES[size], className)}
    >
      {/* Largest ring first so the smaller ones paint on top of it. */}
      {[...RINGS].reverse().map((ring) => (
        <span
          key={ring.size}
          aria-hidden
          className={cn(
            "absolute inset-0 m-auto rounded-full motion-safe:animate-loader-ring",
            ring.colour,
          )}
          style={
            {
              width: `${ring.size * 100}%`,
              height: `${ring.size * 100}%`,
              animationDelay: ring.delay,
              // Each ring starts at the size of the dot.
              "--loader-ring-from": DOT / ring.size,
            } as CSSProperties
          }
        />
      ))}
      <span
        aria-hidden
        className="absolute inset-0 m-auto rounded-full bg-brand-gradient"
        style={{ width: `${DOT * 100}%`, height: `${DOT * 100}%` }}
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
