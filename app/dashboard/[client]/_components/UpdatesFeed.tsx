import type { DashboardContent, SeedUpdate } from "@/content/dashboards";
import type { DashboardUpdate } from "@/lib/db/schema";
import { formatDate } from "@/lib/format";

import { SectionHeading } from "./SectionHeading";

type FeedEntry = Pick<SeedUpdate, "title" | "body" | "nextWeek" | "photos"> & {
  key: string | number;
  date: Date | string;
};

export function UpdatesFeed({
  content,
  updates,
}: {
  content: DashboardContent;
  updates: DashboardUpdate[];
}) {
  // Fall back to the single seeded entry until the first real update lands.
  const entries: FeedEntry[] =
    updates.length > 0
      ? updates.map((u) => ({
          key: u.id,
          date: u.createdAt,
          title: u.title,
          body: u.body ?? "",
          nextWeek: u.nextWeek ?? undefined,
          photos: u.photos,
        }))
      : [
          {
            key: "seed",
            date: content.seedUpdate.dateISO,
            ...content.seedUpdate,
          },
        ];

  return (
    <section className="mt-20 border-t border-jn-walnut/10 pt-14">
      <SectionHeading id="updates" eyebrow="This week" title="Weekly updates" />
      <div className="mt-8 space-y-12">
        {entries.map((u) => (
          <article key={u.key}>
            <p className="text-sm text-jn-sage">{formatDate(u.date)}</p>
            <h3 className="mt-1.5 text-xl text-jn-walnut">{u.title}</h3>
            {u.body ? (
              <p className="mt-3 max-w-xl whitespace-pre-wrap leading-relaxed text-jn-charcoal/80">
                {u.body}
              </p>
            ) : null}
            {u.photos.length > 0 ? (
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {u.photos.map((p) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={p}
                    src={p}
                    alt=""
                    className="aspect-square w-full rounded-2xl object-cover"
                  />
                ))}
              </div>
            ) : null}
            {u.nextWeek ? (
              <p className="mt-4 max-w-xl text-sm italic leading-relaxed text-jn-charcoal/60">
                Next week — {u.nextWeek}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
