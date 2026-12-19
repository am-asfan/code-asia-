import { glyphs } from "@/data/glyphs";

export type GlyphName = keyof typeof glyphs;

/** Boxicons outline from the original site, drawn as inline SVG. Decorative: label the parent. */
export function BrandIcon({ name, className }: { name: GlyphName; className?: string }) {
  return (
    <svg viewBox="0 -960 1024 1024" fill="currentColor" aria-hidden="true" className={className}>
      <path transform="scale(1 -1)" d={glyphs[name]} />
    </svg>
  );
}
