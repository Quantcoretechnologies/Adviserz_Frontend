import Image from "next/image";
import type { CSSProperties } from "react";
import type { MarketQuote } from "@/data/placeholder";
import { cn } from "@/lib/utils/cn";

/** Scroll speed: seconds for one quote to pass. */
const SECONDS_PER_QUOTE = 6;

/**
 * A row of index quotes across the top of the app, scrolling endlessly
 * (marquee). The quotes are rendered twice and the track moves by exactly one
 * copy, so the loop has no visible seam. Hovering pauses it so a quote can be
 * read; with reduced motion it stays still and can be scrolled by hand.
 */
export function MarketTicker({ quotes }: { quotes: MarketQuote[] }) {
  if (quotes.length === 0) return null;
  return (
    <section
      aria-label="Market indices"
      className="group w-full overflow-hidden bg-background [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-48px),transparent)] py-3 pl-6 motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]"
    >
      <div
        className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={
          {
            "--marquee-duration": `${quotes.length * SECONDS_PER_QUOTE}s`,
          } as CSSProperties
        }
      >
        <QuoteList quotes={quotes} />
        {/* The second copy only completes the loop; screen readers skip it. */}
        <QuoteList quotes={quotes} hidden className="motion-reduce:hidden" />
      </div>
    </section>
  );
}

function QuoteList({
  quotes,
  hidden = false,
  className,
}: {
  quotes: MarketQuote[];
  hidden?: boolean;
  className?: string;
}) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={cn("flex shrink-0 items-center gap-5 pr-5", className)}
    >
      {quotes.map((quote, index) => (
        <li
          key={`${quote.name}-${index}`}
          className="flex shrink-0 items-center gap-5"
        >
          <Quote quote={quote} />
          <span aria-hidden className="h-[39px] w-px shrink-0 bg-divider" />
        </li>
      ))}
    </ul>
  );
}

function Quote({ quote }: { quote: MarketQuote }) {
  const up = quote.direction === "up";
  return (
    <div className="-mx-2 flex items-center gap-2 rounded-lg px-2 py-1 font-semibold transition-colors duration-200 hover:bg-surface">
      <div className="flex flex-col">
        <span className="font-display text-sm whitespace-nowrap text-foreground">
          {quote.name}
        </span>
        <span className="text-xs tracking-[-0.18px] text-subtle">
          {quote.price}
        </span>
      </div>
      <Image
        src={up ? "/icons/app/trend-up.svg" : "/icons/app/trend-down.svg"}
        alt={up ? "Up" : "Down"}
        width={13}
        height={7}
        className={cn("shrink-0", !up && "-scale-y-100")}
      />
      <span
        className={cn(
          "text-xs tracking-[-0.18px] whitespace-nowrap",
          up ? "text-positive" : "text-negative",
        )}
      >
        {quote.change}
      </span>
    </div>
  );
}
