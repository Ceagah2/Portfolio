import Image from "next/image";
import type { Locale } from "@/lib/i18n/catalog";
import type { Entry } from "@/lib/manifest";
import { projects, tr } from "@/lib/portfolio";
import { ProjectGrid } from "./projects";
import { Body } from "./body";
export function ProjectPage({
  locale: l,
  item,
}: {
  locale: Locale;
  item: Entry;
}) {
  if (!item.detail)
    return (
      <section>
        <h2 className="sr-only">
          {tr("Em desenvolvimento", "In development", "En desarrollo")[l]}
        </h2>
        <ProjectGrid locale={l} />
      </section>
    );
  const project = projects.find((p) => p.id === item.id)!;
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[2fr_3fr]">
      <aside className="lg:sticky lg:top-8">
        <Image
          className="rounded-2xl w-full"
          src={"/images/" + project.id + ".webp"}
          alt={project.alt[l]}
          width={900}
          height={506}
        />
        <p className="mt-5 text-primary font-mono">{project.tag}</p>
        <p>{tr("Em desenvolvimento", "In development", "En desarrollo")[l]}</p>
      </aside>
      <Body id={item.id} locale={l} />
    </div>
  );
}
