import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/anim/Reveal";
import { WordReveal } from "@/components/anim/WordReveal";
import { Media } from "@/components/media/Media";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind Mothership — Shaiden Valentine's mission to build the most advanced and luxurious off-road overland campers in the world, from San Diego.",
};

const story = [
  "Mothership was born from a passion for technology, adventure, and the freedom of the open road. Shaiden Valentine grew up in San Diego, and when those loves collided he dove head-first into the world of van conversions — crafting spaces that evoke freedom and connection.",
  "Starting from scratch, he built Mothership into a seven-figure business designing and building bespoke luxury camper vans — mobile living spaces that have sold for over $400,000.",
  "Every numbered build raised the bar. Mothership 3 put the brand on the map with an overland rig that could go anywhere and host everyone when it got there. Mothership 5 — two years in the making — became the flagship: a rolling smart home, a self-sufficient luxury basecamp, and Shaiden's own dream rig.",
  "Along the way the team's vision expanded, incorporating the expertise of the craftsmen at SoCal Custom Vans to push the boundaries of what a van can be.",
  "The mission has never changed: build the most advanced and luxurious off-road overland campers in the world — vehicles that are headquarters for adventure, combining the thrill of exploration with the comforts of home.",
  "Mothership 6 is in build now. Yours could be next.",
];

const roles = [
  { name: "Shaiden Valentine", role: "Founder & Lead Designer" },
  { name: "SoCal Custom Vans", role: "Build Partner — San Diego" },
];

export default function AboutPage() {
  return (
    <main className="bg-ms-black">
      {/* Intro */}
      <section className="px-6 pt-40 pb-20 lg:px-16">
        <div className="mx-auto max-w-[120rem]">
          <Reveal y={12}>
            <span className="ms-caption">About</span>
          </Reveal>
          <h1 className="mt-6 max-w-4xl font-display text-display-2xl leading-[0.98] text-ms-bone">
            <WordReveal text="Headquarters for adventure." />
          </h1>
          <Reveal y={16} delay={0.1}>
            <p className="mt-8 max-w-2xl text-body-lg text-ms-fog">
              The mission: build the most advanced and luxurious off-road
              overland campers in the world.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Hero image */}
      <section className="px-6 lg:px-16">
        <Reveal scaleFrom={1.04} className="mx-auto max-w-[120rem]">
          <Media
            src="/images/ph-exterior-1.jpg"
            alt="A Mothership van at sunset"
            className="aspect-[16/9] w-full"
            sizes="100vw"
          />
        </Reveal>
      </section>

      {/* Story */}
      <section className="px-6 py-24 lg:px-16">
        <div className="mx-auto max-w-3xl space-y-8">
          {story.map((para) => (
            <Reveal key={para} y={20}>
              <p className="text-body-lg leading-relaxed text-ms-fog">{para}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Roles */}
      <section className="px-6 pb-24 lg:px-16">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ms-graphite/60 bg-ms-graphite/60 sm:grid-cols-2">
          {roles.map((r) => (
            <Reveal key={r.name} y={20} className="bg-ms-black p-10">
              <h2 className="font-display text-display-md leading-none text-ms-bone">
                {r.name}
              </h2>
              <p className="ms-caption mt-3">{r.role}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-40 text-center lg:px-16">
        <Reveal>
          <Link
            href="/configure"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full bg-ms-bone px-7 text-ms-black hover:bg-ms-paper",
            )}
          >
            Reserve Your Build
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
