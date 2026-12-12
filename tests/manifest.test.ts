import { it, expect } from "vitest";
import { manifest, validate } from "@/lib/manifest";
it("rejeita caminhos repetidos e resolve equivalências pelo mesmo registro", () => {
  const [index, first] = manifest("pt-br");
  expect(first.routes.es).toBe("/es/proyectos/veylis/");
  expect(() => validate([index, { ...first, path: index.path }])).toThrow(
    "Duplicate",
  );
});
