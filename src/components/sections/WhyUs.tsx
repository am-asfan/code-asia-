"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/data/home";

/** Tabs with the WAI-ARIA keyboard pattern (arrows, Home, End). */
export function WhyUs() {
  const uid = useId();
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = whyUs.items.length - 1;

  const onKeyDown = (e: KeyboardEvent) => {
    const next = { ArrowDown: current + 1, ArrowRight: current + 1, ArrowUp: current - 1, ArrowLeft: current - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = (next + last + 1) % (last + 1);
    setCurrent(i);
    tabs.current[i]?.focus();
  };

  return (
    <section id="specials" aria-labelledby="why-title" className="bg-[linear-gradient(#f6fcfd,#e3f4f7)] py-24 lg:py-32">
      <Reveal className="wrap">
        <SectionHeading id="why-title" eyebrow={whyUs.eyebrow} title={whyUs.title} className="max-w-2xl" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
          <div role="tablist" aria-orientation="vertical" aria-label={whyUs.title} onKeyDown={onKeyDown} data-a="left" style={{ "--d": "0.25s" } as React.CSSProperties} className="flex flex-col gap-1 sm:grid sm:grid-cols-2 lg:flex">
            {whyUs.items.map((item, i) => (
              <button
                key={item.tab}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                type="button"
                id={`${uid}-tab-${i}`}
                aria-selected={i === current}
                aria-controls={`${uid}-panel-${i}`}
                tabIndex={i === current ? 0 : -1}
                onClick={() => setCurrent(i)}
                className={`min-h-14 rounded-2xl px-5 text-left font-semibold transition ${
                  i === current ? "bg-ink text-white shadow-soft" : "text-ink hover:bg-white hover:text-brand"
                }`}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div data-a="right" style={{ "--d": "0.35s" } as React.CSSProperties}>
            {whyUs.items.map((item, i) => (
              <div
                key={item.tab}
                role="tabpanel"
                id={`${uid}-panel-${i}`}
                aria-labelledby={`${uid}-tab-${i}`}
                hidden={i !== current}
                tabIndex={0}
                className="grid items-center gap-8 rounded-[2rem] bg-white p-7 shadow-soft sm:p-10 lg:grid-cols-[1.9fr_1fr]"
              >
                <div className="order-2 lg:order-1">
                  <h3 className="mb-5 text-2xl font-bold">{item.title}</h3>
                  <p className="mb-4 italic text-muted">{item.lead}</p>
                  <p className="text-muted">{item.body}</p>
                </div>
                <div className="order-1 mx-auto w-full max-w-[260px] lg:order-2">
                  <Image src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} sizes="260px" className="h-auto w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
