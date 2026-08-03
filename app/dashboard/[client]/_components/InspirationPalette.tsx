import type { DashboardContent } from "@/content/dashboards";

import { SectionHeading } from "./SectionHeading";

export function InspirationPalette({ content }: { content: DashboardContent }) {
  const { inspiration } = content;
  return (
    <section className="mt-20 border-t border-jn-walnut/10 pt-14">
      <SectionHeading
        id="inspiration"
        eyebrow="Moodboard"
        title="Inspiration & palette"
      />

      <a
        href={inspiration.pinterestUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 flex items-center justify-between gap-4 rounded-3xl bg-jn-linen px-6 py-5 transition hover:bg-jn-linen/70"
      >
        <div>
          <p className="text-lg text-jn-walnut">{inspiration.pinterestLabel}</p>
          <p className="mt-1 text-sm text-jn-charcoal/60">
            Open on Pinterest — pin anything that feels right, it all feeds the
            design.
          </p>
        </div>
        <span aria-hidden className="text-xl text-jn-cork">
          →
        </span>
      </a>

      {inspiration.images.length > 0 ? (
        <div className="mt-6 columns-2 gap-3 sm:columns-3">
          {inspiration.images.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              className="mb-3 w-full break-inside-avoid rounded-2xl"
            />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-jn-charcoal/50">
          Pinned images and photos from home will land here as the board
          evolves.
        </p>
      )}

      <div className="no-scrollbar -mx-6 mt-10 overflow-x-auto px-6">
        <div className="flex w-max gap-4 sm:w-full sm:grid sm:grid-cols-3 lg:grid-cols-6">
          {inspiration.swatches.map((s) => (
            <div key={s.name} className="w-32 shrink-0 sm:w-auto">
              <div
                className="h-20 rounded-2xl border border-jn-walnut/10"
                style={{ backgroundColor: s.hex }}
              />
              <p className="mt-2.5 text-sm font-medium text-jn-charcoal/85">
                {s.name}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-jn-charcoal/55">
                {s.blurb}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
