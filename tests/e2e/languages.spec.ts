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
  await expect(page).toHaveURL(/\/en\/$/);
  await page.goto("/es/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});
for (const [browserLocale, expected] of [
  ["en-US", "en"],
  ["es-MX", "es"],
  ["pt-PT", "pt-br"],
  ["fr-FR", "pt-br"],
]) {
  test("acesso direto " + browserLocale, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, locale: browserLocale });
    await page.goto("/?utm_source=cv#projects");
    await expect(page).toHaveURL(
      new URL("/" + expected + "/?utm_source=cv#projects", baseURL).href,
    );
    await expect(page.locator("main h1")).toHaveText("ceagah.dev");
    await page.close();
  });
}
test("sem JavaScript a raiz já contém a Home", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto("/");
  await expect(page.locator("#projects")).toBeVisible();
  await expect(page.getByRole("banner")).toBeVisible();
  await page.close();
});
test("escolha manual prevalece após link externo e armazenamento indisponível não bloqueia a Home", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "languages", { value: ["es-AR"] }),
  );
  await page.goto("/en/");
  await page.evaluate(() => localStorage.setItem("ceagah.locale", "pt-br"));
  await page.goto("/es/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await page.goto("/");
  await expect(page).toHaveURL(/\/pt-br\/$/);
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw Error("blocked");
      },
    }),
  );
  await page.goto("/");
  await expect(page).toHaveURL(/\/es\/$/);
});
