"use client";

import { useId, useState, type FormEvent } from "react";
import type { FormField } from "@/types/content";

interface WhatsAppFormProps {
  /** Receiving number in international format, digits only. */
  number: string;
  /** Title line of the WhatsApp message. */
  heading: string;
  fields: FormField[];
  textarea: { name: string; label: string; placeholder: string; rows: number };
  submit: string;
  success: string;
  /** Link text for opening the chat again, e.g. when the browser blocked the new tab. */
  retry: string;
}

const control =
  "w-full rounded-full border border-[#bcd0d6] bg-white px-6 text-base text-ink shadow-sm transition placeholder:text-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/30";

const DIVIDER = "--------------------";

/** Opens a WhatsApp chat with the form details filled in. The visitor presses Send in WhatsApp. */
export function WhatsAppForm({ number, heading, fields, textarea, submit, success, retry }: WhatsAppFormProps) {
  const uid = useId();
  const [sentUrl, setSentUrl] = useState<string>();
  const chatUrl = `https://wa.me/${number}`;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    // *text* is bold in WhatsApp.
    const text = [
      `*${heading}*`,
      DIVIDER,
      ...fields.map(({ name, label }) => `*${label}:* ${value(name)}`),
      DIVIDER,
      `*${textarea.label}:*`,
      value(textarea.name),
    ].join("\n");
    const url = `${chatUrl}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  return (
    <form action={chatUrl} onSubmit={onSubmit}>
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
              required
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
            required
            className={`${control} !rounded-3xl py-4`}
          />
        </div>
      </div>

      <div role="status" aria-live="polite" className="mt-4 min-h-7 text-sm font-medium">
        {sentUrl && (
          <span className="text-[#0b7a3e]">
            {success}{" "}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="underline">
              {retry}
            </a>
          </span>
        )}
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex min-h-14 items-center justify-center rounded-full bg-ink px-10 font-medium text-white transition hover:bg-brand"
      >
        {submit}
      </button>
    </form>
  );
}
