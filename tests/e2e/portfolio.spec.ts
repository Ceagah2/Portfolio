import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("da vitrine à mesma página traduzida", async ({ page }) => {
  await page.goto("/pt-br/");
  await expect(page.locator("main > section")).toHaveCount(6);
  await page
    .getByRole("link", { name: /Ver os bastidores.*Ascension/ })
    .click();
  await expect(page).toHaveURL(/projetos\/ascension\/$/);
  await expect(page.locator("main")).toContainText("perder um dia");
  const stackDetails = page.locator("main details").filter({
    has: page.getByText("Por que essa stack?", { exact: true }),
  });
  await stackDetails.locator("summary").press("Space");
  await expect(stackDetails).toHaveAttribute("open", "");
  await page.locator("header summary:visible").last().click();
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/en\/projects\/ascension\/$/);
  await expect(page.locator("h1")).toHaveText("Ascension");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    "https://ceagah.dev/en/projects/ascension/",
  );
  await page.goBack();
  await expect(page.locator("h1")).toHaveText("Ascension");
});
for (const path of [
  "escritos/procurar-emprego",
  "projetos",
  "projetos/veylis",
  "projetos/ascension",
  "projetos/ceagah",
  "trajetoria",
  "lab",
  "escritos",
]) {
  test("exportação e acessibilidade " + path, async ({ page }, info) => {
    await page.setViewportSize({ width: 320, height: 750 });
    expect((await page.goto("/pt-br/" + path + "/"))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("link[hreflang]")).toHaveCount(4);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    for (const width of [320, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      await page.screenshot({
        path: info.outputPath(width + ".png"),
        fullPage: true,
      });
    }
  });
}
test("atalhos seguem a ordem da linha do tempo", async ({ page }) => {
  await page.goto("/pt-br/trajetoria/");
  const links = page.locator("main nav a");
  const items = page.locator("main ol li");
  await expect(links).toHaveCount(8);
  for (let i = 0; i < 3; i++) {
    await expect(links.nth(i)).toHaveAttribute(
      "href",
      "#" + (await items.nth(i).getAttribute("id")),
    );
    await links.nth(i).click();
    await expect(items.nth(i)).toBeFocused();
  }
});
test("Lab combina assuntos e recupera a lista vazia", async ({ page }) => {
  await page.goto("/pt-br/lab/");
  const articles = page.locator("main article");
  await expect(articles).toHaveCount(3);
  await page.getByRole("button", { name: /Web/ }).click();
  await expect(articles).toHaveCount(1);
  await page.getByRole("button", { name: /Jogos/ }).click();
  await expect(page.getByRole("status")).toContainText("Nenhuma");
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(articles).toHaveCount(3);
});
test("artigo único, índice, tradução e retorno", async ({ page }) => {
  await page.goto("/pt-br/escritos/");
  await expect(page.locator("main article")).toHaveCount(1);
  await page.getByRole("link", { name: /Ler texto/ }).click();
  await expect(page.locator("main article")).toContainText("min de leitura");
  await page.locator("main nav a").last().click();
  await expect(page.locator("main .prose h2").last()).toBeInViewport();
  await page.locator("header summary:visible").last().click();
  await page.getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/es\/escritos\/buscar-trabajo\/$/);
  await page.locator("main a").last().click();
  await expect(page).toHaveURL(/es\/escritos\/$/);
});
