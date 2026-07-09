import Link from "next/link";

import { Reveal } from "@/components/anim/Reveal";
import { Media } from "@/components/media/Media";
import { vans } from "@/content/vans";

/**
 * Section 7 — The fleet. Editorial gallery of every numbered Mothership.
 * Phase 3 turns this into the horizontal-scroll gallery with large imagery.
 */
export function PastBuilds() {
  return (
    <section className="bg-ms-black px-6 py-32 lg:px-16">
      <div className="mx-auto max-w-[120rem]">
        <div className="flex items-end justify-between">
          <Reveal>
            <span className="ms-caption">The fleet</span>
            <h2 className="mt-6 font-display text-display-lg leading-none text-ms-bone">
              Every Mothership so far.
            </h2>
          </Reveal>
          <Link
            href="/vans"
            className="hidden text-body-sm text-ms-ion transition-opacity hover:opacity-70 sm:inline"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {vans.map((van, i) => (
            <Reveal key={van.slug} y={32} delay={i * 0.08}>
              <Link href={`/vans/${van.slug}`} className="group">
              <Media
                src={van.image}
                alt={`${van.title} — ${van.platform}`}
                className="aspect-[3/4] w-full transition-transform duration-500 ease-expo-out group-hover:-translate-y-1"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="mt-5">
                <h3 className="font-display text-display-md leading-none text-ms-bone">
                  {van.title}
                </h3>
                <p className="ms-caption mt-3">{van.platform}</p>
              </div>
              <p className="mt-3 text-body-sm text-ms-ash">{van.blurb}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
