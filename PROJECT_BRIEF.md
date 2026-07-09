MOTHERSHIP
Website Project Brief — Build Specification for Claude Code
Project: mothershipvans.com — the most advanced website in the luxury van industry
Owner: Shaiden Valentine
Date: July 2026 (rev. 2 — original May 2026 brief rewritten after the 3D-printing
partnership was dropped; brand claims below reflect the real Mothership Vans business)
Status: Live build in progress on the `claude/mothership-vans-migration` branch

TL;DR
Build the most advanced website in the luxury adventure van industry. Tesla-grade
configurator. Cinematic scroll-driven hero. Dark, minimal, futuristic — Apple meets
Tesla meets Polestar, but for off-grid vehicles.

The one-sentence positioning: Bespoke luxury off-road overland campers — the most
advanced adventure vehicles on the road, designed in San Diego.
The one-line user journey: Scroll → marvel → configure → book a call.

## Brand truths (what we can claim — see CLAUDE.md for the full record)
- Fleet of numbered bespoke builds; #1–4 sold, Mothership 5 available at $499K
  as configured, Mothership 6 in build, plus a bookable Mothership Cybertruck.
- Starlink on every van; up to 15 kWh lithium + 6,500W 48V power; walkable 480W
  solar roof deck; invisible induction cooktop; steam-room bath; 50–70h DC air
  conditioning; Agile Offroad suspension; Baltic birch / ceramic slate / Alcantara.
- Custom projects from ~$300K; $25,000 deposit reserves a build slot.
- DO NOT claim: 3D-printed interiors, patents, all-electric drivetrains, two-SKU
  pricing, or anything sourced from bucksd.com.

## Tech stack — fixed decisions
Next.js 15 (App Router) · TypeScript strict · Tailwind CSS v4 + shadcn/ui ·
GSAP + ScrollTrigger + Lenis · R3F/Drei (later, for a real 3D configurator) ·
React Hook Form + Zod · Cal.com embed · Resend + React Email ·
PostHog + Vercel Analytics · Vercel hosting · content as TS objects in /content.

## Design system
Dark (#0A0A0A base), OKLCH tokens (see globals.css), display serif + Inter Tight,
modular clamp() type scale, expo-out easing, 60fps performance budget,
LCP < 1.8s, CLS < 0.05. Editorial, confident, few words, big type.

## Site map
/            Homepage — hero, claims, feature reveals, systems, numbers,
             reserve teaser, fleet gallery, founder, future, final CTA
/configure   Configurator-lite (spec builder → reservation request; no checkout)
/technology  The build — bespoke approach, systems, materials, partners
/vans        The fleet (Mothership 3–6, Cybertruck) + /vans/[slug] detail pages
/process     Discovery → design & deposit → build → inspection → handoff
/events      Where to see a Mothership + in-person viewing bookings
/creators    Content-trade program with live availability calendar
/tax-benefits Section 179
/about       Founder story — Shaiden Valentine, SoCal Custom Vans partnership
/contact     Form + booking
/admin       Internal: pipeline CRM, build tracker, commission engine, settings

## Asset needs (the current blocker)
All /public/images assets are generated placeholders. Needed from Shaiden:
- Real photography of Mothership 3–6 and the Cybertruck (Squarespace export,
  IG originals, or a drive folder)
- Portrait for the founder section; logo files / brand marks
- Hero footage (or stills to build a scroll sequence) for the homepage hero
- Testimonials from owners of #1–4, if available

## Roadmap
1. ✅ Rebrand content + copy to the real business (this revision)
2. Real photography migration → swap placeholders
3. Scroll-scrubbed cinematic hero (image sequence; later real 3D)
4. Configurator upgrade toward Tesla-grade (per-option renders, live spec price)
5. AI lead qualification (score → route to Cal.com booking vs. nurture)
6. Performance/accessibility audit, then DNS cutover of mothershipvans.com to Vercel
