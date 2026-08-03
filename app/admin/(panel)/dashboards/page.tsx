import Link from "next/link";

import { dashboardSlugs, getDashboardContent } from "@/content/dashboards";

export default function DashboardsIndexPage() {
  return (
    <div>
      <h1 className="font-display text-display-md">Client dashboards</h1>
      <p className="mt-2 max-w-xl text-sm text-ms-fog">
        Private, passcode-gated build pages for clients in (or headed toward)
        the pipeline. Post weekly updates and reply to their comments here.
      </p>

      <div className="mt-8 space-y-3">
        {dashboardSlugs.map((slug) => {
          const c = getDashboardContent(slug)!;
          return (
            <Link
              key={slug}
              href={`/admin/dashboards/${slug}`}
              className="flex items-center justify-between rounded-xl border border-ms-graphite/60 bg-ms-obsidian px-6 py-5 transition hover:border-ms-ion/50"
            >
              <div>
                <p className="text-ms-bone">{c.heroTitle}</p>
                <p className="mt-1 text-xs text-ms-ash">
                  /dashboard/{slug} · {c.statusBadge}
                </p>
              </div>
              <span className="text-ms-ash">→</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
