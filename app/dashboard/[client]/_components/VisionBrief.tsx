import type { DashboardContent } from "@/content/dashboards";

import { SectionHeading } from "./SectionHeading";

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-jn-walnut/10 pt-6">
      <h3 className="text-lg text-jn-walnut">{label}</h3>
      <div className="mt-3 space-y-2 leading-relaxed text-jn-charcoal/80">
        {children}
      </div>
    </div>
  );
}

export function VisionBrief({ content }: { content: DashboardContent }) {
  const { vision } = content;
  return (
    <section className="mt-20 border-t border-jn-walnut/10 pt-14">
      <SectionHeading id="vision" eyebrow="The brief" title="Your vision" />
      <p className="mt-4 max-w-xl leading-relaxed text-jn-charcoal/70">
        {vision.intro}
      </p>

      <div className="mt-10 space-y-10">
        <Block label="The feel">
          {vision.feel.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </Block>

        <Block label="Layout">
          <p>{vision.layout}</p>
        </Block>

        <Block label="Materials in play">
          <ul className="space-y-2">
            {vision.materials.map((m) => (
              <li key={m} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-jn-cork"
                />
                {m}
              </li>
            ))}
          </ul>
        </Block>

        <Block label="Top priorities">
          <ul className="space-y-2">
            {vision.priorities.map((p) => (
              <li key={p} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-jn-sage"
                />
                {p}
              </li>
            ))}
          </ul>
        </Block>

        <Block label="The life it fits">
          <div className="flex flex-wrap gap-2">
            {vision.lifestyle.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-jn-linen px-3.5 py-1.5 text-sm text-jn-charcoal/75"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="pt-3">{vision.destinations}</p>
          <p className="text-jn-charcoal/60">{vision.drivingNote}</p>
        </Block>
      </div>
    </section>
  );
}
