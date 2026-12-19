import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  id?: string;
  children?: ReactNode;
  className?: string;
}

/** Small label above a large heading. The title is the h2, so the outline reads cleanly. */
export function SectionHeading({ eyebrow, title, id, children, className = "" }: SectionHeadingProps) {
  return (
    <div className={`relative ${className}`}>
      <p data-a="up" className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
        {eyebrow}
      </p>
      <h2 id={id} data-a="up" style={{ "--d": "0.1s" } as React.CSSProperties} className="text-balance text-title font-bold tracking-tight">
        {title}
      </h2>
      {children}
    </div>
  );
}
