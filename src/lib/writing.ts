import { tr } from "./portfolio";
import { visible, type State } from "./publication";
type Article = {
  id: string;
  slugs: ReturnType<typeof tr>;
  title: ReturnType<typeof tr>;
  summary: ReturnType<typeof tr>;
  author: string;
  state: State;
  published?: string;
  updated?: string;
};
const articles: Article[] = [
  {
    id: "job-search",
    title: tr(
      "Procurar o seu emprego também é um emprego",
      "Looking for a job is a job in itself",
      "Buscar trabajo también es un trabajo",
    ),

    slugs: tr("procurar-emprego", "looking-for-work", "buscar-trabajo"),
    state: "preview",
    author: "Carlos Henrique",
    summary: tr(
      "Por que comecei a preparar uma palestra para quem procura a primeira vaga e o que estou aprendendo nos ensaios.",
      "Why I started preparing a talk for first-time job seekers and what rehearsals are teaching me.",
      "Por qué empecé a preparar una charla para quienes buscan su primer empleo y qué aprendo en los ensayos.",
    ),
  },
];
export function writings() {
  const entries = visible(articles);
  for (const e of entries)
    if (!e.author.trim() || (e.state === "published" && !e.published))
      throw Error(e.id);
  return entries;
}
export function createHeadingId() {
  const ids = new Set(["top", "content"]);
  return (title: string) => {
    const base =
      title
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "section";
    let id = base;
    for (let i = 2; ids.has(id); i++) id = base + "-" + i;
    ids.add(id);
    return id;
  };
}
