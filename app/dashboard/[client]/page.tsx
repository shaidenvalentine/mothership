import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getDashboardContent } from "@/content/dashboards";
import { isDbConfigured } from "@/lib/db";
import {
  listDashboardComments,
  listDashboardRenders,
  listDashboardUpdates,
} from "@/lib/db/queries";

import { BuildPlan } from "./_components/BuildPlan";
import { CommentsSection } from "./_components/CommentsSection";
import { DashboardFooter } from "./_components/DashboardFooter";
import { DashboardHero } from "./_components/DashboardHero";
import { DesignNotes } from "./_components/DesignNotes";
import { InspirationPalette } from "./_components/InspirationPalette";
import { PaymentSchedule } from "./_components/PaymentSchedule";
import { RendersGallery } from "./_components/RendersGallery";
import { SectionNav } from "./_components/SectionNav";
import { TimelineStepper } from "./_components/TimelineStepper";
import { TutorialsPlaceholder } from "./_components/TutorialsPlaceholder";
import { UpdatesFeed } from "./_components/UpdatesFeed";
import { VisionBrief } from "./_components/VisionBrief";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ client: string }>;
}): Promise<Metadata> {
  const { client } = await params;
  const content = getDashboardContent(client);
  return {
    title: content
      ? `${content.heroTitle} — Mothership`
      : "Private Dashboard — Mothership",
    robots: { index: false, follow: false },
  };
}

export default async function ClientDashboardPage({
  params,
}: {
  params: Promise<{ client: string }>;
}) {
  const { client } = await params;
  const content = getDashboardContent(client);
  if (!content) notFound();

  const [updates, comments, renders] = await Promise.all([
    listDashboardUpdates(content.slug, { publishedOnly: true }),
    listDashboardComments(content.slug),
    listDashboardRenders(content.slug, { publishedOnly: true }),
  ]);

  return (
    <main id="top" className="texture-plaster">
      <div className="mx-auto max-w-3xl px-6 pb-24">
        <DashboardHero content={content} />
        <SectionNav />
        <TimelineStepper content={content} />
        <UpdatesFeed content={content} updates={updates} />
        <RendersGallery content={content} renders={renders} />
        <VisionBrief content={content} />
        <DesignNotes content={content} />
        <InspirationPalette content={content} />
        <CommentsSection
          slug={content.slug}
          clientName={content.clientName}
          contactEmail={content.contactEmail}
          comments={comments}
          dbReady={isDbConfigured()}
        />
        <PaymentSchedule content={content} />
        <BuildPlan content={content} />
        <TutorialsPlaceholder content={content} />
        <DashboardFooter content={content} />
      </div>
    </main>
  );
}
