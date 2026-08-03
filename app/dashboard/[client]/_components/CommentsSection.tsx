"use client";

import { useActionState, useEffect, useRef, useState } from "react";

import type { DashboardComment } from "@/lib/db/schema";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

import { postComment } from "../actions";
import { SectionHeading } from "./SectionHeading";

function CommentForm({
  slug,
  parentId,
  placeholder,
  onPosted,
  autoFocus,
}: {
  slug: string;
  parentId?: number;
  placeholder: string;
  onPosted?: () => void;
  autoFocus?: boolean;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(
    postComment.bind(null, slug),
    {},
  );

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
      onPosted?.();
    }
  }, [state, onPosted]);

  return (
    <form ref={formRef} action={formAction}>
      {parentId ? (
        <input type="hidden" name="parentId" value={parentId} />
      ) : null}
      <textarea
        name="body"
        rows={parentId ? 2 : 3}
        autoFocus={autoFocus}
        placeholder={placeholder}
        className="w-full resize-y rounded-2xl border border-jn-walnut/15 bg-jn-linen px-4 py-3 leading-relaxed text-jn-charcoal placeholder:text-jn-charcoal/40 outline-none transition focus:border-jn-cork"
      />
      {state?.error ? (
        <p className="mt-1.5 text-sm text-jn-walnut">{state.error}</p>
      ) : null}
      <div className="mt-2 flex justify-end">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-jn-walnut px-5 py-2 text-sm font-medium text-jn-linen transition hover:bg-jn-walnut/90 disabled:opacity-60"
        >
          {pending ? "Posting…" : parentId ? "Reply" : "Post"}
        </button>
      </div>
    </form>
  );
}

function CommentBubble({ comment }: { comment: DashboardComment }) {
  const team = comment.authorRole === "team";
  return (
    <div>
      <p className="flex items-baseline gap-2 text-sm">
        <span className={cn("font-medium", team ? "text-jn-sage" : "text-jn-walnut")}>
          {comment.authorName}
        </span>
        <span className="text-xs text-jn-charcoal/40">
          {formatDateTime(comment.createdAt)}
        </span>
      </p>
      <p className="mt-1 whitespace-pre-wrap leading-relaxed text-jn-charcoal/85">
        {comment.body}
      </p>
    </div>
  );
}

export function CommentsSection({
  slug,
  clientName,
  contactEmail,
  comments,
  dbReady,
}: {
  slug: string;
  clientName: string;
  contactEmail: string;
  comments: DashboardComment[];
  dbReady: boolean;
}) {
  const [replyTo, setReplyTo] = useState<number | null>(null);

  const topLevel = comments.filter((c) => c.parentId === null);
  const repliesFor = (id: number) => comments.filter((c) => c.parentId === id);

  return (
    <section className="mt-20 border-t border-jn-walnut/10 pt-14">
      <SectionHeading
        id="comments"
        eyebrow="Your line to the team"
        title="Ideas & comments"
      />
      <p className="mt-4 max-w-xl leading-relaxed text-jn-charcoal/70">
        Thoughts, questions, links, photos of things you love — drop anything
        here, anytime. Shaiden and the team read and reply to every one.
      </p>

      {!dbReady ? (
        <p className="mt-8 rounded-2xl bg-jn-linen px-5 py-4 text-sm leading-relaxed text-jn-charcoal/60">
          Comments are warming up — in the meantime,{" "}
          <a href={`mailto:${contactEmail}`} className="text-jn-walnut underline underline-offset-4">
            email Shaiden
          </a>{" "}
          and it goes straight to the same place.
        </p>
      ) : (
        <>
          <div className="mt-8">
            <CommentForm
              slug={slug}
              placeholder={`What's on your mind, ${clientName}?`}
            />
          </div>

          <div className="mt-10 space-y-8">
            {topLevel.length === 0 ? (
              <p className="text-sm text-jn-charcoal/50">
                Nothing here yet — start the thread whenever you&rsquo;re ready.
              </p>
            ) : (
              [...topLevel].reverse().map((c) => (
                <div key={c.id}>
                  <CommentBubble comment={c} />
                  <div className="mt-3 space-y-4 border-l border-jn-walnut/15 pl-5">
                    {repliesFor(c.id).map((r) => (
                      <CommentBubble key={r.id} comment={r} />
                    ))}
                    {replyTo === c.id ? (
                      <CommentForm
                        slug={slug}
                        parentId={c.id}
                        placeholder="Write a reply…"
                        autoFocus
                        onPosted={() => setReplyTo(null)}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setReplyTo(c.id)}
                        className="text-sm text-jn-sage transition hover:text-jn-walnut"
                      >
                        Reply
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </section>
  );
}
