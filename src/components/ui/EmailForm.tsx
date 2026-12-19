"use client";

import { LoaderCircle } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import type { FormField } from "@/types/content";

interface EmailFormProps {
  /** Same endpoint the original page posted to. */
  action: string;
  fields: FormField[];
  textarea: { name: string; placeholder: string; rows: number };
  submit: string;
  success: string;
  /** The original contact form marked every field required; the booking form marked none. */
  required?: boolean;
}

type Status = { state: "idle" } | { state: "loading" } | { state: "sent" } | { state: "error"; message: string };

const control =
  "w-full rounded-full border border-[#bcd0d6] bg-white px-6 text-base text-ink shadow-sm transition placeholder:text-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/30";

/** Same request contract as the original php-email-form script: POST FormData, success when the body is "OK". */
export function EmailForm({ action, fields, textarea, submit, success, required }: EmailFormProps) {
  const uid = useId();
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ state: "loading" });
    try {
      const response = await fetch(action, {
        method: "POST",
        body: new FormData(form),
        headers: { "X-Requested-With": "XMLHttpRequest" },
      });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText} ${response.url}`);
      const text = (await response.text()).trim();
      if (text !== "OK") throw new Error(text || `Form submission failed and no error message returned from: ${action}`);
      form.reset();
      setStatus({ state: "sent" });
    } catch (error) {
      setStatus({ state: "error", message: error instanceof Error ? error.message : String(error) });
    }
  }

  return (
    <form action={action} method="post" onSubmit={onSubmit} aria-busy={status.state === "loading"}>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.span === "full" ? "sm:col-span-2" : ""}>
            <label htmlFor={`${uid}-${field.name}`} className="sr-only">
              {field.placeholder}
            </label>
            <input
              id={`${uid}-${field.name}`}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              required={required}
              className={`${control} min-h-14`}
            />
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-${textarea.name}`} className="sr-only">
            {textarea.placeholder}
          </label>
          <textarea
            id={`${uid}-${textarea.name}`}
            name={textarea.name}
            rows={textarea.rows}
            placeholder={textarea.placeholder}
            required={required}
            className={`${control} !rounded-3xl py-4`}
          />
        </div>
      </div>

      <div role="status" aria-live="polite" className="mt-4 min-h-7 text-sm font-medium">
        {status.state === "loading" && (
          <span className="inline-flex items-center gap-2 text-muted">
            <LoaderCircle className="size-5 animate-spin text-brand" aria-hidden="true" /> Loading
          </span>
        )}
        {status.state === "sent" && <span className="text-[#0b7a3e]">{success}</span>}
        {status.state === "error" && <span className="text-[#b42318]">{status.message}</span>}
      </div>

      <button
        type="submit"
        disabled={status.state === "loading"}
        className="mt-2 inline-flex min-h-14 items-center justify-center rounded-full bg-ink px-10 font-medium text-white transition hover:bg-brand disabled:opacity-60"
      >
        {submit}
      </button>
    </form>
  );
}
