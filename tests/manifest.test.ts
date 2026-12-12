import { it, expect } from "vitest";
import { manifest, validate } from "@/lib/manifest";
it("rejeita caminhos repetidos e resolve equivalências pelo mesmo registro", () => {
  const [index, first] = manifest("pt-br");
  expect(first.routes.es).toBe("/es/proyectos/veylis/");
  expect(() => validate([index, { ...first, path: index.path }])).toThrow(
    "Duplicate",
  );
});
import { visible } from "@/lib/publication";
it("separa prévias de material privado e publicado", () => {
  const entries = [
    { state: "draft", title: "private-note-sentinel" },
    { state: "preview" },
    { state: "published" },
  ] as const;
  expect(visible([...entries], true)).toEqual(entries.slice(1));
  expect(visible([...entries], false)).toEqual(entries.slice(2));
});
