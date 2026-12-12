import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const [locale, menu, skip] of [
  ["pt-br", "Menu", "Pular para o conteúdo"],
  ["en", "Menu", "Skip to content"],
  ["es", "Menú", "Saltar al contenido"],
]) {
  test("menu e rodapé " + locale, async ({ page }, info) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/" + locale + "/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: skip })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
    const trigger = page.locator("header nav summary");
    await expect(trigger).toHaveText(menu);
    await trigger.focus();
    await page.keyboard.press("Space");
    const links = page.locator("header nav:visible a");
    await expect(links).toHaveCount(5);
    await page.keyboard.press("Tab");
    await expect(links.first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(links.first()).toBeHidden();
    await trigger.click();
    await page.locator("#top").scrollIntoViewIfNeeded();
    await page.screenshot({ path: info.outputPath("menu-" + locale + ".png") });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await links.nth(2).click();
    await expect(page).toHaveURL(/#lab$/);
    await expect(page.locator("#lab")).toBeFocused();
    await expect(trigger.locator("..")).not.toHaveAttribute("open", "");
    await page.locator('footer a[href="#top"]').click();
    await expect(page.locator("#top")).toBeFocused();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(trigger).toBeHidden();
    await expect(links).toHaveCount(5);
    for (const link of await links.all()) {
      const hash = await link.getAttribute("href");
      await expect(page.locator(hash!)).toHaveCount(1);
    }
    await expect(page.locator("footer nav a")).toHaveCount(5);
    await page.locator("footer a").first().click();
    await expect(page).toHaveURL(new RegExp("/" + locale + "/$"));
  });
}
test("a troca de idioma mantém a seção e o tema", async ({ page }) => {
  await page.goto("/pt-br/#career");
  await page.getByText("Escuro", { exact: true }).click();
  await page.locator("header summary:visible").last().click();
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/#career$/);
  await expect(page.locator("#career h2")).toHaveText("Career");
  await expect(page.getByRole("radio", { name: "Dark" })).toBeChecked();
});
