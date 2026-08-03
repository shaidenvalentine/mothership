import type { Metadata } from "next";

import { fraunces } from "./fonts";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * Client dashboards live outside the (site) group — no marketing nav/footer,
 * and their own warm Japandi theme (`.client-dashboard` in globals.css).
 * Fraunces loads here only, so the marketing site never pays for it.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${fraunces.variable} client-dashboard min-h-screen`}>
      {children}
    </div>
  );
}
