import { career } from "@/lib/career";
import { tr } from "@/lib/portfolio";
import type { Locale } from "@/lib/i18n/catalog";
import { ExpandableContent } from "./editorial";

export function Career({ locale: l }: { locale: Locale }) {
  return (
    <div className="grid gap-12 items-start md:grid-cols-[2fr_3fr]">
      <div className="md:sticky md:top-8">
        <h2 className="font-bold text-3xl">
          {tr("Experiências", "Experience", "Experiencias")[l]}
        </h2>
        <nav
          aria-label={tr("Experiências", "Experience", "Experiencias")[l]}
          className="grid mt-6"
        >
          {career.map((e) => (
            <a
              className="go border-b border-border"
              href={"#" + e.id}
              key={e.id}
            >
              <span className="font-mono">{e.start}</span> · {e.company}
            </a>
          ))}
        </nav>
      </div>
      <ol className="border-l border-border ml-2">
        {career.map((e) => (
          <li
            key={e.id}
            className="relative pl-7 pb-16 last:pb-0 scroll-mt-8"
            id={e.id}
            tabIndex={-1}
          >
            <span
              aria-hidden
              className="absolute -left-2 top-1.5 size-4 rounded-full bg-primary ring-4 ring-muted"
            />
            <p className="font-mono text-primary">
              {e.start}
              {e.start !== e.end &&
                " — " + (e.end ?? tr("atual", "present", "actualidad")[l])}
            </p>
            <h2 className="font-bold tracking-tight text-4xl mt-2">
              {e.company}
            </h2>
            <p className="font-bold mt-1">{e.role[l]}</p>
            <p className="my-4 text-muted-foreground">{e.context[l]}</p>
            <ExpandableContent
              summary={
                tr("O que aprendi", "What I learned", "Lo que aprendí")[l] +
                " · " +
                e.company
              }
            >
              {e.lesson[l]}
            </ExpandableContent>
          </li>
        ))}
      </ol>
    </div>
  );
}
