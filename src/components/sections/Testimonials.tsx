"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/home";

const EDGE = "px-[calc(max(0px,(100vw-1440px)/2)+clamp(20px,9.4vw,136px))]";

/** Slider with the original behaviour: loops, autoplays every 5s, and keeps going after interaction. */
export function Testimonials() {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  const step = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el || el.children.length < 2) return;
    const w = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    const max = el.scrollWidth - el.clientWidth;
    let to = (Math.round(el.scrollLeft / w) + dir) * w;
    if (dir > 0 && el.scrollLeft > max - 5) to = 0;
    if (dir < 0 && el.scrollLeft < 5) to = max;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: to, behavior: calm ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => !document.hidden && step(1), 5000);
    return () => clearInterval(timer);
  }, [paused, step]);

  return (
    <section
      id="testimonials"
      aria-labelledby="reviews-title"
      className="overflow-hidden py-20 lg:py-28"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Reveal>
        <div className="wrap mb-14 flex items-end justify-between gap-6">
          <SectionHeading id="reviews-title" eyebrow={testimonials.eyebrow} title={testimonials.title} />
          <div className="flex gap-2">
            {([[-1, ArrowLeft, "Previous reviews"], [1, ArrowRight, "Next reviews"]] as const).map(([dir, Icon, label]) => (
              <button key={label} type="button" aria-label={label} onClick={() => step(dir)} className="grid h-12 w-12 place-items-center rounded-full transition hover:bg-[#daf3f7] hover:text-brand sm:w-16">
                <Icon className="size-7" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <ul
          ref={track}
          tabIndex={0}
          aria-label="Customer reviews"
          className={`flex snap-x gap-[clamp(24px,5vw,72px)] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] ${EDGE} scroll-px-[calc(max(0px,(100vw-1440px)/2)+clamp(20px,9.4vw,136px))]`}
        >
          {testimonials.items.map(({ quote, name, role, image }, i) => (
            <li key={name} data-a="right" style={{ "--d": `${0.1 + i * 0.14}s` } as React.CSSProperties} className="flex w-[min(380px,80vw)] flex-none snap-start flex-col">
              <BrandIcon name="quote" className="size-8 text-sky" />
              <blockquote className="my-4 flex-1 border-b border-line pb-6 text-lg leading-8 text-muted">
                <p>“{quote}”</p>
              </blockquote>
              <div className="grid min-h-24 grid-cols-[56px_1fr] items-start gap-x-4">
                <Image src={image.src} alt={image.alt} width={56} height={56} sizes="56px" className="size-14 rounded-full object-cover" />
                <div>
                  <b className="block leading-snug">{name}</b>
                  <span className="text-sm text-muted">{role}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
