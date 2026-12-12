import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("HTML estático, 404 e retorno pelo teclado", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL: "http://127.0.0.1:4173",
  });
  const page = await context.newPage();
  expect((await page.goto("/inexistente/"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Página não encontrada",
  );
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Voltar ao início" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveTitle("ceagah.dev | Fundação");
  await expect(page.locator("main h1")).toHaveText("ceagah.dev");
  await context.close();
});
for (const url of ["/", "/inexistente/"]) {
  test("acessibilidade " + url, async ({ page }, info) => {
    expect((await page.goto(url))?.status()).toBe(url === "/" ? 200 : 404);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator("h1")).toHaveCount(1);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      await page.screenshot({ path: info.outputPath(width + ".png") });
    }
  });
}
