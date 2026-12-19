"use client";

import { Check } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/data/site";

type Token = [kind: "kw" | "fn" | "str" | "pun" | "txt", text: string];

/** Decorative sample code shown in the phone; it is not a claim about any real project. */
const lines: Token[][] = [
  [["kw", "const"], ["txt", " app = "], ["fn", "createApp"], ["pun", "({"]],
  [["txt", "  name: "], ["str", `"${site.name}"`], ["pun", ","]],
  [["txt", "  targets: "], ["pun", "["], ["str", '"web"'], ["pun", ", "], ["str", '"mobile"'], ["pun", "],"]],
  [["pun", "});"]],
  [],
  [["kw", "await"], ["txt", " app."], ["fn", "build"], ["pun", "();"]],
  [["kw", "await"], ["txt", " app."], ["fn", "deploy"], ["pun", "();"]],
];

const lineLen = lines.map((l) => l.reduce((m, [, t]) => m + t.length, 0) + 1);
const lineStart = lineLen.map((_, i) => lineLen.slice(0, i).reduce((a, b) => a + b, 0));
const total = lineLen.reduce((a, b) => a + b, 0);
const steps = ["Build", "Test", "Deploy", "Live"];
const color = { kw: "#c792ea", fn: "#82aaff", str: "#c3e88d", pun: "#89ddff", txt: "#d6deeb" } as const;

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const m = matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

type Phase = "type" | "build" | "hold";

/** A looping, real-time-looking development scene: code types itself, then the pipeline runs to "Live". */
export function DevLive() {
  // The server (and reduced-motion users) get the finished, static state.
  const calm = useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => true);
  const [typed, setTyped] = useState(0);
  const [stage, setStage] = useState(0);
  const [phase, setPhase] = useState<Phase>("type");

  useEffect(() => {
    if (calm) return;
    let id: ReturnType<typeof setTimeout>;
    if (phase === "type") {
      id = typed < total
        ? setTimeout(() => setTyped(typed + 1), 38)
        : setTimeout(() => { setStage(0); setPhase("build"); }, 700);
    } else if (phase === "build") {
      id = setTimeout(() => (stage < 4 ? setStage(stage + 1) : setPhase("hold")), 1100);
    } else {
      id = setTimeout(() => { setTyped(0); setStage(0); setPhase("type"); }, 3200);
    }
    return () => clearTimeout(id);
  }, [calm, phase, typed, stage]);

  const shown = calm ? total : typed;
  const done = calm ? 4 : phase === "type" ? 0 : stage;
  const live = done === 4;

  return (
    <div aria-hidden="true">
      <div className="absolute inset-x-[14px] top-[34px] flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-full bg-white">
          <svg width="14" height="12" viewBox="0 0 40 32"><path d="M0 30C0 12 9 0 20 0s20 12 20 30c0 2-2 2-3 1L20 13 3 31c-1 1-3 1-3-1Z" fill="#00b4cc" /></svg>
        </span>
        <b className="text-[13px]">{site.name}</b>
        <span className="ml-auto flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold">
          <span className={`size-2 rounded-full ${live ? "bg-[#22c55e]" : "bg-accent"} ${calm ? "" : "animate-pulse"}`} />
          {live ? "LIVE" : "DEV"}
        </span>
      </div>

      <div className="absolute inset-x-[14px] top-[82px] h-[262px] overflow-hidden rounded-2xl bg-[#0f1424] shadow-[0_14px_30px_rgb(15_20_36/0.35)]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-[10px] text-white/60">app.ts</span>
        </div>
        <pre className="m-0 px-3 py-3 font-mono text-[11px] leading-[1.7]">
          {lines.map((tokens, i) => {
            const len = lineLen[i];
            const take = Math.max(0, Math.min(len, shown - lineStart[i]));
            const caret = !calm && phase === "type" && take > 0 && take < len + (i === lines.length - 1 ? 1 : 0);
            let offset = 0;
            return (
              <div key={i} className="flex min-h-[1.7em]">
                <span className="w-5 select-none text-white/30">{i + 1}</span>
                <span className="whitespace-pre">
                  {tokens.map(([k, t], j) => {
                    const part = t.slice(0, Math.max(0, take - offset));
                    offset += t.length;
                    return part ? <span key={j} style={{ color: color[k] }}>{part}</span> : null;
                  })}
                  {caret && <span className="caret ml-px inline-block h-[1.1em] w-[2px] translate-y-[2px] bg-white" />}
                </span>
              </div>
            );
          })}
        </pre>
      </div>

      <div className="phone-sheet">
        <div className="mb-3 flex items-center justify-between pr-4">
          <b className="text-[13px]">Pipeline</b>
          <span className="text-[10px] font-semibold text-muted">{live ? "Deployed" : phase === "build" ? "Running" : "Coding"}</span>
        </div>
        <ul className="space-y-2 pr-4">
          {steps.map((label, i) => {
            const isDone = i < done;
            const active = !calm && phase === "build" && i === done;
            return (
              <li key={label} className="flex items-center gap-2.5 text-[12px]">
                <span className={`grid size-[18px] place-items-center rounded-full border-2 ${isDone ? "border-sky bg-sky text-white" : active ? "border-sky border-t-transparent animate-spin" : "border-[#c7dce1]"}`}>
                  {isDone && <Check className="size-3" strokeWidth={3} />}
                </span>
                <span className={isDone || active ? "font-semibold" : "text-muted"}>{label}</span>
              </li>
            );
          })}
        </ul>
        <div className="mr-4 mt-3 h-1.5 overflow-hidden rounded-full bg-[#dcecf0]">
          <div className="h-full rounded-full bg-sky transition-[width] duration-700 ease-out" style={{ width: `${(done / 4) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
