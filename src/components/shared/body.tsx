import { readFile } from "node:fs/promises";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { Locale } from "@/lib/i18n/catalog";
import { ExpandableContent } from "./editorial";
// Only repository-owned MDX selected by the static manifest.
export async function Body({ id, locale }: { id: string; locale: Locale }) {
  const source = await readFile(
    process.cwd() + "/src/lib/content/" + id + "/" + locale + ".mdx",
    "utf8",
  );
  const { default: Content } = await evaluate(source, runtime);
  return (
    <div className="prose">
      <Content components={{ ExpandableContent }} />
    </div>
  );
}
