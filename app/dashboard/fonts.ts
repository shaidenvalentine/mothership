import { Fraunces } from "next/font/google";

/**
 * Warm modern serif for the client dashboard only — loaded by
 * app/dashboard/layout.tsx so the marketing site never pays for it.
 */
export const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
  axes: ["SOFT", "WONK", "opsz"],
});
