import type { Entry } from "@/lib/manifest";
import type { Locale } from "@/lib/i18n/catalog";
import { manifest } from "@/lib/manifest";
import { tr } from "@/lib/portfolio";
import { writings } from "@/lib/writing";

import { Body } from "./body";
export function ArticleList({
  entries,
  locale: l,
}: {
  entries: Entry[];
  locale: Locale;
}) {
  if (!entries.length)
    return (
      <p>
        {
          tr(
            "Ainda não há publicações.",
            "No posts yet.",
            "Aún no hay publicaciones.",
          )[l]
        }
      </p>
    );
  return (
    <div>
      {entries.map((a, i) => (
        <article key={a.id} className="pair border-t border-border py-9">
          <p className="text-primary font-mono">
            {i === 0
              ? tr("Em destaque", "Featured", "Destacado")[l]
              : String(i + 1).padStart(2, "0")}
          </p>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{a.title}</h2>
            <p className="text-muted-foreground mt-4">{a.summary}</p>
            <a href={a.path} className="go mt-3">
              {tr("Ler texto", "Read post", "Leer artículo")[l]} →
              <span className="sr-only">{a.title}</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Writing({ locale: l, item }: { locale: Locale; item: Entry }) {
  if (!item.detail)
    return (
      <ArticleList
        locale={l}
        entries={manifest(l).filter(
          (e) => e.collection === "writing" && e.detail,
        )}
      />
    );
  const post = writings().find((p) => p.id === item.id)!;
  return (
    <>
      <p className="text-primary mb-8">
        {post.author} ·{" "}
        {post.published ? (
          <time dateTime={post.published}>{post.published}</time>
        ) : (
          tr("Em preparação", "In preparation", "En preparación")[l]
        )}
        {post.updated && (
          <>
            {" "}
            · {tr("Atualizado", "Updated", "Actualizado")[l]}{" "}
            <time dateTime={post.updated}>{post.updated}</time>
          </>
        )}
      </p>
      <Body id={item.id} locale={l} article />
    </>
  );
}
