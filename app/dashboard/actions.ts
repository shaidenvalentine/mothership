"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getDashboardContent } from "@/content/dashboards";
import {
  CLIENT_SESSION_COOKIE,
  CLIENT_SESSION_MAX_AGE,
  createClientSessionToken,
  verifyClientPasscode,
} from "@/lib/auth";

/** Unlock form action. Returns an error string on failure; redirects on success. */
export async function unlockAction(
  _prev: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const slug = String(formData.get("slug") ?? "");
  const passcode = String(formData.get("passcode") ?? "");

  if (!getDashboardContent(slug)) {
    return { error: "This dashboard doesn't exist." };
  }
  if (!verifyClientPasscode(slug, passcode)) {
    return { error: "That passcode isn't right — double-check with Shaiden." };
  }

  const token = await createClientSessionToken(slug);
  (await cookies()).set(CLIENT_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: CLIENT_SESSION_MAX_AGE,
  });

  redirect(`/dashboard/${slug}`);
}
