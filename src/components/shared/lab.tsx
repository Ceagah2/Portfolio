"use client";
import { useState } from "react";
import type { labNotes } from "@/lib/lab";
import { tr } from "@/lib/portfolio";
import type { Locale } from "@/lib/i18n/catalog";
import { Button } from "@/components/ui/button";
import { LabLinks } from "./lab-links";
export function Lab({
  notes,
  locale: l,
}: {
  notes: ReturnType<typeof labNotes>;
  locale: Locale;
}) {
  const [filter, setFilter] = useState<string[]>([]);
  const topics = Array.from(new Set(notes.flatMap((n) => n.topics)));
  const results = notes.filter((n) =>
    filter.every((t) => n.topics.includes(t)),
  );
  const featured = results.find((n) => n.featured);
  return (
    <div>
      {topics.length > 1 && (
        <fieldset className="flex flex-wrap gap-3 my-7">
          <legend className="mb-4 font-bold">
            {tr("Combinar assuntos", "Combine topics", "Combinar temas")[l]}
          </legend>
          {topics.map((t) => (
            <Button
              key={t}
              aria-pressed={filter.includes(t)}
              variant={filter.includes(t) ? "default" : "outline"}
              onClick={() =>
                setFilter((old) =>
                  old.includes(t) ? old.filter((x) => x !== t) : [...old, t],
                )
              }
            >
              {t} ({notes.filter((n) => n.topics.includes(t)).length})
            </Button>
          ))}
          <button
            className="go cursor-pointer disabled:opacity-60"
            disabled={!filter.length}
            onClick={() => setFilter([])}
          >
            {tr("Limpar filtros", "Clear filters", "Borrar filtros")[l]}
          </button>
        </fieldset>
      )}
      <p role="status" className="mb-6 text-muted-foreground">
        {results.length
          ? tr("Resultados", "Results", "Resultados")[l] +
            " · " +
            results.length
          : tr(
              "Nenhuma nota encontrada.",
              "No notes found.",
              "No se encontraron notas.",
            )[l]}
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        {[featured, ...results.filter((n) => n !== featured)].map(
          (n) =>
            n && (
              <article
                className={
                  n === featured
                    ? "md:col-span-2 bg-muted p-7 rounded-2xl"
                    : "border-t border-border py-6"
                }
                key={n.id}
              >
                <p className="font-mono text-primary text-sm">
                  {n.topics.join(" + ")} · {n.status}
                </p>
                <h2 className="text-2xl font-bold mt-3 mb-4">{n.title}</h2>
                <p className="max-w-[65ch] text-muted-foreground">{n.body}</p>
                <LabLinks
                  locale={l}
                  title={n.title}
                  path={n.path}
                  url={n.url}
                />
              </article>
            ),
        )}
      </div>
    </div>
  );
}
