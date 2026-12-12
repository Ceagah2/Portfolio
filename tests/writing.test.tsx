import { it, expect } from "vitest";
import { render } from "@testing-library/react";
import { ArticleList } from "@/components/shared/writing";
import { renderBody } from "@/components/shared/body";
import { manifest } from "@/lib/manifest";
it.each([0, 1, 3])("lista %i textos sem duplicar o destaque", (size) => {
  const entries = manifest("en").slice(0, size);
  const view = render(<ArticleList locale="en" entries={entries} />);
  expect(view.container.querySelectorAll("article")).toHaveLength(size);
  if (!size) expect(view.container.textContent).toContain("No posts");
});
it("desambigua títulos, ignora código no índice e permite focar linhas longas", async () => {
  const source = [
    "## **Início**",
    "## Início",
    "```md",
    "## Exemplo",
    "a".repeat(500),
    "```",
    "## Inicio-2",
    "## Top",
  ].join("\n");
  const { container } = render(await renderBody(source, "pt-br", true));
  expect(
    Array.from(container.querySelectorAll("nav a"), (a) =>
      a.getAttribute("href"),
    ),
  ).toEqual(["#inicio", "#inicio-2", "#inicio-2-2", "#top-2"]);
  expect(container.querySelector("pre")?.tabIndex).toBe(0);
  expect(container.querySelector("pre code")?.textContent).toContain(
    "a".repeat(500),
  );
});
