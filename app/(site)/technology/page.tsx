import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/anim/Reveal";
import { WordReveal } from "@/components/anim/WordReveal";
import { Media } from "@/components/media/Media";

export const metadata: Metadata = {
  title: "The Build",
  description:
    "How a Mothership is made — bespoke luxury overland campers on the Mercedes-Benz Sprinter, engineered for weeks off the grid and finished like a five-star suite.",
};

const pillars = [
  {
    title: "Designed bespoke",
    body: "No two Motherships are alike. Every build starts with how you'll actually live in it — who sleeps where, who works where, how far off the pavement you'll go — and the layout, systems, and finishes follow.",
  },
  {
    title: "Engineered for off-grid",
    body: "Big self-heating lithium banks, high-output inverting, solar and alternator charging, oversized water tanks with three-stage filtration, and Starlink on every van. Weeks out, fully powered, fully connected.",
  },
  {
    title: "Finished like a suite",
    body: "Baltic birch cabinetry, ceramic slate waterfall countertops, Alcantara trim, real stainless. The comforts are real — full baths that double as steam rooms, induction kitchens that disappear into the counter.",
  },
  {
    title: "Built with proven partners",
    body: "Assembled in San Diego with the craftsmen at SoCal Custom Vans, on the industry's proven platforms — Agile Offroad suspension, RedArc power, Mercedes-Benz underneath it all.",
  },
];

const systems = [
  {
    title: "Power",
    body: "Up to 15 kWh of lithium storage with 6,500W of 48V inverting in the flagship — plus walkable military-grade solar decking and secondary-alternator charging. No generator, no noise.",
  },
  {
    title: "On the Mercedes Sprinter",
    body: "Built on the chassis the rest of the industry trusts — AWD and 4×4, 144\" or 170\" wheelbase, upgraded suspension and recovery gear for the way out.",
  },
  {
    title: "Built in San Diego",
    body: "Designed and assembled in our home town, quality-controlled by the team that designed it, then delivered anywhere in the continental US.",
  },
];

export default function TheBuildPage() {
  return (
    <main className="bg-ms-black">
      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-end overflow-hidden">
        <Media
          src="/images/ph-systems.jpg"
          alt="Mothership systems and craft"
          className="absolute inset-0 rounded-none border-0"
          imageClassName="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ms-black via-ms-black/60 to-ms-black/20" />
        <div className="relative z-10 w-full px-6 pb-20 pt-44 lg:px-16">
          <div className="mx-auto max-w-[120rem]">
            <Reveal y={12}>
              <span className="ms-caption text-ms-ion">The build</span>
            </Reveal>
            <h1 className="mt-6 max-w-4xl font-display text-display-2xl leading-[0.98] text-ms-bone">
              <WordReveal text="Bespoke, down to the bolts." />
            </h1>
            <Reveal y={16} delay={0.1}>
              <p className="mt-8 max-w-2xl text-body-lg text-ms-fog">
                Most camper vans are packages. A Mothership is a one-off —
                designed around your life, engineered for weeks off the grid,
                and finished like a five-star suite.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="px-6 py-24 lg:px-16">
        <div className="mx-auto max-w-[120rem]">
          <Reveal y={12}>
            <span className="ms-caption">The approach</span>
          </Reveal>
          <h2 className="mt-6 max-w-3xl font-display text-display-lg leading-tight text-ms-bone">
            <WordReveal text="Engineering you feel, not just specs you read." />
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ms-graphite/60 bg-ms-graphite/60 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} y={20} delay={(i % 2) * 0.08} className="bg-ms-black p-10 lg:p-12">
                <h3 className="font-display text-display-md leading-tight text-ms-bone">
                  {p.title}
                </h3>
                <p className="mt-4 text-body text-ms-fog">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Image break */}
      <section className="px-6 lg:px-16">
        <div className="mx-auto max-w-[120rem]">
          <Reveal scaleFrom={1.04}>
            <Media
              src="/images/ph-garage.jpg"
              alt="Systems integrated behind the Mothership's rear doors"
              className="aspect-[21/9] w-full"
              sizes="100vw"
            />
          </Reveal>
        </div>
      </section>

      {/* Systems */}
      <section className="px-6 py-24 lg:px-16">
        <div className="mx-auto max-w-[120rem]">
          <Reveal y={12}>
            <span className="ms-caption text-ms-ion">The systems</span>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
            {systems.map((s, i) => (
              <Reveal key={s.title} y={20} delay={i * 0.08}>
                <h3 className="font-display text-display-md leading-tight text-ms-bone">
                  {s.title}
                </h3>
                <p className="mt-3 text-body text-ms-fog">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-40 lg:px-16">
        <div className="mx-auto max-w-[120rem]">
          <Reveal y={20}>
            <div className="flex flex-col items-start gap-6 border-t border-ms-graphite/60 pt-12 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl font-display text-display-md leading-tight text-ms-bone">
                See it across the fleet.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/vans"
                  className="rounded-md border border-ms-graphite px-6 py-3 text-ms-bone transition hover:border-ms-bone"
                >
                  Explore the fleet
                </Link>
                <Link
                  href="/configure"
                  className="rounded-md bg-ms-bone px-6 py-3 font-medium text-ms-black transition hover:bg-ms-paper"
                >
                  Reserve yours
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
