"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#"
      aria-label="Back to top"
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className={`fixed bottom-4 right-4 z-40 grid size-12 place-items-center rounded-full bg-ink text-white shadow-soft transition duration-300 hover:bg-brand ${
        shown ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <ArrowUp className="size-6" aria-hidden="true" />
    </a>
  );
}
