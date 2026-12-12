import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, tr, url } from "@/lib/portfolio";
import type { Locale } from "@/lib/i18n/catalog";
export function ProjectGrid({ locale: l }: { locale: Locale }) {
  return (
    <div className="grid gap-6 md:grid-cols-3 mt-9">
      {projects.map((p) => (
        <article
          key={p.id}
          className="flex flex-col overflow-hidden rounded-2xl border border-border bg-muted/45"
        >
          <Image
            className="aspect-video w-full object-cover"
            src={"/images/" + p.id + ".webp"}
            alt={p.alt[l]}
            width={900}
            height={506}
          />
          <div className="flex grow flex-col p-6">
            <p className="font-mono text-sm text-primary">{p.tag}</p>
            <h3 className="mt-2 text-3xl font-bold tracking-tight">{p.name}</h3>
            <p className="mt-3 mb-5 text-muted-foreground">{p.summary[l]}</p>
            <a className="go mt-auto" href={url(l, "projects", p.id)}>
              {
                tr(
                  "Ver os bastidores",
                  "Behind the scenes",
                  "Entre bastidores",
                )[l]
              }
              <span className="sr-only"> · {p.name}</span>
              <ArrowUpRight size={18} aria-hidden />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
