/**
 * Client build dashboards — one private, passcode-gated page per client at
 * /dashboard/[slug]. All static copy lives in these content files so Shaiden
 * can edit fast without touching components; weekly updates and comments are
 * dynamic (DB).
 */

export type TimelinePhaseStatus = "complete" | "current" | "upcoming";

export interface TimelinePhase {
  label: string;
  status: TimelinePhaseStatus;
  /** Short annotation, e.g. "Completed — June 2026". Only assert what's true. */
  note?: string;
  /** One-line description shown under the label. */
  detail?: string;
}

export interface PaymentRow {
  label: string;
  /** Display string, e.g. "$10,000". Omit for TBD rows. */
  amount?: string;
  status: "not_yet_started" | "tbd";
  note?: string;
}

export interface MaterialSwatch {
  name: string;
  hex: string;
  blurb: string;
}

export interface SeedUpdate {
  dateISO: string;
  title: string;
  body: string;
  nextWeek?: string;
  photos: string[];
}

export interface DesignNoteArea {
  area: string;
  items: string[];
}

export interface DashboardContent {
  slug: string;
  clientName: string;
  heroTitle: string;
  statusBadge: string;
  /** One-line welcome note from Shaiden. */
  welcome: string;
  timeline: TimelinePhase[];
  /** Preliminary renders section copy (images are dynamic, admin-posted). */
  renders: {
    intro: string;
    empty: string;
  };
  /** Her working design notes, grouped by area — from her build note. */
  designNotes: {
    intro: string;
    areas: DesignNoteArea[];
  };
  vision: {
    intro: string;
    feel: string[];
    layout: string;
    materials: string[];
    priorities: string[];
    lifestyle: string[];
    destinations: string;
    drivingNote: string;
  };
  inspiration: {
    pinterestUrl: string;
    pinterestLabel: string;
    /** Placeholder image paths under /public — swap for her pins later. */
    images: string[];
    swatches: MaterialSwatch[];
  };
  payments: {
    rows: PaymentRow[];
    footnote: string;
  };
  buildPlan: {
    paragraphs: string[];
  };
  tutorials: {
    heading: string;
    paragraphs: string[];
  };
  /** Fallback weekly update rendered when the DB has no rows yet. */
  seedUpdate: SeedUpdate;
  contactEmail: string;
  /** WhatsApp number in international digits-only form (for wa.me links). */
  whatsappNumber?: string;
}

import { jennifer } from "./jennifer";

const dashboards: Record<string, DashboardContent> = {
  [jennifer.slug]: jennifer,
};

export const dashboardSlugs = Object.keys(dashboards);

export function getDashboardContent(slug: string): DashboardContent | null {
  return dashboards[slug] ?? null;
}
