import type { Feature } from "@/types";

/**
 * Eight things that define a Mothership, in homepage order. Copy is grounded
 * in the real builds (mothershipvans.com) — Starlink on every van, serious
 * off-grid power, first-of-their-kind comforts. No fabricated specs.
 */
export const features: Feature[] = [
  {
    id: "starlink",
    index: "01",
    title: "Starlink, standard",
    subtitle: "Work from the middle of nowhere.",
    keySpec: "High-speed internet on every Mothership",
    learnMoreHref: "/technology",
    image: "/images/ph-office.jpg",
  },
  {
    id: "off-grid-power",
    index: "02",
    title: "Serious off-grid power",
    subtitle: "Weeks off the grid. Silently.",
    keySpec: "Up to 15 kWh lithium · 6,500W 48V inverter",
    learnMoreHref: "/technology",
    image: "/images/ph-systems.jpg",
  },
  {
    id: "solar-roof-deck",
    index: "03",
    title: "Walkable solar roof deck",
    subtitle: "A rooftop deck that powers the house.",
    keySpec: "480W military-grade walkable array",
    learnMoreHref: "/technology",
    image: "/images/ph-solar-deck.jpg",
  },
  {
    id: "invisible-kitchen",
    index: "04",
    title: "The invisible kitchen",
    subtitle: "Surface up. Surface down. Magic.",
    keySpec: "Invisible induction cooktop — a Mothership exclusive",
    learnMoreHref: "/technology",
    image: "/images/ph-kitchen.jpg",
  },
  {
    id: "steam-room-bath",
    index: "05",
    title: "A steam room on board",
    subtitle: "End every day in the spa.",
    keySpec: "Full bath · steam room · fine-mist shower",
    learnMoreHref: "/technology",
    image: "/images/ph-bath.jpg",
  },
  {
    id: "climate",
    index: "06",
    title: "Climate that lasts for days",
    subtitle: "Cool nights on battery alone.",
    keySpec: "480W DC air conditioning · 50–70h per charge",
    learnMoreHref: "/technology",
    image: "/images/ph-bed.jpg",
  },
  {
    id: "off-road",
    index: "07",
    title: "Built past the pavement",
    subtitle: "Drive past where the pavement ends.",
    keySpec: "Off-road suspension · winch · up to 150,000 lumens",
    learnMoreHref: "/technology",
    image: "/images/ph-offroad.jpg",
  },
  {
    id: "basecamp",
    index: "08",
    title: "Basecamp for the whole crew",
    subtitle: "Seats eight. Sleeps six.",
    keySpec: "Lounge seating for 8 · berths for 6",
    learnMoreHref: "/technology",
    image: "/images/ph-lounge.jpg",
  },
];
