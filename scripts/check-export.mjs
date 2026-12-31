import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { strict as assert } from "node:assert";
const preview = process.argv.includes("--preview");
const files = await readdir("out", { recursive: true, withFileTypes: true });
const previewExperiments = {
  "once-upon-a-nightmare": "Once Upon a Nightmare",
  "raccoon-city-stories": "Resident Evil · Raccoon City Stories",
};
const forbidden = preview
  ? []
  : [
      "Raccoon City Stories",
      ...Object.values(previewExperiments),
      "IntellTech",
      "Levei dois meses",
      "Às vezes, reler",
      "procurar-emprego",
      "looking-for-work",
      "buscar-trabajo",
    ];
const marker = process.env.TEST_DRAFT;
if (marker) forbidden.push(marker);
let pages = 0;
const labDetails = new Set();
const homeLabLocales = new Set();
const previewDetails = new Set();
const careerPages = new Set([
  "out/pt-br/trajetoria/index.html",
  "out/en/career/index.html",
  "out/es/trayectoria/index.html",
]);
for (const entry of files) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name).replaceAll("\\", "/");
  const bytes = await readFile(path);
  for (const term of forbidden)
    assert(!bytes.includes(term), "Conteúdo restrito em " + path);
  if (entry.name !== "index.html" || !/^out\/(en|pt-br|es)\//.test(path))
    continue;
  pages++;
  const html = bytes.toString();
  assert.match(html, /name="robots" content="noindex/, path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  if (careerPages.delete(path)) {
    assert.match(html, /href="#wepedal"/, path);
    assert.match(html, /id="wepedal"/, path);
  }
  if (path === "out/pt-br/lab/index.html")
    assert.equal(html.includes("Raccoon City Stories"), preview, path);
  const labListing = /^out\/(en|pt-br|es)\/lab\/index\.html$/.exec(path);
  if (labListing) {
    assert(
      html.includes('href="/' + labListing[1] + '/lab/homedroid/"'),
      "Link do Home Lab v0 ausente em " + path,
    );
  }
  const homeLabDetail =
    /^out\/(en|pt-br|es)\/lab\/homedroid\/index\.html$/.exec(path);
  if (homeLabDetail) {
    homeLabLocales.add(homeLabDetail[1]);
    assert.match(html, /<h1[^>]*>Home Lab v0<\/h1>/, path);
  }
  const labDetail =
    /^out\/(en|pt-br|es)\/lab\/password-generator\/index\.html$/.exec(path);
  if (labDetail) {
    labDetails.add(labDetail[1]);
    assert.match(html, /<h1[^>]*>Password Generator<\/h1>/, path);
    assert.match(html, /href="https:\/\/password\.ceagah\.dev"/, path);
    assert.equal(
      html.match(/<main\b[\s\S]*?<\/main>/)?.[0].match(/<details\b/g)?.length,
      2,
      path,
    );
  }
  for (const [slug, title] of Object.entries(previewExperiments)) {
    if (!path.endsWith("/lab/" + slug + "/index.html")) continue;
    previewDetails.add(path);
    assert.match(html, new RegExp("<h1[^>]*>" + title + "</h1>"), path);
  }
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) {
    const route = href.split("#")[0];
    assert(
      files.some(
        (e) =>
          e.name === "index.html" &&
          e.parentPath === join("out", route).replace(/[\\/]$/, ""),
      ),
      path + " → " + href,
    );
  }
}
assert(pages >= 21);
assert.equal(labDetails.size, 3, "Detalhes do Password Generator ausentes");
assert.equal(homeLabLocales.size, 3, "Detalhes do Home Lab v0 ausentes");
assert.equal(
  previewDetails.size,
  preview ? 3 * Object.keys(previewExperiments).length : 0,
  "Exportação dos experimentos em prévia",
);
assert.equal(careerPages.size, 0, "Páginas da Trajetória ausentes");
console.log(pages + " páginas localizadas verificadas.");
