import { previewEnabled } from "@/lib/publication";

import type { Locale } from "@/lib/i18n/catalog";
import type { Entry } from "@/lib/manifest";
import { tr } from "@/lib/portfolio";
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
  return previewEnabled ? <Body id={item.id} locale={l} /> : null;
}
