import Image from "next/image";

import { Reveal } from "@/components/anim/Reveal";
import { WordReveal } from "@/components/anim/WordReveal";

/**
 * Section 4 — The systems. What makes a Mothership the most advanced van on
 * the road: first-of-their-kind comforts backed by serious off-grid
 * engineering.
 */
const benefits = [
  {
    title: "Invisible induction",
    body: "The cooktop disappears into the slate countertop when you're done — a Mothership exclusive the industry hadn't seen before.",
  },
  {
    title: "A real steam room",
    body: "A full bath that doubles as a steam room, with a fine-mist shower head that uses a third of the water of a normal shower.",
  },
  {
    title: "Power for weeks",
    body: "Up to 15 kWh of self-heating lithium with high-output 48V inverting, solar, and alternator charging — silence instead of a generator.",
  },
  {
    title: "Walkable solar",
    body: "A 480-watt military-grade solar roof deck you can stand on — your rooftop patio charges the house.",
  },
  {
    title: "Climate that lasts",
    body: "The most efficient DC air conditioning on the market runs 50–70 hours on a single charge.",
  },
  {
    title: "Water for the long haul",
    body: "Oversized fresh tanks and three-stage filtration keep the taps and the shower running long after everyone else heads home.",
  },
];

export function Technology() {
  return (
    <section className="bg-ms-black px-6 py-32 lg:px-16">
      <div className="mx-auto w-full max-w-[120rem]">
        <Reveal y={12}>
          <span className="ms-caption">The systems</span>
        </Reveal>
        <h2 className="mt-6 max-w-4xl font-display text-display-xl leading-[1.04] text-ms-bone">
          <WordReveal text="The most advanced vans on the road." />
        </h2>
        <Reveal y={16} delay={0.1}>
          <p className="mt-8 max-w-2xl text-body-lg text-ms-fog">
            Every Mothership pairs the comforts of a five-star suite with
            engineering built for weeks off the grid — technologies and
            comforts that are the first of their kind in the industry.
          </p>
        </Reveal>

        <Reveal scaleFrom={1.04} className="mt-16">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-ms-graphite/70 bg-ms-obsidian">
            <Image
              src="/images/ph-systems.jpg"
              alt="Mothership power systems"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ms-graphite/60 bg-ms-graphite/60 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal
              key={b.title}
              y={20}
              delay={(i % 3) * 0.08}
              className="bg-ms-black p-8 lg:p-10"
            >
              <h3 className="font-display text-display-md leading-tight text-ms-bone">
                {b.title}
              </h3>
              <p className="mt-3 text-body text-ms-fog">{b.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
