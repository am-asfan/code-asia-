import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-full px-7 font-medium transition duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5";

const variants = {
  solid: "bg-ink text-white hover:bg-brand",
  line: "text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)] hover:bg-ink hover:text-white",
} as const;

type Variant = keyof typeof variants;

export const buttonClass = (variant: Variant = "solid", big = false) =>
  `${base} ${variants[variant]} ${big ? "min-h-14 px-9 text-base lg:min-h-16 lg:px-10" : ""}`;

export function ButtonLink({
  variant,
  big,
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; big?: boolean }) {
  return <Link className={`${buttonClass(variant, big)} ${className}`} {...props} />;
}
