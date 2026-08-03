import Link from "next/link";
import { notFound } from "next/navigation";

import { getDashboardContent } from "@/content/dashboards";
import {
  listDashboardComments,
  listDashboardRenders,
  listDashboardUpdates,
} from "@/lib/db/queries";
import { formatDate, formatDateTime } from "@/lib/format";

import {
  deleteClientComment,
  deleteClientRender,
  deleteClientUpdate,
  replyToClientComment,
} from "../actions";
import { DashboardUpdateForm } from "./DashboardUpdateForm";
import { RenderUploadForm } from "./RenderUploadForm";

export const dynamic = "force-dynamic";

export default async function AdminClientDashboardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = getDashboardContent(slug);
  if (!content) notFound();

  const [updates, comments, renders] = await Promise.all([
    listDashboardUpdates(slug),
    listDashboardComments(slug),
    listDashboardRenders(slug),
  ]);
  const topLevel = comments.filter((c) => c.parentId === null);
  const repliesFor = (id: number) => comments.filter((c) => c.parentId === id);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h1 className="font-display text-display-md">{content.heroTitle}</h1>
          <p className="mt-1 text-sm text-ms-ash">{content.statusBadge}</p>
        </div>
        <Link
          href={`/dashboard/${slug}`}
          className="text-sm text-ms-ion transition hover:text-ms-bone"
        >
          View dashboard →
        </Link>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Post + list updates */}
        <section className="rounded-xl border border-ms-graphite/60 bg-ms-obsidian p-6">
          <h2 className="text-sm font-medium text-ms-bone">
            Post a weekly update
          </h2>
          <div className="mt-4">
            <DashboardUpdateForm slug={slug} />
          </div>

          <h2 className="mt-10 text-sm font-medium text-ms-bone">
            Posted updates
          </h2>
          {updates.length === 0 ? (
            <p className="mt-3 text-sm text-ms-ash">
              None yet — the dashboard shows its seeded welcome entry until the
              first post.
            </p>
          ) : (
            <ul className="mt-3 space-y-3">
              {updates.map((u) => (
                <li
                  key={u.id}
                  className="flex items-center justify-between gap-3 border-b border-ms-graphite/40 pb-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm text-ms-bone">{u.title}</p>
                    <p className="mt-0.5 text-xs text-ms-ash">
                      {formatDate(u.createdAt)} · {u.photos.length} photo
                      {u.photos.length === 1 ? "" : "s"}
                      {u.published ? "" : " · hidden"}
                    </p>
                  </div>
                  <form action={deleteClientUpdate.bind(null, slug, u.id)}>
                    <button
                      type="submit"
                      className="text-xs text-ms-ash transition hover:text-ms-danger"
                    >
                      Delete
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Preliminary renders */}
        <section className="rounded-xl border border-ms-graphite/60 bg-ms-obsidian p-6">
          <h2 className="text-sm font-medium text-ms-bone">
            Preliminary renders
          </h2>
          <div className="mt-4">
            <RenderUploadForm slug={slug} />
          </div>

          {renders.length === 0 ? (
            <p className="mt-6 text-sm text-ms-ash">
              No renders posted yet — the dashboard shows a &ldquo;coming
              soon&rdquo; note until the first one lands.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-3 gap-3">
              {renders.map((r) => (
                <figure key={r.id} className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.url}
                    alt={r.caption ?? ""}
                    className="aspect-square w-full rounded-md object-cover"
                  />
                  <figcaption className="mt-1 truncate text-xs text-ms-ash">
                    {r.caption ?? formatDate(r.createdAt)}
                  </figcaption>
                  <form
                    action={deleteClientRender.bind(null, slug, r.id)}
                    className="absolute right-1 top-1"
                  >
                    <button
                      type="submit"
                      aria-label="Delete render"
                      className="rounded bg-ms-black/70 px-1.5 py-0.5 text-xs text-ms-fog transition hover:text-ms-danger"
                    >
                      ✕
                    </button>
                  </form>
                </figure>
              ))}
            </div>
          )}
        </section>

        {/* Comments */}
        <section className="rounded-xl border border-ms-graphite/60 bg-ms-obsidian p-6">
          <h2 className="text-sm font-medium text-ms-bone">
            Ideas & comments
          </h2>
          {topLevel.length === 0 ? (
            <p className="mt-3 text-sm text-ms-ash">
              Nothing from {content.clientName} yet.
            </p>
          ) : (
            <div className="mt-4 space-y-6">
              {[...topLevel].reverse().map((c) => (
                <div key={c.id}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-ms-ash">
                        <span
                          className={
                            c.authorRole === "team"
                              ? "text-ms-ion"
                              : "text-ms-bone"
                          }
                        >
                          {c.authorName}
                        </span>{" "}
                        · {formatDateTime(c.createdAt)}
                      </p>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-ms-fog">
                        {c.body}
                      </p>
                    </div>
                    <form action={deleteClientComment.bind(null, slug, c.id)}>
                      <button
                        type="submit"
                        className="text-xs text-ms-ash transition hover:text-ms-danger"
                      >
                        Delete
                      </button>
                    </form>
                  </div>

                  <div className="mt-3 space-y-3 border-l border-ms-graphite/60 pl-4">
                    {repliesFor(c.id).map((r) => (
                      <div
                        key={r.id}
                        className="flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="text-xs text-ms-ash">
                            <span
                              className={
                                r.authorRole === "team"
                                  ? "text-ms-ion"
                                  : "text-ms-bone"
                              }
                            >
                              {r.authorName}
                            </span>{" "}
                            · {formatDateTime(r.createdAt)}
                          </p>
                          <p className="mt-1 whitespace-pre-wrap text-sm text-ms-fog">
                            {r.body}
                          </p>
                        </div>
                        <form
                          action={deleteClientComment.bind(null, slug, r.id)}
                        >
                          <button
                            type="submit"
                            className="text-xs text-ms-ash transition hover:text-ms-danger"
                          >
                            Delete
                          </button>
                        </form>
                      </div>
                    ))}

                    <form
                      action={replyToClientComment.bind(null, slug)}
                      className="flex gap-2"
                    >
                      <input type="hidden" name="parentId" value={c.id} />
                      <input
                        name="body"
                        placeholder="Reply as Mothership…"
                        className="w-full rounded-md border border-ms-graphite bg-ms-black px-3 py-2 text-sm text-ms-bone outline-none focus:border-ms-ion"
                      />
                      <button
                        type="submit"
                        className="shrink-0 rounded-md bg-ms-graphite px-3 py-2 text-xs text-ms-bone transition hover:bg-ms-ash/40"
                      >
                        Reply
                      </button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
