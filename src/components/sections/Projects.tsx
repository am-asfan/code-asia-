import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Sparks } from "@/components/ui/Doodles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/home";

const span = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3"];

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 lg:py-32">
      <Reveal className="wrap">
        <SectionHeading id="projects-title" eyebrow={projects.eyebrow} title={projects.title} className="max-w-2xl">
          <Sparks className="-left-8 -top-8 hidden lg:block" color="#00b4cc" delay={0.1} />
        </SectionHeading>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {projects.items.map(({ title, image }, i) => (
            <li
              key={title}
              data-a="up"
              style={{ "--d": `${0.15 + i * 0.12}s` } as React.CSSProperties}
              className={`group relative overflow-hidden rounded-[2rem] shadow-soft ${span[i]} ${i === 4 ? "sm:col-span-2" : ""}`}
            >
              <div className={`relative ${i < 3 ? "aspect-[4/5]" : "aspect-[16/10]"}`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width:1024px) 40vw, (min-width:640px) 50vw, 90vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#06222c]/70 via-transparent to-transparent" />
              </div>
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 font-bold backdrop-blur">
                <span aria-hidden="true" className="text-sm text-brand">0{i + 1}</span>
                <h3 className="text-lg">{title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
