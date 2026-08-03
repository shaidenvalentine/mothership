import type { DashboardContent } from "@/content/dashboards";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./SectionHeading";

export function TimelineStepper({ content }: { content: DashboardContent }) {
  return (
    <section className="mt-16">
      <SectionHeading id="timeline" eyebrow="The journey" title="Build timeline" />
      <ol className="mt-8 space-y-0">
        {content.timeline.map((phase, i) => {
          const done = phase.status === "complete";
          const current = phase.status === "current";
          const last = i === content.timeline.length - 1;
          return (
            <li key={phase.label} className="relative flex gap-4 pb-8">
              {/* connector */}
              {!last ? (
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-[7px] top-5 h-full w-px",
                    done ? "bg-jn-sage/50" : "bg-jn-walnut/15",
                  )}
                />
              ) : null}
              <span
                className={cn(
                  "relative mt-1 h-[15px] w-[15px] shrink-0 rounded-full",
                  done && "bg-jn-sage",
                  current && "bg-jn-walnut ring-4 ring-jn-cork/30",
                  !done && !current && "border border-jn-cork/60 bg-jn-cream",
                )}
              />
              <div>
                <p
                  className={cn(
                    "font-medium",
                    current
                      ? "text-jn-walnut"
                      : done
                        ? "text-jn-charcoal/80"
                        : "text-jn-charcoal/50",
                  )}
                >
                  {phase.label}
                  {current ? (
                    <span className="ml-2 rounded-full bg-jn-walnut/10 px-2.5 py-0.5 text-xs text-jn-walnut">
                      Now
                    </span>
                  ) : null}
                </p>
                {phase.note ? (
                  <p className="mt-0.5 text-sm text-jn-sage">{phase.note}</p>
                ) : null}
                {phase.detail ? (
                  <p
                    className={cn(
                      "mt-1 max-w-md text-sm leading-relaxed",
                      current ? "text-jn-charcoal/70" : "text-jn-charcoal/45",
                    )}
                  >
                    {phase.detail}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
