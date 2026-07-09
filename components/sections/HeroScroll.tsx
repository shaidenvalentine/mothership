"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

import { site } from "@/content/site";

/**
 * Hero — full-screen brand moment over imagery. The tagline and captions
 * ease in on load; the image slowly scales for a cinematic feel.
 *
 * When real hero footage of the fleet exists, this section is where the
 * scroll-scrubbed film goes (see PROJECT_BRIEF.md); until then it stays a
 * clean static hero so no placeholder video ships.
 */
export function HeroScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        introRef.current,
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", delay: 0.15 },
      );
      gsap.fromTo(
        imageRef.current,
        { scale: 1.08 },
        { scale: 1, duration: 2.4, ease: "expo.out" },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen">
      <div className="relative h-full w-full overflow-hidden bg-ms-black">
        <div ref={imageRef} className="absolute inset-0">
          <Image
            src="/images/ph-hero.jpg"
            alt="Mothership 5 — the flagship luxury overland camper"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Legibility vignette */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ms-black/40 via-transparent to-ms-black/75"
        />

        {/* Brand intro */}
        <div
          ref={introRef}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <p className="ms-caption mb-6 text-ms-bone/80">
            Bespoke luxury overland campers &middot; San Diego
          </p>
          <h1 className="font-display text-display-2xl leading-[0.95] text-ms-bone drop-shadow-[0_2px_28px_rgba(0,0,0,0.65)]">
            {site.tagline}
          </h1>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
          <span className="ms-caption">Scroll</span>
          <span aria-hidden className="h-10 w-px bg-ms-fog/60" />
        </div>
      </div>
    </section>
  );
}
