import type { DashboardContent } from "@/content/dashboards";

export function DashboardHero({ content }: { content: DashboardContent }) {
  return (
    <header className="pt-16 sm:pt-24">
      <p className="text-xs uppercase tracking-[0.22em] text-jn-sage">
        Mothership · Private dashboard
      </p>
      <h1 className="mt-4 text-4xl leading-[1.05] text-jn-walnut sm:text-5xl">
        {content.heroTitle}
      </h1>
      <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-jn-sage/15 px-4 py-1.5 text-sm text-jn-sage">
        <span className="h-1.5 w-1.5 rounded-full bg-jn-sage" />
        {content.statusBadge}
      </span>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-jn-charcoal/80">
        {content.welcome}
      </p>
    </header>
  );
}
