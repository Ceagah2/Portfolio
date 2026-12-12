import sharp from "sharp";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join } from "node:path";
const root = process.argv[2];
if (!root) throw Error("Informe a pasta extraída do pacote ceagah-assets-v1");
const sources = [
  "art/character-reference-v1.0",
  "art/closing-dark-light",
  "cards/ascension",
  "cards/ceagah",
  "cards/veylis",
];
for (const theme of ["dark", "light"]) {
  sources.push("parallax/" + theme + "/master");
  for (const part of ["hero", "lab", "career", "writings"])
    sources.push("art/" + part + "-" + theme + "-v1.0");
}
const catalog = [];
await mkdir("public/images", { recursive: true });
for (const name of sources) {
  const file = name + ".png",
    buffer = await readFile(join(root, file));
  const { width, height } = await sharp(buffer).metadata();
  const entry = {
    file,
    width,
    height,
    sha256: createHash("sha256").update(buffer).digest("hex"),
    outputs: [],
  };
  if (name.startsWith("art/hero-")) {
    for (const w of [640, 1200]) {
      for (const fmt of ["webp", "avif"]) {
        const path =
          "public/images/" +
          name.split("/")[1].replace("-v1.0", "") +
          "-" +
          w +
          "." +
          fmt;
        const info = await sharp(buffer)
          .resize(w)
          .toFormat(fmt, { quality: fmt === "webp" ? 82 : 60 })
          .toFile(path);
        entry.outputs.push({
          path,
          width: info.width,
          height: info.height,
          bytes: info.size,
        });
      }
    }
  }
  if (name === "art/closing-dark-light") {
    for (const theme of ["dark", "light"]) {
      const path = "public/images/closing-" + theme + ".webp";
      const crop = Math.floor(height / 2) - 6;
      const info = await sharp(buffer)
        .extract({
          left: 0,
          width,
          top: theme === "dark" ? 0 : height - crop,
          height: crop,
        })
        .resize(1440)
        .webp({ quality: 81 })
        .toFile(path);
      entry.outputs.push({
        path,
        width: info.width,
        height: info.height,
        bytes: info.size,
      });
    }
  }
  if (/^cards\/|^art\/(career|lab|writings)-/.test(name)) {
    const id = name.split("/")[1].replace("-v1.0", "");
    const path = "public/images/" + id + ".webp";
    const info = await sharp(buffer)
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 81 })
      .toFile(path);
    entry.outputs.push({
      path,
      width: info.width,
      height: info.height,
      bytes: info.size,
    });
  }
  catalog.push(entry);
}
await writeFile("docs/assets.json", JSON.stringify(catalog, null, 2) + "\n");
