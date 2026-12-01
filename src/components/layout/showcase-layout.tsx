import type { ReactNode } from "react";
import { ShowcasePanel } from "./showcase-panel";

/**
 * Two-column shell shared by the auth and onboarding screens: marketing panel + form.
 *
 * From `lg` up both columns are exactly the window's height: the panel stays
 * put and only the right column scrolls when its content is long. Below `lg`
 * the panel is hidden and the page scrolls as usual.
 */
export function ShowcaseLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-360 items-stretch gap-10 p-6 lg:h-dvh lg:p-10 xl:gap-12.5 xl:p-15">
      <ShowcasePanel className="hidden max-w-177.25 min-w-0 flex-[0_0_53.7%] lg:flex" />
      <main className="flex min-h-0 min-w-0 flex-1 flex-col lg:scrollbar-gutter-stable lg:overflow-y-auto">
        {/*
          my-auto centres short content; when the content is taller than the
          column the margins fall to zero, so the top stays reachable.
          The padding keeps focus outlines clear of the scroll edges.
        */}
        <div className="mx-auto my-auto w-full max-w-140.25 lg:p-1">
          {children}
        </div>
      </main>
    </div>
  );
}
