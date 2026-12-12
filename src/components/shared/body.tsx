import { readFile } from "node:fs/promises";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { Locale } from "@/lib/i18n/catalog";
import { createHeadingId } from "@/lib/writing";
import { tr } from "@/lib/portfolio";
import { ExpandableContent } from "./editorial";
// Only repository-owned MDX selected by the static manifest.
export async function Body({
  id,
  locale: l,
  article = false,
}: {
  id: string;
  locale: Locale;
  article?: boolean;
}) {
  const source = await readFile(
    process.cwd() + "/src/lib/content/" + id + "/" + l + ".mdx",
    "utf8",
  );
  return renderBody(source, l, article);
}
type TextNode = { type: string; value?: string; children?: TextNode[] };
function plain(node: TextNode): string {
  return node.type === "text"
    ? (node.value ?? "")
    : (node.children?.map(plain).join("") ?? "");
}
export async function renderBody(source: string, l: Locale, article: boolean) {
  const headings: { title: string; id: string }[] = [];
  const createId = createHeadingId();
  let minutes = 1;
  const { default: Content } = await evaluate(source, {
    ...runtime,
    rehypePlugins: [
      () => (tree) => {
        minutes = Math.max(
          1,
          Math.ceil(plain(tree).trim().split(/\s+/).length / 200),
        );
        for (const node of tree.children)
          if (node.type === "element" && node.tagName === "h2") {
            const title = plain(node).trim();
            const id = createId(title);
            headings.push({ id, title });
            node.properties.id = id;
            node.properties.tabIndex = -1;
          }
      },
    ],
  });
  const body = (
    <div className="prose">
      <Content
        components={{
          ExpandableContent,
          pre: (props) => <pre {...props} tabIndex={0} />,
        }}
      />
    </div>
  );
  if (!article) return <div className="project-story">{body}</div>;
  const label = tr("Neste texto", "On this page", "En este artículo")[l];
  return (
    <article className="grid gap-10 items-start md:grid-cols-[1fr_2fr]">
      <aside className="md:sticky md:top-8 border-t border-border pt-5">
        <p className="text-muted-foreground">
          {minutes} {tr("min de leitura", "min read", "min de lectura")[l]}
        </p>
        {headings.length > 0 && (
          <nav aria-label={label}>
            <h2 className="font-bold my-3">{label}</h2>
            {headings.map((h) => (
              <a
                key={h.id}
                className="block py-2 text-primary hover:underline"
                href={"#" + h.id}
              >
                {h.title}
              </a>
            ))}
          </nav>
        )}
      </aside>
      {body}
    </article>
  );
}
