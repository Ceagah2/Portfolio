import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { LabLinks } from "@/components/shared/lab-links";
import { renderBody } from "@/components/shared/body";
import { labNotes } from "@/lib/lab";
import { manifest } from "@/lib/manifest";

it("usa o mesmo caminho no catálogo e no manifesto", () => {
  const note = labNotes("pt-br").find(({ id }) => id === "password-generator");
  const entry = manifest("pt-br").find(({ id }) => id === "password-generator");
  expect(note?.path).toBe("/pt-br/lab/password-generator/");
  expect(note?.url).toBe("https://password.ceagah.dev");
  expect(entry).toMatchObject({
    collection: "lab",
    detail: true,
    path: note?.path,
    summary: note?.body,
    routes: {
      "pt-br": note?.path,
      en: "/en/lab/password-generator/",
      es: "/es/lab/password-generator/",
    },
  });
});

it("exibe as ações externas separadamente conforme a configuração", () => {
  const props = { locale: "en", title: "Fixture" } as const;
  const view = render(<LabLinks {...props} />);
  expect(screen.queryAllByRole("link")).toHaveLength(0);

  view.rerender(<LabLinks {...props} url="https://example.test/tool" />);
  const toolLink = screen.getByRole("link", { name: /Try it/ });
  expect(toolLink.getAttribute("href")).toBe("https://example.test/tool");
  expect(toolLink.getAttribute("target")).toBe("_blank");
  expect(toolLink.getAttribute("rel")).toBe("noopener noreferrer");
  expect(screen.queryByRole("link", { name: /View repository/ })).toBeNull();

  view.rerender(
    <LabLinks {...props} repositoryUrl="https://example.test/repo" />,
  );
  expect(
    screen.getByRole("link", { name: /View repository/ }).getAttribute("href"),
  ).toBe("https://example.test/repo");
  expect(screen.queryByRole("link", { name: /Try it/ })).toBeNull();
});

it("renderiza narrativa e conteúdo expansível no modo de detalhe", async () => {
  const source = [
    "## Narrativa de teste",
    "",
    '<ExpandableContent summary="Detalhes de teste">',
    "",
    "Parágrafo **MDX**.",
    "",
    "</ExpandableContent>",
  ].join("\n");
  const { container } = render(await renderBody(source, "pt-br", false));
  expect(
    screen.getByRole("heading", { name: "Narrativa de teste" }),
  ).toBeTruthy();
  expect(container.querySelector("details summary")?.textContent).toBe(
    "Detalhes de teste",
  );
  expect(container.querySelector("details p strong")?.textContent).toBe("MDX");
});
