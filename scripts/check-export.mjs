import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { strict as assert } from "node:assert";
const preview = process.argv.includes("--preview");
const files = await readdir("out", { recursive: true, withFileTypes: true });
const publishedLabDetails = {
  homedroid: "Home Lab v0",
  "password-generator": "Password Generator",
  "once-upon-a-nightmare": "Once Upon a Nightmare",
  "raccoon-city-stories": "Resident Evil · Raccoon City Stories",
};
const labNoteTitles = {
  "pt-br": ["Uma ilustração por vez", "Até onde dá para ir com Tab?"],
  en: ["One illustration at a time", "How far can Tab take you?"],
  es: ["Una ilustración a la vez", "¿Hasta dónde se llega con Tab?"],
};
const forbidden = preview
  ? []
  : [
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
const labListings = new Set();
const cardPages = new Set([
  "out/card/index.html",
  "out/pt-br/card/index.html",
  "out/en/card/index.html",
  "out/es/card/index.html",
]);
const vcard = await readFile("out/carlos-ceagah.vcf", "utf8");
assert.match(vcard, /^BEGIN:VCARD\r?\nVERSION:3\.0\r?\n/);
assert.match(vcard, /^FN:Carlos Ceagah\r?$/m);
assert.match(vcard, /^URL:https:\/\/ceagah\.dev\/\r?$/m);
assert.match(vcard, /END:VCARD\r?\n$/);
assert.doesNotMatch(vcard, /^(TEL|EMAIL)[;:]/m);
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
  if (entry.name !== "index.html") continue;
  const html = bytes.toString();
  const isCard = cardPages.delete(path);
  if (isCard) {
    assert.match(html, /name="robots" content="noindex, nofollow"/, path);
    assert.match(html, /href="\/carlos-ceagah\.vcf" download/, path);
    assert.match(html, /src="\/favicon-192\.png"/, path);
  } else {
    assert.doesNotMatch(
      html,
      /<a [^>]*href="\/(?:pt-br\/|en\/|es\/)?card\/?"/,
      "Cartão exposto na navegação: " + path,
    );
  }
  if (!isCard && !/^out\/(en|pt-br|es)\//.test(path)) continue;
  pages++;
  assert.match(html, /name="robots" content="noindex/, path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  if (careerPages.delete(path)) {
    assert.match(html, /href="#wepedal"/, path);
    assert.match(html, /id="wepedal"/, path);
  }
  const labListing = /^out\/(en|pt-br|es)\/lab\/index\.html$/.exec(path);
  if (labListing) {
    const locale = labListing[1];
    labListings.add(locale);
    assert.equal(html.match(/<article\b/g)?.length, 6, path);
    for (const slug of Object.keys(publishedLabDetails)) {
      const href = "/" + locale + "/lab/" + slug + "/";
      assert(html.includes('href="' + href + '"'), path + " → " + href);
    }
    for (const title of labNoteTitles[locale])
      assert(html.includes(title), path + " → " + title);
  }
  const labDetail = /^out\/(en|pt-br|es)\/lab\/([^/]+)\/index\.html$/.exec(
    path,
  );
  if (labDetail && Object.hasOwn(publishedLabDetails, labDetail[2])) {
    labDetails.add(path);
    assert.equal(
      html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1],
      publishedLabDetails[labDetail[2]],
      path,
    );
  }
  if (labDetail?.[2] === "password-generator") {
    assert.match(html, /href="https:\/\/password\.ceagah\.dev"/, path);
    assert.equal(
      html.match(/<main\b[\s\S]*?<\/main>/)?.[0].match(/<details\b/g)?.length,
      2,
      path,
    );
  }
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) {
    const route = href.split("#")[0];
    if (isCard && route === "/carlos-ceagah.vcf") continue;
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
assert.equal(cardPages.size, 0, "Cartões estáticos ausentes");
assert.equal(labListings.size, 3, "Catálogos do Lab ausentes");
assert.equal(
  labDetails.size,
  3 * Object.keys(publishedLabDetails).length,
  "Detalhes publicados do Lab ausentes",
);
assert.equal(careerPages.size, 0, "Páginas da Trajetória ausentes");
console.log(pages + " páginas localizadas verificadas.");
