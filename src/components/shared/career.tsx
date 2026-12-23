import { career } from "@/lib/career";
import { previewEnabled } from "@/lib/publication";
import { tr } from "@/lib/portfolio";
import type { Locale } from "@/lib/i18n/catalog";
import { ExpandableContent } from "./editorial";
import { projectHeadings } from "./headings";

function splitParagraphs(content: string): string[] {
  return content
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function CareerText({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4 text-muted-foreground leading-relaxed">
      {paragraphs.map((paragraph, index) =>
        projectHeadings.has(paragraph) ? (
          <h3
            key={index}
            className="pt-3 text-xl font-bold tracking-tight text-foreground"
          >
            {paragraph}
          </h3>
        ) : (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ),
      )}
    </div>
  );
}

export function Career({ locale: l }: { locale: Locale }) {
  if (!previewEnabled)
    return (
      <p>
        {
          tr(
            "A trajetória está em preparação.",
            "The career timeline is being prepared.",
            "La trayectoria está en preparación.",
          )[l]
        }
      </p>
    );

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
              <span className="font-mono">{e.start}</span>
              {" · "}
              {e.company}
            </a>
          ))}
        </nav>
      </div>

      <ol className="border-l border-border ml-2">
        {career.map((e) => {
          const [intro, ...details] = splitParagraphs(e.context[l]);
          const lessons = splitParagraphs(e.lesson[l]);

          return (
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

              <h2 className="font-bold tracking-tight text-3xl mt-2 md:text-4xl">
                {e.company}
              </h2>

              <p className="font-bold mt-1">{e.role[l]}</p>

              {intro && (
                <p className="my-4 text-muted-foreground leading-relaxed">
                  {intro}
                </p>
              )}

              {details.length > 0 && (
                <ExpandableContent
                  summary={
                    tr(
                      "Conheça essa experiência",
                      "Explore this experience",
                      "Conoce esta experiencia",
                    )[l]
                  }
                >
                  <CareerText paragraphs={details} />
                </ExpandableContent>
              )}

              <ExpandableContent
                summary={
                  tr("O que aprendi", "What I learned", "Lo que aprendí")[l]
                }
              >
                <CareerText paragraphs={lessons} />
              </ExpandableContent>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
