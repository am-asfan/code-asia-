/** Hand-drawn accents from the design reference. Purely decorative. */
const base = "doodle draw";

export function Sparks({ className = "", color = "#f26a2e", delay = 0.4 }: { className?: string; color?: string; delay?: number }) {
  return (
    <svg className={`${base} ${className}`} style={{ "--d": `${delay}s`, "--t": "0.5s" } as React.CSSProperties} width="44" height="40" viewBox="0 0 44 40" stroke={color} strokeWidth="3" aria-hidden="true">
      <path pathLength="1" d="M4 18L8 4M14 24L34 4M18 34l20-4" />
    </svg>
  );
}

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg className={`${base} ${className}`} style={{ "--d": "1s", "--t": "1.6s" } as React.CSSProperties} width="430" height="70" viewBox="0 0 430 70" stroke="#6cc6d6" strokeWidth="2" aria-hidden="true">
      <path pathLength="1" d="M3 8c90 60 190 50 290 18 70-22 130-20 128 8-2 20-30 28-60 30" />
    </svg>
  );
}

export function Birds({ className = "" }: { className?: string }) {
  return (
    <svg className={`${base} ${className}`} style={{ "--d": "0.5s", "--t": "1.2s" } as React.CSSProperties} width="90" height="130" stroke="#66c8d8" strokeWidth="2" aria-hidden="true">
      <path pathLength="1" d="M4 14q6-8 9 0q5-8 9 0M34 40q6-8 9 0q5-8 9 0M10 62q5-7 8 0q4-7 8 0M44 78l34 44" />
    </svg>
  );
}

export function Scribble({ className = "" }: { className?: string }) {
  return (
    <svg className={`${base} ${className}`} style={{ "--d": "0.2s", "--t": "1.5s" } as React.CSSProperties} width="270" height="380" viewBox="0 0 270 380" stroke="#bfe6ee" strokeWidth="2.5" aria-hidden="true">
      <path pathLength="1" d="M150 60c-10-50 60-70 78-30s-60 70-70 10M190 72c40 60-30 90-58 140s40 100 98 116c24 4 2-30-40-60s-100-26-146 2" />
    </svg>
  );
}
