import type { DashboardContent } from "@/content/dashboards";

import { SectionHeading } from "./SectionHeading";

export function TutorialsPlaceholder({
  content,
}: {
  content: DashboardContent;
}) {
  return (
    <section className="mt-20 border-t border-jn-walnut/10 pt-14">
      <SectionHeading
        id="manual"
        eyebrow="After delivery"
        title={content.tutorials.heading}
      />
      <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-jn-charcoal/70">
        {content.tutorials.paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>
    </section>
  );
}
