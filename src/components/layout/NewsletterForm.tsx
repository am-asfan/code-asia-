"use client";

import { useId } from "react";

/**
 * The original form had action="" and no handler, so it never sent anything.
 * It is kept as-is (no invented endpoint); submitting does nothing.
 */
export function NewsletterForm({ button }: { button: string }) {
  const id = useId();
  return (
    <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex max-w-md rounded-full bg-white/10 p-1.5 ring-1 ring-white/30 focus-within:ring-2 focus-within:ring-white">
      <label htmlFor={id} className="sr-only">Email</label>
      <input id={id} type="email" name="email" autoComplete="email" className="min-w-0 flex-1 bg-transparent px-4 text-white outline-none" />
      <button type="submit" className="min-h-11 rounded-full bg-white px-6 font-medium text-brand transition hover:bg-ink hover:text-white">
        {button}
      </button>
    </form>
  );
}
