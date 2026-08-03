"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { z } from "zod";

import { getDashboardContent } from "@/content/dashboards";
import {
  CLIENT_SESSION_COOKIE,
  SESSION_COOKIE,
  verifyClientSessionToken,
  verifySessionToken,
} from "@/lib/auth";
import { isDbConfigured } from "@/lib/db";
import { addDashboardComment } from "@/lib/db/queries";
import { sendLeadEmail } from "@/lib/email";

const commentSchema = z.object({
  body: z.string().trim().min(1, "Write something first.").max(4000),
  parentId: z.coerce.number().int().positive().optional(),
});

/** Post a comment (or reply) to a client dashboard's ideas thread. */
export async function postComment(
  slug: string,
  _prev: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string; ok?: boolean }> {
  const content = getDashboardContent(slug);
  if (!content) return { error: "Unknown dashboard." };
  if (!isDbConfigured()) {
    return { error: "Comments aren't connected yet — email Shaiden instead." };
  }

  const parsed = commentSchema.safeParse({
    body: formData.get("body"),
    parentId: formData.get("parentId") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid comment." };
  }

  // Middleware already gates the page, but re-verify here so the action can't
  // be called without a session. Admin cookie posts as the team.
  const jar = await cookies();
  const isTeam = await verifySessionToken(jar.get(SESSION_COOKIE)?.value);
  const isClient = await verifyClientSessionToken(
    jar.get(CLIENT_SESSION_COOKIE)?.value,
    slug,
  );
  if (!isTeam && !isClient) {
    return { error: "Session expired — refresh and try again." };
  }

  await addDashboardComment({
    clientSlug: slug,
    parentId: parsed.data.parentId ?? null,
    authorRole: isTeam ? "team" : "client",
    authorName: isTeam ? "Mothership" : content.clientName,
    body: parsed.data.body,
  });

  // Let Shaiden know when the client writes (no-ops without RESEND_API_KEY).
  if (!isTeam) {
    void sendLeadEmail(`New dashboard comment — ${content.clientName}`, [
      parsed.data.body,
      "",
      `Reply: ${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/admin/dashboards/${slug}`,
    ]);
  }

  revalidatePath(`/dashboard/${slug}`);
  return { ok: true };
}
