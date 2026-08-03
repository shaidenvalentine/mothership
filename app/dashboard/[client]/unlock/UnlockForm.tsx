"use client";

import { useActionState } from "react";

import { unlockAction } from "../../actions";

export function UnlockForm({
  slug,
  clientName,
}: {
  slug: string;
  clientName: string;
}) {
  const [state, formAction, pending] = useActionState(unlockAction, {});

  return (
    <form action={formAction} className="w-full max-w-sm text-center">
      <p className="text-xs uppercase tracking-[0.22em] text-jn-sage">
        Mothership
      </p>
      <h1 className="mt-4 text-3xl text-jn-walnut">
        {clientName}&rsquo;s build dashboard
      </h1>
      <p className="mt-3 text-jn-charcoal/70">
        This page is just for you — enter the passcode Shaiden shared.
      </p>

      <input type="hidden" name="slug" value={slug} />
      <input
        name="passcode"
        type="password"
        autoFocus
        autoComplete="off"
        aria-label="Passcode"
        placeholder="Passcode"
        className="mt-8 w-full rounded-full border border-jn-walnut/20 bg-jn-linen px-5 py-3.5 text-center text-jn-charcoal placeholder:text-jn-charcoal/35 outline-none transition focus:border-jn-cork"
      />

      {state?.error ? (
        <p className="mt-3 text-sm text-jn-walnut">{state.error}</p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-5 w-full rounded-full bg-jn-walnut px-5 py-3.5 font-medium text-jn-linen transition hover:bg-jn-walnut/90 disabled:opacity-60"
      >
        {pending ? "Opening…" : "Come on in"}
      </button>
    </form>
  );
}
