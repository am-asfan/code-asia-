import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sparks } from "@/components/ui/Doodles";
import { about } from "@/data/home";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 lg:py-32">
      <Reveal className="wrap grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title}>
            <Sparks className="-right-2 -top-8 hidden lg:block" delay={0.8} />
          </SectionHeading>
          <div className="mt-8 space-y-5 text-justify text-lg leading-relaxed text-muted [hyphens:auto]">
            {about.paragraphs.map((text, i) => (
              <p key={i} data-a="up" style={d(0.3 + i * 0.15)}>{text}</p>
            ))}
            <p data-a="up" style={d(0.3 + about.paragraphs.length * 0.15)} className="font-bold text-ink">{about.tagline}</p>
          </div>
        </div>

        <div className="relative mx-auto aspect-[54/48] w-full max-w-[540px] lg:justify-self-end">
          <svg data-a="fade" style={d(0.3)} className="absolute inset-0 size-full" viewBox="0 0 540 480" aria-hidden="true">
            <path d="M68 134q-2-26 26-26H430q26 0 25 26l-8 296q-2 24-26 24H118q-24 0-26-24Z" fill="#d3f1f6" />
          </svg>
          <div data-a="pop" style={d(0.45)} className="absolute left-[10%] top-[14%] aspect-[3/2] w-[80%] overflow-hidden rounded-3xl shadow-soft ring-4 ring-white">
            <Image src={about.image.src} alt={about.image.alt} fill sizes="(min-width:1024px) 430px, 80vw" className="object-cover" />
          </div>
          <div data-a="pop" style={d(0.7)} className="absolute bottom-[4%] right-[2%] aspect-square w-[34%] overflow-hidden rounded-full shadow-soft ring-4 ring-white">
            <Image src={about.background.src} alt={about.background.alt} fill sizes="190px" className="object-cover" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
