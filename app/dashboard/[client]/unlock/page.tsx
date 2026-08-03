import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getDashboardContent } from "@/content/dashboards";

import { UnlockForm } from "./UnlockForm";

export const metadata: Metadata = {
  title: "Private Dashboard — Mothership",
  robots: { index: false, follow: false },
};

export default async function UnlockPage({
  params,
}: {
  params: Promise<{ client: string }>;
}) {
  const { client } = await params;
  const content = getDashboardContent(client);
  if (!content) notFound();

  return (
    <main className="texture-plaster flex min-h-screen items-center justify-center px-6">
      <UnlockForm slug={content.slug} clientName={content.clientName} />
    </main>
  );
}
