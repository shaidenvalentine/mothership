# Mothership Vans — Business Context

> Source of truth for *how the business works*. Any tooling, admin-portal features,
> site copy, or commission math must align with what's below.
>
> **History note:** an earlier version of this file (and this site's first content
> pass) described a partnership with Brandon Buckley around 3D-printed van interiors.
> **That deal is off.** Do not reintroduce 3D-printing/patent/all-electric-van claims,
> Brandon, bucksd.com content, or the two-SKU ($299K/$349K) pricing model.

## What Mothership is
**Mothership Vans** — a San Diego-based outfitter of bespoke luxury off-road overland
campers on the Mercedes-Benz Sprinter, founded and owned by **Shaiden Valentine**.
Mission: build the most advanced and luxurious overland campers in the world —
"headquarters for adventure." Builds are crafted with partner shops (SoCal Custom
Vans; recent builds produced with Sandy Vans). Aesthetic: dark, modern, Apple/Rivian
restraint. Avoid van-life clichés.

## The fleet (real builds — the record)
| Build | Chassis | Status |
|-------|---------|--------|
| Mothership 1–2 | Sprinter | Sold |
| Mothership 3 | 2021 Sprinter 170 4×4, Stone Gray | Sold (~$200K build) |
| Mothership 4 | Sprinter | Sold |
| Mothership 5 | 2023 Sprinter 170 Extended Dually AWD | **Available — $499K as configured** (flagship, 2-year build, Shaiden's dream rig) |
| Mothership 6 | 2025 Sprinter 144 AWD | In build |
| Mothership Cybertruck | Tesla Cybertruck | Experience vehicle — bookable via Turo/direct |

Custom projects run **$300K–$450K+**; a **$25,000 deposit** reserves a build slot.

## Signature product truths (safe to claim)
- Starlink internet on every Mothership.
- Serious off-grid power: up to 15 kWh self-heating lithium, 6,500W 48V inverting,
  solar + secondary-alternator charging (M5); 600Ah+ RedArc system (M6).
- Walkable 480W military-grade solar roof deck.
- Invisible induction cooktop (a Mothership exclusive), steam-room bath,
  fine-mist (Nebia-style) shower, three-stage water filtration, oversized tanks.
- Best-in-class DC air conditioning (~480W draw, 50–70h per charge).
- Off-road: Agile Offroad suspension packages, winches, up to 150,000 lumens (M3).
- Finishes: Baltic birch, ceramic slate waterfall counters, Alcantara, stainless.
- Seats 8 / sleeps 6 (M5).

## The team
- **Shaiden Valentine** — Founder, CEO, lead designer. Owns brand, site, socials
  (@mothershipvehicles), customer list. Closes discovery calls. (Bali + San Diego.)
- **Kial** — Head of Sales Ops (Bali). Lead qualification pipeline, books Shaiden's
  calendar, CRM hygiene, pipeline reporting.
- **SoCal Custom Vans / partner shops** — build execution (San Diego).

## Sales flow
Lead (site form / IG DM / referral / creators program) → Kial qualification →
discovery call with Shaiden → spec + deposit ($25K) → build with partner shop →
delivery (San Diego pickup or continental-US shipping). Mothership 5 is also
directly for sale; the Cybertruck rents via Turo.

## Software / tooling design constraints
1. **No e-commerce checkout, no automated deposit collection, no customer logins.**
   Discovery call, close, and contracts are human-driven.
2. **Configurator = configured spec → routes to a consultation.** Not an order form.
3. **Admin portal** (pipeline CRM, build tracker, commission engine) is internal;
   SKUs, add-ons, and commission tiers are editable in Settings — code defaults are
   fallbacks only.
4. **Single source of truth for leads:** site forms → pipeline → CRM.
5. Imagery: current /public/images assets are branded placeholders — replace with
   real fleet photography (owned by Shaiden) as it's migrated from the old
   Squarespace site / IG. Never reuse bucksd.com imagery.

## Open items
- Migrate real photography + any remaining copy from mothershipvans.com (Squarespace).
- Keep the mothershipvans.com domain registration alive; point DNS to Vercel at launch.
- Confirm creators-program vehicle and demo/viewing logistics post-rebrand.
- Decide hello@mothershipvans.com (or similar) vs. personal email for site contact.
- "Mothership" trademark not yet filed.
