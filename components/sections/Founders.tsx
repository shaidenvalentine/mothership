import Link from "next/link";

import { Reveal } from "@/components/anim/Reveal";
import { Media } from "@/components/media/Media";

/**
 * Section 8 — The founder. Shaiden Valentine's story in brief, with the
 * SoCal Custom Vans build partnership. Full story lives on /about.
 */
const roles = [
  { name: "Shaiden Valentine", role: "Founder & Lead Designer" },
  { name: "SoCal Custom Vans", role: "Build Partner — San Diego" },
];

export function Founders() {
  return (
    <section className="bg-ms-black px-6 py-32 lg:px-16">
      <div className="mx-auto grid max-w-[120rem] grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <Reveal scaleFrom={1.05}>
          <Media
            src="/images/ph-portrait.jpg"
            alt="Mothership — designed and built in San Diego"
            className="aspect-[4/5] w-full"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </Reveal>

        <Reveal y={24}>
          <span className="ms-caption">The founder</span>
          <h2 className="mt-6 max-w-xl font-display text-display-lg leading-[1.05] text-ms-bone">
            Built from scratch. Obsessed with every detail.
          </h2>
          <p className="mt-6 max-w-md text-body-lg text-ms-fog">
            Shaiden Valentine grew up in San Diego with two loves — technology
            and the outdoors — and built Mothership from nothing into a
            seven-figure business whose vans have sold for over $400,000.
            Alongside the craftsmen at SoCal Custom Vans, every build pushes
            what a van can be.
          </p>

          <dl className="mt-10 space-y-5 border-t border-ms-graphite/60 pt-8">
            {roles.map((r) => (
              <div key={r.name}>
                <dt className="font-display text-display-md leading-none text-ms-bone">
                  {r.name}
                </dt>
                <dd className="ms-caption mt-2">{r.role}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 text-body-sm text-ms-ion transition-opacity hover:opacity-70"
          >
            Read the full story
            <span aria-hidden>&rarr;</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
