import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Birds, Sparks, Squiggle } from "@/components/ui/Doodles";
import { Reveal } from "@/components/ui/Reveal";
import { DevLive } from "@/components/sections/DevLive";
import { hero } from "@/data/home";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

const cloud = (style: React.CSSProperties, w: number, h: number) => (
  <svg className="cloud" style={style} width={w} height={h} viewBox="0 0 130 36" aria-hidden="true">
    <path d="M8 32c-12 0-8-13 6-11C18 8 38 6 44 16c8-12 28-8 30 4 16-6 46 2 52 12Z" />
  </svg>
);

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[radial-gradient(60%_80%_at_92%_40%,#dff1f8_0,transparent_70%),radial-gradient(45%_60%_at_12%_85%,#fdf3ee_0,transparent_70%),linear-gradient(#eefafc,#f9fdfe)]"
    >
      <Reveal immediate className="wrap lg:min-h-[min(780px,54vw)]">
        <div className="relative z-[2] pt-10 text-center lg:max-w-[47%] lg:pt-[min(110px,8vw)] lg:text-left">
          <h1 id="hero-title" data-a="left" className="text-balance text-display font-bold tracking-tight">
            <span className="block">{hero.titleLead}</span> <span className="scribble">{hero.titleAccent}</span>
          </h1>
          <p data-a="up" style={delay(0.1)} className="mx-auto mb-9 mt-6 max-w-[34rem] text-lg leading-relaxed text-muted lg:mx-0 lg:text-xl">
            {hero.text}
          </p>
          <div data-a="up" style={delay(0.15)} className="flex flex-wrap justify-center gap-3 lg:justify-start">
            <ButtonLink big href={hero.primary.href}>{hero.primary.label}</ButtonLink>
            <ButtonLink big variant="line" href={hero.secondary.href}>{hero.secondary.label}</ButtonLink>
          </div>
          <Sparks className="right-[6%] top-[60px] hidden lg:block" color="#0099b8" delay={0.1} />
        </div>

        <div className="stage">
          <div className="rig">
            <Image className="hand" src="/images/hand.webp" alt="" width={676} height={766} priority aria-hidden="true" />
            <div className="phone">
              <div className="phone-screen">
                <div className="phone-notch" />
                <DevLive />
              </div>
            </div>
          </div>
          {cloud({ left: 34, top: 48 }, 104, 29)}
          {cloud({ left: 366, top: 44, animationDelay: "-5s" }, 128, 35)}
          {cloud({ left: 236, top: 108, animationDelay: "-3s" }, 106, 29)}
          <Birds className="left-[384px] top-[84px]" />
          <Squiggle className="left-[96px] top-[664px]" />
        </div>
      </Reveal>
    </section>
  );
}
