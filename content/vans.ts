import type { Van, VanSpec } from "@/types";

/**
 * The fleet — every numbered Mothership build. Copy is grounded in the real
 * vehicles (mothershipvans.com); no fabricated specs. Imagery is placeholder
 * until the original photography is migrated in.
 */
export const vans: Van[] = [
  {
    slug: "mothership-5",
    title: "Mothership 5",
    blurb: "The flagship. Available now — $499,000 as configured.",
    platform: "2023 Sprinter 170 Extended AWD",
    accent: "oklch(0.78 0.16 230)",
    image: "/images/ph-hero.jpg",
    description:
      "Two years in the making, Mothership 5 is the most advanced van we've ever built. A 2023 Mercedes-Benz Sprinter 170 Extended Dually AWD in metallic black that seats eight and sleeps six — with a lounge built around an adjustable table, a dual-sided galley with an invisible induction cooktop, a true steam-room bath, and a full-size gear garage. Baltic birch cabinetry, ceramic slate waterfall countertops, and Alcantara trim throughout, powered by a 15 kWh self-heating lithium bank with 6,500 watts of 48V power.",
    gallery: [
      "/images/ph-hero.jpg",
      "/images/ph-lounge.jpg",
      "/images/ph-kitchen.jpg",
      "/images/ph-bath.jpg",
    ],
    specs: [
      { label: "Chassis", value: "2023 Sprinter 170 Extended Dually AWD" },
      { label: "Sleeps / seats", value: "Sleeps 6 · seats 8" },
      { label: "Power", value: "15 kWh lithium · 6,500W 48V inverter · solar" },
      { label: "Connectivity", value: "Starlink internet" },
      { label: "Finishes", value: "Baltic birch · ceramic slate · Alcantara" },
      { label: "Status", value: "Available — $499,000 as configured" },
    ],
  },
  {
    slug: "mothership-6",
    title: "Mothership 6",
    blurb: "In build now. Reserve the next slot.",
    platform: "2025 Sprinter 144 AWD",
    accent: "oklch(0.72 0.18 50)",
    image: "/images/ph-exterior-2.jpg",
    description:
      "The next chapter, in build now on a 2025 Mercedes-Benz Sprinter AWD. Agile Offroad suspension and stabilization, a winch-equipped front end, and an extended-range fuel tank handle the way out; a 600Ah+ RedArc lithium system with multiple solar panels and a secondary alternator, an incinerating toilet, and a walkable roof deck handle the staying out. A $25,000 deposit reserves your build slot.",
    gallery: ["/images/ph-exterior-2.jpg", "/images/ph-offroad.jpg", "/images/ph-solar-deck.jpg"],
    specs: [
      { label: "Chassis", value: "2025 Sprinter 144 AWD" },
      { label: "Power", value: "600Ah+ RedArc lithium · solar · 2nd alternator" },
      { label: "Off-road", value: "Agile Offroad suspension · winch · all-terrains" },
      { label: "Roof", value: "Walkable deck · rack · side ladder" },
      { label: "Connectivity", value: "Starlink internet" },
      { label: "Status", value: "In build — $25,000 reserves a slot" },
    ],
  },
  {
    slug: "mothership-4",
    title: "Mothership 4",
    blurb: "Sold. A refined evolution of the platform.",
    platform: "Mercedes-Benz Sprinter",
    accent: "oklch(0.5 0.01 250)",
    image: "/images/ph-exterior-1.jpg",
    description:
      "The fourth numbered build carried the lessons of Mothership 3 forward — quieter, lighter, and more resolved in every detail. Sold to its owner and on the road today. Build details available on request.",
    gallery: ["/images/ph-exterior-1.jpg", "/images/ph-bed.jpg"],
    specs: [
      { label: "Chassis", value: "Mercedes-Benz Sprinter" },
      { label: "Connectivity", value: "Starlink internet" },
      { label: "Status", value: "Sold" },
    ],
  },
  {
    slug: "mothership-3",
    title: "Mothership 3",
    blurb: "Sold. The build that put Mothership on the map.",
    platform: "2021 Sprinter 170 4×4",
    accent: "oklch(0.45 0.02 80)",
    image: "/images/ph-offroad.jpg",
    description:
      "A 2021 Mercedes-Benz Sprinter 170 4×4 in Stone Gray, built to go anywhere and host everyone when it gets there. Up to 150,000 lumens of off-road lighting, a 12,000-lb winch, and a full roof rack outside; a galley with a slide-out espresso machine, dual induction, a fold-away sink, and a wine cellar inside. An upper queen berth plus a convertible queen sleeps six with the rooftop tent, backed by 15 kWh of lithium and a 6,000W inverter and an 80-cubic-foot gear garage.",
    gallery: ["/images/ph-offroad.jpg", "/images/ph-kitchen.jpg", "/images/ph-garage.jpg"],
    specs: [
      { label: "Chassis", value: "2021 Sprinter 170 4×4 — Stone Gray" },
      { label: "Sleeps", value: "6 with rooftop tent" },
      { label: "Power", value: "15 kWh lithium · 6,000W 24V inverter" },
      { label: "Lighting", value: "Up to 150,000 lumens off-road" },
      { label: "Recovery", value: "12,000-lb winch · bull bar" },
      { label: "Status", value: "Sold" },
    ],
  },
  {
    slug: "mothership-cybertruck",
    title: "Mothership Cybertruck",
    blurb: "The experience vehicle. Book it for your next trip.",
    platform: "Tesla Cybertruck",
    accent: "oklch(0.78 0.16 230)",
    image: "/images/ph-cybertruck.jpg",
    description:
      "The Mothership design language on Tesla's Cybertruck — an adventure rig built for epic road trips. Available to book through Turo or by contacting us directly.",
    gallery: ["/images/ph-cybertruck.jpg"],
    specs: [
      { label: "Platform", value: "Tesla Cybertruck" },
      { label: "Status", value: "Bookable — Turo or direct" },
    ],
  },
];

/**
 * Shared fallback specs for builds without their own list — grounded in what
 * every Mothership shares.
 */
export const vanSpecs: VanSpec[] = [
  { label: "Platform", value: "Mercedes-Benz Sprinter" },
  { label: "Interior", value: "Bespoke — designed and built in San Diego" },
  { label: "Power", value: "Lithium + solar off-grid systems" },
  { label: "Connectivity", value: "Starlink internet" },
  { label: "Finishes", value: "Real wood, stone & premium textiles" },
  { label: "Delivery", value: "Anywhere in the continental US" },
];

/** Lookup helper for /vans/[slug]. */
export function getVanBySlug(slug: string): Van | undefined {
  return vans.find((van) => van.slug === slug);
}
