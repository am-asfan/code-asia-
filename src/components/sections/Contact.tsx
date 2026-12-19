import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { EmailForm } from "@/components/ui/EmailForm";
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
        <div className="text-muted">{children}</div>
      </div>
    </div>
  );
}

export function Contact() {
  const [first, second] = site.phones;
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-[linear-gradient(#f6fcfd,#e3f4f7)] py-24 lg:py-32">
      <Reveal className="wrap">
        <SectionHeading id="contact-title" eyebrow={contact.eyebrow} title={contact.title} />

        <div data-a="up" style={{ "--d": "0.2s" } as React.CSSProperties} className="mt-10 overflow-hidden rounded-[2rem] shadow-soft">
          <iframe title="Map" src={contact.mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="block h-[350px] w-full border-0" />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="space-y-9" data-a="left" style={{ "--d": "0.2s" } as React.CSSProperties}>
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
                <a href={tel(first)} className="hover:text-brand hover:underline">{first}</a>
                {" | "}
                <a href={tel(second)} className="hover:text-brand hover:underline">{second}</a>
              </p>
            </Info>
          </div>

          <div data-a="right" style={{ "--d": "0.3s" } as React.CSSProperties}>
            <EmailForm
              required
              action={contact.action}
              fields={contact.fields}
              textarea={{ name: "message", placeholder: "Message", rows: 8 }}
              submit={contact.submit}
              success={contact.success}
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
