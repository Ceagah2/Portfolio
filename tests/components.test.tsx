import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Button } from "@/components/ui/button";
import { HeroArt } from "@/components/shared/hero-art";
afterEach(cleanup);
it("não submete formulários por padrão", () => {
  render(<Button disabled>Salvar</Button>);
  const button = screen.getByRole("button") as HTMLButtonElement;
  expect(button.type).toBe("button");
  expect(button.disabled).toBe(true);
});
it("preserva o link e evita controles aninhados", () => {
  render(
    <Button asChild>
      <a href="#lab">Lab</a>
    </Button>,
  );
  expect(screen.queryByRole("button")).toBeNull();
  expect(screen.getByRole("link").getAttribute("href")).toBe("#lab");
});
it.each(["dark", "light"] as const)(
  "fixa a arte em %s independentemente do sistema",
  (theme) => {
    const { container } = render(<HeroArt alt="Estúdio" theme={theme} />);
    expect(container.querySelector("[media]")).toBeNull();
    expect(screen.getByRole("img").getAttribute("src")).toContain(
      "hero-" + theme,
    );
  },
);
