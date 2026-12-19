import Image from "next/image";
import Link from "next/link";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { footer, site, socialLinks } from "@/data/site";
import type { LinkItem } from "@/types/content";

function LinkColumn({ title, items }: { title: string; items: LinkItem[] }) {
  return (
    <div>
      <h3 className="mb-5 text-base font-semibold text-white">{title}</h3>
      <ul>
        {items.map(({ label, href }) => (
          <li key={label}>
            <Link href={href} className="inline-block py-1.5 hover:text-white hover:underline hover:underline-offset-4">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const [first, second] = site.phones;
  const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
  return (
    <footer className="bg-[linear-gradient(160deg,#00708f,#00536e)] text-on-brand">
      <div className="wrap">
        <div className="grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.5fr] lg:py-28">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 text-2xl font-bold text-white">
              <span className="grid size-12 place-items-center rounded-xl bg-white">
                <Image src={site.logo} alt="" width={40} height={40} className="size-10 object-contain" />
              </span>
              {footer.title}
            </Link>
            <address className="mt-5 not-italic leading-7">
              {footer.address.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
              <span className="mt-4 block">
                <strong className="text-white">Phone:</strong>{" "}
                <a href={tel(first)} className="hover:text-white hover:underline">{first}</a>
                {" | "}
                <a href={tel(second)} className="hover:text-white hover:underline">{second}</a>
              </span>
              <span className="block">
                <strong className="text-white">Email:</strong>{" "}
                <a href={`mailto:${site.email}`} className="hover:text-white hover:underline">{site.email}</a>
              </span>
            </address>
            <ul className="mt-5 flex gap-3">
              {socialLinks.map(({ icon, label, href }) => (
                <li key={icon}>
                  <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full bg-white text-brand transition hover:-translate-y-0.5">
                    <BrandIcon name={icon} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <LinkColumn title={footer.links.title} items={footer.links.items} />
          <LinkColumn title={footer.services.title} items={footer.services.items} />

          <div>
            <h3 className="mb-5 text-base font-semibold text-white">{footer.newsletter.title}</h3>
            <p>{footer.newsletter.text}</p>
            <NewsletterForm button={footer.newsletter.button} />
          </div>
        </div>

        <div className="border-t border-[#2f93ae] py-7 text-center text-sm">
          <p className="text-center">
            &copy; Copyright <strong className="text-white">Software Company</strong>. All Rights Reserved
          </p>
          <p className="mt-2 text-center">
            {footer.credit.prefix}{" "}
            <a href={footer.credit.href} className="text-white underline-offset-4 hover:underline">{footer.credit.label}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
