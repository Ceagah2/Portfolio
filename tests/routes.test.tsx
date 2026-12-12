import { expect, it } from "vitest";
import { localizedPath } from "@/lib/i18n/catalog";
it("usa o slug da tradução existente sem inventar destinos", () => {
  const paths = { "pt-br": "projetos/veylis", en: "projects/veylis" };
  expect(localizedPath("pt-br", paths)).toBe("/pt-br/projetos/veylis/");
  expect(localizedPath("en", paths)).toBe("/en/projects/veylis/");
  expect(localizedPath("es", paths)).toBeUndefined();
});
