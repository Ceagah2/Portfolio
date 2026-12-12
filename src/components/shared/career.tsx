import { career } from "@/lib/career";
import { tr } from "@/lib/portfolio";
import type { Locale } from "@/lib/i18n/catalog";
import { ExpandableContent } from "./editorial";

const projectHeadings = new Set([
  // Oceaning
  "KiosksFoods",
  "Método You",

  // WT2
  "Smart Houses",
  "Uma passagem curta",
  "A short experience",
  "Una etapa breve",

  // LKS
  "Posto7",
  "Rebranding",

  "Monetização",
  "Monetization",
  "Monetización",

  "Uma empresa que valorizava suas pessoas",
  "A company that valued its people",
  "Una empresa que valoraba a sus personas",

  "O encerramento de um ciclo",
  "The end of a chapter",
  "El cierre de una etapa",

  // Tecla T
  "De volta ao desenvolvimento web",
  "Returning to web development",
  "De vuelta al desarrollo web",

  "Trabalhando com código de outras equipes",
  "Working with code from other teams",
  "Trabajando con código de otros equipos",

  "Um processo de desenvolvimento mais estruturado",
  "A more structured development process",
  "Un proceso de desarrollo más estructurado",

  "O encerramento do contrato",
  "The end of the contract",
  "El fin del contrato",
]);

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
