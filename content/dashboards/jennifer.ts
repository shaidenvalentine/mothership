import type { DashboardContent } from "./index";

export const jennifer: DashboardContent = {
  slug: "jennifer",
  clientName: "Jen",
  heroTitle: "Jen's Mothership 170",
  statusBadge: "Pre-Build — Preliminary Design",
  welcome:
    "Welcome to your build headquarters, Jen — everything about your van lives here, and it's already in motion. — Shaiden",

  timeline: [
    {
      label: "Initial Call",
      status: "complete",
      note: "Completed — June 2026",
      detail: "Where it all started.",
    },
    {
      label: "Preliminary Design",
      status: "current",
      detail: "Gathering inspiration, setting the direction.",
    },
    {
      label: "Design Phase",
      status: "upcoming",
      detail:
        "Kicks off with the design deposit — full renders, systems layout, and materials. Typically 1–2 months depending on revisions.",
    },
    {
      label: "Build",
      status: "upcoming",
      detail: "Crafted at our San Diego shop.",
    },
    {
      label: "Delivery & Handoff",
      status: "upcoming",
      detail: "Keys, walkthrough, and a proper send-off.",
    },
    {
      label: "Life With Your Van",
      status: "upcoming",
      detail: "Tutorials, support, and everything after.",
    },
  ],

  vision: {
    intro:
      "This is the brief we're designing to — pulled straight from your own words. It evolves with you; drop new thoughts in the comments any time.",
    feel: [
      "A warm, modern residential space that doesn't read like a van.",
      "Japandi — warm minimal, earthy, with a touch of boho. Mid-century-modern leaning, but warm, never cold.",
      "Clean lines and sleek, hardware-free surfaces that are easy to keep clean.",
      "Unique, warm, and unmistakably yours.",
    ],
    layout:
      "Mothership 170, starting from the Concrete Oasis layout and adapted around your features and palette.",
    materials: [
      "Walnut in the lead role — cabinets, counters, and ceiling detail all in play.",
      "Travertine, cork, and linen throughout — cork floors under serious consideration.",
      "Paperstone (or similar) cabinetry under consideration — possibly mixed uppers and lowers, no hardware.",
      "Micro-cement look in select areas — not everywhere. Warm-white micro-cement bath with teak slats: bright, European-spa feel.",
      "Textured matte walls with a drywall/concrete feel, plus wood paneling.",
      "Hidden induction cooktop — a sleek space-saver. Final call during the Design Phase.",
      "Warm, dimmable ambient lighting throughout — big attention to mood.",
    ],
    priorities: [
      "Ample power and water — the anchor for everything else.",
      "Reliable connectivity for working from the road.",
      "A quality sound system with seamless phone control — Spotify all day.",
      "Whole-van smart control from one screen — systems at your fingertips.",
      "Safety is a priority: camera and visibility systems, and suspension chosen for safety and comfort.",
    ],
    lifestyle: [
      "Cooking & cocktails",
      "Hosting friends",
      "Plants",
      "Serious storage & organization",
      "Dog-friendly by design",
      "Photography",
      "Guitar",
      "Yoga",
      "Paddle board",
      "Light hikes",
      "Stargazing",
    ],
    destinations:
      "Tahoe, beach camping, Joshua Tree, national parks, PCT-style drives, cross-country runs, Mexico and Canada.",
    drivingNote:
      "Comfort-focused — built for beautiful roads and good campsites, not extreme off-road.",
  },

  inspiration: {
    pinterestUrl: "https://pin.it/19oI5cUKt",
    pinterestLabel: "Jen's Inspiration Board — evolving",
    images: [
      "/images/dashboards/jennifer/japandi-palette.jpg",
      "/images/dashboards/jennifer/walnut-kitchen.jpg",
      "/images/dashboards/jennifer/microcement-shower.jpg",
      "/images/dashboards/jennifer/wood-palette-tray.jpg",
      "/images/dashboards/jennifer/japandi-kitchen.jpg",
      "/images/dashboards/jennifer/earth-clay-palette.jpg",
      "/images/dashboards/jennifer/cork-floor-kitchen.jpg",
      "/images/dashboards/jennifer/brass-shower.jpg",
      "/images/dashboards/jennifer/neutral-colours.jpg",
      "/images/dashboards/jennifer/walnut-kitchen-mood.jpg",
      "/images/dashboards/jennifer/plaster-linen.jpg",
      "/images/dashboards/jennifer/wood-travertine.jpg",
    ],
    swatches: [
      {
        name: "Walnut",
        hex: "#5C4433",
        blurb: "The lead role — cabinetry and counters.",
      },
      {
        name: "Travertine",
        hex: "#E9E2D6",
        blurb: "Warm stone light, soft and matte.",
      },
      {
        name: "Cork",
        hex: "#C0A184",
        blurb: "Earthy warmth underfoot and in the details.",
      },
      {
        name: "Linen",
        hex: "#F6F2EA",
        blurb: "Soft texture, easy light.",
      },
      {
        name: "Micro-cement",
        hex: "#B7AFA3",
        blurb: "Matte mineral texture, used sparingly.",
      },
      {
        name: "Sage",
        hex: "#8B8A6E",
        blurb: "A quiet green thread — plants included.",
      },
    ],
  },

  payments: {
    rows: [
      {
        label: "Design deposit",
        amount: "$10,000",
        status: "not_yet_started",
        note: "Applies in full toward your build price.",
      },
      {
        label: "Build phase 1",
        status: "tbd",
        note: "Finalized together after the design phase.",
      },
      {
        label: "Build phase 2",
        status: "tbd",
        note: "Finalized together after the design phase.",
      },
      {
        label: "Final payment & delivery",
        status: "tbd",
        note: "Finalized together after the design phase.",
      },
    ],
    footnote:
      "Build payment phases will be finalized together after the design phase — no surprises, everything in writing.",
  },

  buildPlan: {
    paragraphs: [
      "Right now we're in preliminary design — gathering inspiration, setting the direction, and shaping the brief above. When you're ready, the design deposit kicks off the Design Phase: full renders, systems layout, and material selections, typically one to two months depending on how many revisions we go through together.",
      "From there, your van is built at our San Diego shop. Mike leads the shop floor day to day, and Shaiden leads design and systems — he's in with the build team daily over FaceTime. This dashboard is the shared window into all of it: weekly updates, photos, and a direct line to the whole team.",
      "When the build wraps, we hand off in San Diego — or arrange delivery — and the dashboard stays with you for life with your van.",
    ],
  },

  tutorials: {
    heading: "Your Van's Manual",
    paragraphs: [
      "After delivery, this section becomes your owner's guide — a full tutorial video library and written instructions for every system on board, so the answer is always one tap away.",
      "The handoff comes with the complete tutorial video set, your instruction manual, and a first-weekend trip with Shaiden or a team member to get you fully acclimated before you head out on your own.",
    ],
  },

  seedUpdate: {
    dateISO: "2026-08-03",
    title: "Your notes and inspiration are in",
    body: "Welcome in, Jen. Your build note and your Van Build board landed this week — the brief below is pulled straight from them, and a first round of your pins is up in the inspiration section. This is where your weekly updates will live: what happened, photos from the design desk and the shop, and what's coming next.",
    nextWeek:
      "Digesting your spec note and starting to pull materials and samples, so we can make the most of our time together at the shop in mid-August.",
    photos: [],
  },

  contactEmail: "shaidenvalentine@gmail.com",
};
