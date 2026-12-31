import { writings } from "./writing";
import { labEntries } from "./lab";
import { z } from "zod";
import { type Locale } from "./i18n/catalog";
import { navigation } from "./i18n/navigation";
import { projects, url, tr, type Collection } from "./portfolio";
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const text = z.string().trim().min(1);
export function validate<
  T extends { id: string; path: string; title: string; summary: string },
>(items: T[]) {
  const seen = new Set<string>();
  for (const item of items) {
    slug.parse(item.id);
    text.parse(item.title);
    text.parse(item.summary);
    item.path
      .split("/")
      .filter(Boolean)
      .forEach((part) => slug.parse(part));
    if (seen.has(item.id) || seen.has(item.path))
      throw Error("Duplicate route " + item.path);
    seen.add(item.id);
    seen.add(item.path);
  }
  return items;
}
export type Entry = {
  id: string;
  collection: Collection;
  title: string;
  summary: string;
  routes: Record<Locale, string>;
  path: string;
  detail: boolean;
};
export function manifest(l: Locale) {
  const n = navigation[l];
  function entry(
    collection: Collection,
    id: string,
    title: string,
    summary: string,
    slugs = tr("", "", ""),
  ): Entry {
    const link = (lang: Locale) => url(lang, collection, slugs[lang]);
    return {
      id,
      collection,
      title,
      summary,
      routes: tr(link("pt-br"), link("en"), link("es")),
      path: link(l),
      detail: Boolean(slugs[l]),
    };
  }
  const list = (k: Collection) => entry(k, k, n[k], n.notes[k]);
  return validate([
    list("projects"),
    ...projects.map((p) =>
      entry("projects", p.id, p.name, p.summary[l], tr(p.id, p.id, p.id)),
    ),
    list("career"),
    list("contact"),
    list("lab"),
    ...labEntries().flatMap(({ id, slug, title, body }) =>
      slug ? [entry("lab", id, title[l], body[l], tr(slug, slug, slug))] : [],
    ),
    list("writing"),
    ...writings().map((a) =>
      entry("writing", a.id, a.title[l], a.summary[l], a.slugs),
    ),
  ]);
}
