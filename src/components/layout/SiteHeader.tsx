"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { appointmentLink, mainNav, site } from "@/data/site";

/** Same behaviour as the original navbar: scroll-spy highlight, mobile toggle, header changes after 100px. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("/");

  useEffect(() => {
    const ids = mainNav.filter((l) => l.href.startsWith("#")).map((l) => l.href);
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 100);
      const position = window.scrollY + 200;
      const current = ids.find((hash) => {
        const el = document.querySelector<HTMLElement>(hash);
        return el && position >= el.offsetTop && position <= el.offsetTop + el.offsetHeight;
      });
      setActive(current ?? "/");
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open ? "bg-white/90 shadow-[0_8px_30px_rgb(0_62_82/0.1)] backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center gap-6 px-[clamp(20px,5vw,74px)] py-3">
        <Link href="/" className="flex items-center gap-3 whitespace-nowrap text-xl font-bold lg:text-2xl" onClick={() => setOpen(false)}>
          <Image src={site.logo} alt="" width={48} height={48} priority className="size-11 object-contain lg:size-12" />
          {site.name}
        </Link>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${
            open ? "flex" : "hidden"
          } absolute inset-x-5 top-full mt-2 flex-col rounded-3xl bg-white p-4 shadow-soft lg:static lg:mt-0 lg:flex lg:flex-1 lg:flex-row lg:justify-center lg:gap-[clamp(18px,3.2vw,48px)] lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {mainNav.map(({ label, href }) => {
            const on = active === href;
            return (
              <Link
                key={label}
                href={href}
                aria-current={on ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={`relative rounded-xl px-3 py-3 transition-colors hover:text-brand lg:px-0 ${on ? "text-brand lg:text-ink" : ""}`}
              >
                {label}
                {on && <span aria-hidden="true" className="absolute bottom-1 left-3 h-1 w-3.5 rounded bg-sky lg:left-1/2 lg:-translate-x-1/2" />}
              </Link>
            );
          })}
          <ButtonLink href={appointmentLink.href} onClick={() => setOpen(false)} className="mt-2 lg:!hidden">
            {appointmentLink.label}
          </ButtonLink>
        </nav>

        <ButtonLink href={appointmentLink.href} className="ml-auto max-lg:hidden">
          {appointmentLink.label}
        </ButtonLink>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
          className="ml-auto grid size-12 place-items-center rounded-full bg-ink text-white lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
