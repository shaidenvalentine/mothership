import type { Metadata } from "next";

import { RouteStub } from "@/components/placeholder/RouteStub";

export const metadata: Metadata = {
  title: "Process",
  description:
    "From discovery call to keys in hand — how a Mothership build works: design, deposit, build, inspection, and handoff in San Diego or shipped across the US.",
};

const steps = [
  {
    title: "Discovery call",
    body: "Meet Shaiden, talk through your vision, and confirm it's a fit.",
  },
  {
    title: "Design & deposit",
    body: "We spec your build together — layout, systems, finishes — and a $25,000 deposit secures the next build slot.",
  },
  {
    title: "Build",
    body: "Your Mothership comes together in San Diego with our build partners, with regular updates as it progresses.",
  },
  {
    title: "Inspection",
    body: "Comprehensive road trial — we triple-check every system, hunt for rattles, and verify there are no leaks.",
  },
  {
    title: "Handoff",
    body: "Pick up in San Diego, or we'll ship anywhere in the continental US.",
  },
];

export default function ProcessPage() {
  return (
    <RouteStub eyebrow="Process" title="From vision to reality.">
      <ol className="mt-12 divide-y divide-ms-graphite/60 border-y border-ms-graphite/60">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-6 py-6">
            <span className="font-mono text-display-md leading-none text-ms-graphite">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="font-display text-display-md leading-none text-ms-bone">
                {step.title}
              </h2>
              <p className="mt-3 max-w-xl text-body text-ms-fog">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </RouteStub>
  );
}
