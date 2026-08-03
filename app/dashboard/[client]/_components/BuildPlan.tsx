import type { DashboardContent } from "@/content/dashboards";

import { SectionHeading } from "./SectionHeading";

export function BuildPlan({ content }: { content: DashboardContent }) {
  return (
    <section className="mt-20 border-t border-jn-walnut/10 pt-14">
      <SectionHeading id="plan" eyebrow="How it comes together" title="The plan" />
      <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-jn-charcoal/80">
        {content.buildPlan.paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>
    </section>
  );
}
