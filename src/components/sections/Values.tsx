import { Eye, Flag, Target, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Sparks } from "@/components/ui/Doodles";
import { values } from "@/data/home";

const icons: { Icon: LucideIcon; tint: string }[] = [
  { Icon: Eye, tint: "bg-sky/15 text-sky" },
  { Icon: Target, tint: "bg-accent/15 text-accent" },
  { Icon: Flag, tint: "bg-brand/15 text-brand" },
];

export function Values() {
  return (
    <section
      id="aboutt"
      aria-labelledby="values-title"
      className="relative overflow-hidden bg-[radial-gradient(40%_40%_at_10%_12%,#e9f8fa_0,transparent_80%),radial-gradient(40%_40%_at_80%_70%,#eef6fe_0,transparent_80%)] py-24 lg:py-32"
    >
      <Reveal className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr_1fr_1fr] lg:gap-10">
          <div className="relative">
            <Sparks className="-left-8 -top-8 hidden lg:block" color="#00b4cc" delay={0.1} />
            <p data-a="up" className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">{values.eyebrow}</p>
            <h2 id="values-title" data-a="up" style={{ "--d": "0.1s" } as React.CSSProperties} className="text-balance text-title font-bold tracking-tight">
              {values.title}
            </h2>
          </div>
          {values.items.map(({ title, text }, i) => {
            const { Icon, tint } = icons[i];
            return (
              <div key={title}>
                <span data-a="pop" style={{ "--d": `${0.3 + i * 0.25}s` } as React.CSSProperties} className={`mb-5 grid size-16 place-items-center rounded-full ${tint}`}>
                  <Icon className="size-8" aria-hidden="true" />
                </span>
                <h3 data-a="up" style={{ "--d": `${0.5 + i * 0.25}s` } as React.CSSProperties} className="mb-3 text-xl font-bold">{title}</h3>
                <p data-a="up" style={{ "--d": `${0.65 + i * 0.25}s` } as React.CSSProperties} className="text-lg text-muted">{text}</p>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
