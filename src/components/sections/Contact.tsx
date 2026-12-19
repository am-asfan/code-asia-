import Image from "next/image";
import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { Scribble } from "@/components/ui/Doodles";
import { WhatsAppForm } from "@/components/ui/WhatsAppForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact } from "@/data/home";
import { site } from "@/data/site";
import type { ReactNode } from "react";

const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

function Info({ Icon, label, children }: { Icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="grid size-12 flex-none place-items-center rounded-full bg-brand/10 text-brand">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div>
        <h3 className="font-semibold">{label}</h3>
        <div className="text-muted [&_p]:text-left [&_p]:hyphens-none">{children}</div>
      </div>
    </div>
  );
}

/** Kurunegala on the dotted world map, in the map's own 1180x600 projection. */
const PIN = { left: `${(844 / 1180) * 100}%`, top: `${(325 / 600) * 100}%` };

export function Contact() {
  const [first, second] = site.phones;
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-[linear-gradient(#f6fcfd,#e3f4f7)] py-24 lg:py-32">
      <Reveal className="wrap glide grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,36rem)] lg:gap-8">
        <div aria-hidden="true" className="glide-map relative -mx-5 sm:mx-0 lg:-ml-[16vw] lg:w-[58vw] lg:max-w-[820px]">
          <div className="relative aspect-[1180/600]">
            <Image src="/images/world-dots.svg" alt="" fill unoptimized sizes="820px" />
            <div className="absolute -translate-x-1/2" style={{ left: PIN.left, top: PIN.top }}>
              <div data-a="pop" className="absolute bottom-3.5 left-1/2 w-[clamp(64px,9vw,112px)] -translate-x-1/2 drop-shadow-[0_10px_10px_rgb(0_62_82/0.25)]">
                <svg viewBox="0 0 74 88" className="block w-full overflow-visible">
                  <path d="M37 88L24 70C8 66 0 52 0 37a37 37 0 0 1 74 0c0 15-8 29-24 33Z" fill="#fff" />
                  <foreignObject x="6" y="6" width="62" height="62">
                    <Image src={site.logo} alt="" width={62} height={62} className="size-full rounded-full bg-white object-contain" />
                  </foreignObject>
                </svg>
              </div>
              <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_0_6px_#fbd3c0]" />
            </div>
          </div>
        </div>

        <div id="book-a-table" className="glide-form relative z-[1]">
          <Scribble className="-right-32 -top-[26rem] hidden xl:block" />
          <SectionHeading id="contact-title" eyebrow={contact.eyebrow} title={contact.title} />
          <div data-a="up" style={{ "--d": "0.3s" } as React.CSSProperties} className="mt-8">
            <WhatsAppForm
              number={contact.whatsApp}
              heading={contact.whatsAppHeading}
              fields={contact.fields}
              textarea={{ name: "message", label: "Message", placeholder: "Message", rows: 6 }}
              submit={contact.submit}
              success={contact.success}
              retry={contact.retry}
            />
          </div>
        </div>
      </Reveal>

      <Reveal className="wrap mt-20">
        <div data-a="up" className="grid gap-9 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          <Info Icon={MapPin} label={contact.location.label}>
            <p>{contact.location.text}</p>
          </Info>
          <Info Icon={Clock} label={contact.hours.label}>
            <p>
              {contact.hours.lines[0]}
              <br />
              {contact.hours.lines[1]}
            </p>
          </Info>
          <Info Icon={Mail} label={contact.emailLabel}>
            <p><a href={`mailto:${site.email}`} className="hover:text-brand hover:underline">{site.email}</a></p>
          </Info>
          <Info Icon={Phone} label={contact.phoneLabel}>
            <p>
              <a href={tel(first)} className="whitespace-nowrap hover:text-brand hover:underline">{first}</a>
              {" | "}
              <a href={tel(second)} className="whitespace-nowrap hover:text-brand hover:underline">{second}</a>
            </p>
          </Info>
        </div>

        <div data-a="up" style={{ "--d": "0.2s" } as React.CSSProperties} className="mt-14 overflow-hidden rounded-[2rem] shadow-soft">
          <iframe title="Map" src={contact.mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="block h-[350px] w-full border-0" />
        </div>
      </Reveal>
    </section>
  );
}
