import type { DashboardContent } from "@/content/dashboards";

import { SectionHeading } from "./SectionHeading";

export function DesignNotes({ content }: { content: DashboardContent }) {
  const { designNotes } = content;
  return (
    <section className="mt-20 border-t border-jn-walnut/10 pt-14">
      <SectionHeading
        id="notes"
        eyebrow="The working list"
        title="Design notes"
      />
      <p className="mt-4 max-w-xl leading-relaxed text-jn-charcoal/70">
        {designNotes.intro}
      </p>

      <div className="mt-8">
        {designNotes.areas.map((a, i) => (
          <details
            key={a.area}
            open={i === 0}
            className="group border-t border-jn-walnut/10 py-1 last:border-b"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
              <h3 className="text-lg text-jn-walnut">{a.area}</h3>
              <span
                aria-hidden
                className="text-jn-cork transition group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <ul className="space-y-2.5 pb-6">
              {a.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 leading-relaxed text-jn-charcoal/80"
                >
                  <span
                    aria-hidden
                    className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-jn-cork"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
