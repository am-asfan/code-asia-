import { Clock, Phone } from "lucide-react";
import { site } from "@/data/site";

export function Topbar() {
  const [first, second] = site.phones;
  const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
  return (
    <div className="bg-ink text-sm text-white">
      <div className="wrap flex min-h-10 items-center justify-center gap-6 md:justify-between">
        <p className="flex items-center gap-2 !text-white">
          <Phone className="size-4 text-sky" aria-hidden="true" />
          <span>
            <a href={tel(first)} className="hover:underline">{first}</a>
            {" | "}
            <a href={tel(second)} className="hover:underline">{second}</a>
          </span>
        </p>
        <p className="hidden items-center gap-2 md:flex">
          <span>{site.topbar.hours}</span>
          <span aria-hidden="true" className="text-white/50">/</span>
          <span>{site.topbar.status}</span>
          <Clock className="ml-3 size-4 text-sky" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}
