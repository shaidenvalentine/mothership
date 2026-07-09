/** A Mothership build shown in the fleet gallery and on /vans/[slug]. */
export interface Van {
  /** URL slug, e.g. "mothership-5". */
  slug: string;
  /** Build name, e.g. "Mothership 5". */
  title: string;
  /** Short editorial blurb (includes availability status). */
  blurb: string;
  /** Platform / chassis. */
  platform: string;
  /** Accent color (fallback tint behind the image). */
  accent: string;
  /** Card / hero image (path under /public). */
  image: string;
  /** Longer editorial description for the detail page. */
  description?: string;
  /** Additional images for the detail-page gallery (paths under /public). */
  gallery?: string[];
  /** Per-build spec lines; falls back to the shared `vanSpecs` when absent. */
  specs?: VanSpec[];
}

/** A labelled spec line shown on van detail pages. */
export interface VanSpec {
  label: string;
  value: string;
}
