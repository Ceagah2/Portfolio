import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const [id, lang, theme, heading] of [
  ["en", "en", "Page theme", "Interface components"],
  ["es", "es", "Tema de la página", "Componentes de interfaz"],
  ["pt-br", "pt-BR", "Tema da página", "Componentes de interface"],
]) {
  test("idioma " + id, async ({ page }) => {
    await page.goto("/" + id + "/");
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("group", { name: theme })).toBeVisible();
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await expect(page.locator("link[hreflang]")).toHaveCount(4);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}
test("idioma salvo, URL explícita e Escape", async ({ page }) => {
  await page.goto("/pt-br/");
  const trigger = page.locator("header summary:visible").last();
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("ceagah.locale")))
    .toBe("en");
  await page.goto("/");
  await expect(page.getByRole("link", { name: "English" })).toContainText("✓");
  await page.goto("/es/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});
