import Image from "next/image";
import { EmailForm } from "@/components/ui/EmailForm";
import { Reveal } from "@/components/ui/Reveal";
import { Scribble } from "@/components/ui/Doodles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { appointment } from "@/data/home";
import { site } from "@/data/site";

/** Kurunegala on the dotted world map, in the map's own 1180x600 projection. */
const PIN = { left: `${(844 / 1180) * 100}%`, top: `${(325 / 600) * 100}%` };

export function Appointment() {
  return (
    <section id="book-a-table" aria-labelledby="book-title" className="relative overflow-hidden py-24 lg:py-32">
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

        <div className="glide-form relative z-[1]">
          <Scribble className="-right-32 -top-[26rem] hidden xl:block" />
          <SectionHeading id="book-title" eyebrow={appointment.eyebrow} title={appointment.title} />
          <div data-a="up" style={{ "--d": "0.3s" } as React.CSSProperties} className="mt-8">
            <EmailForm
              action={appointment.action}
              fields={appointment.fields}
              textarea={{ name: "message", placeholder: "Message", rows: 5 }}
              submit={appointment.submit}
              success={appointment.success}
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
