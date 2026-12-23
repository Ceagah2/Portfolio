import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { strict as assert } from "node:assert";
const preview = process.argv.includes("--preview");
const files = await readdir("out", { recursive: true, withFileTypes: true });
const forbidden = preview
  ? []
  : [
      "Raccoon City Stories",
      "IntellTech",
      "WePedal",
      "Levei dois meses",
      "Às vezes, reler",
      "procurar-emprego",
      "looking-for-work",
      "buscar-trabajo",
    ];
const marker = process.env.TEST_DRAFT;
if (marker) forbidden.push(marker);
let pages = 0;
let previewCareerFound = false;
for (const entry of files) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  const bytes = await readFile(path);
  if (preview && bytes.includes("WePedal")) previewCareerFound = true;
  for (const term of forbidden)
    assert(!bytes.includes(term), "Conteúdo restrito em " + path);
  if (entry.name !== "index.html" || !/^out\/(en|pt-br|es)\//.test(path))
    continue;
  pages++;
  const html = bytes.toString();
  assert.match(html, /name="robots" content="noindex/, path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) {
    const route = href.split("#")[0];
    assert(
      files.some(
        (e) =>
          e.name === "index.html" &&
          e.parentPath === join("out", route).replace(/\/$/, ""),
      ),
      path + " → " + href,
    );
  }
}
assert(pages >= 21);
if (preview) assert(previewCareerFound, "Trajetória ausente da prévia");
console.log(pages + " páginas localizadas verificadas.");
