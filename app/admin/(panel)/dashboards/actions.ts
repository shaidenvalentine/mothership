"use server";

import { revalidatePath } from "next/cache";

import { getDashboardContent } from "@/content/dashboards";
import {
  addDashboardComment,
  addDashboardUpdate,
  deleteDashboardComment,
  deleteDashboardUpdate,
  logActivity,
} from "@/lib/db/queries";

function revalidateDashboard(slug: string) {
  revalidatePath(`/admin/dashboards/${slug}`);
  revalidatePath(`/dashboard/${slug}`);
}

export async function addClientUpdate(slug: string, formData: FormData) {
  if (!getDashboardContent(slug)) return;
  const photos = String(formData.get("photos") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  await addDashboardUpdate({
    clientSlug: slug,
    title: String(formData.get("title") ?? "Update"),
    body: String(formData.get("body") ?? "") || null,
    nextWeek: String(formData.get("nextWeek") ?? "") || null,
    photos,
    published: formData.get("published") === "on",
  });
  await logActivity("dashboard.update", slug);
  revalidateDashboard(slug);
}

export async function deleteClientUpdate(slug: string, id: number) {
  await deleteDashboardUpdate(id);
  await logActivity("dashboard.update.delete", `${slug} #${id}`);
  revalidateDashboard(slug);
}

export async function replyToClientComment(slug: string, formData: FormData) {
  if (!getDashboardContent(slug)) return;
  const body = String(formData.get("body") ?? "").trim();
  if (!body) return;
  const parentIdRaw = Number(formData.get("parentId"));
  await addDashboardComment({
    clientSlug: slug,
    parentId: Number.isFinite(parentIdRaw) && parentIdRaw > 0 ? parentIdRaw : null,
    authorRole: "team",
    authorName: "Mothership",
    body,
  });
  await logActivity("dashboard.comment.reply", slug);
  revalidateDashboard(slug);
}

export async function deleteClientComment(slug: string, id: number) {
  await deleteDashboardComment(id);
  await logActivity("dashboard.comment.delete", `${slug} #${id}`);
  revalidateDashboard(slug);
}
