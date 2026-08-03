import type { DashboardContent } from "@/content/dashboards";
import type { DashboardRender } from "@/lib/db/schema";
import { formatDate } from "@/lib/format";

import { SectionHeading } from "./SectionHeading";

export function RendersGallery({
  content,
  renders,
}: {
  content: DashboardContent;
  renders: DashboardRender[];
}) {
  return (
    <section className="mt-20 border-t border-jn-walnut/10 pt-14">
      <SectionHeading
        id="renders"
        eyebrow="Seeing it take shape"
        title="Preliminary renders"
      />
      <p className="mt-4 max-w-xl leading-relaxed text-jn-charcoal/70">
        {content.renders.intro}
      </p>

      {renders.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-jn-linen px-5 py-4 text-sm leading-relaxed text-jn-charcoal/60">
          {content.renders.empty}
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {renders.map((r) => (
            <figure key={r.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={r.url}
                alt={r.caption ?? "Preliminary render"}
                className="w-full rounded-2xl object-cover"
              />
              <figcaption className="mt-2 flex items-baseline justify-between gap-3 text-sm">
                <span className="text-jn-charcoal/70">{r.caption}</span>
                <span className="shrink-0 text-xs text-jn-charcoal/40">
                  {formatDate(r.createdAt)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
