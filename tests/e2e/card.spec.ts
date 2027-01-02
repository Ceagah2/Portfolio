import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";

test("cartão direto e seus destinos funcionam sem JavaScript", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  expect((await page.goto("/card/"))?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Carlos Ceagah",
  );
  await expect(page.locator("main img")).toHaveAttribute(
    "src",
    "/favicon-192.png",
  );
  await expect(
    page.getByRole("link", { name: "Explorar portfólio" }),
  ).toHaveAttribute("href", "/pt-br/");
  await expect(page.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/carlosceagah/",
  );
  await expect(page.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/Ceagah2",
  );
  await expect(
    page.getByRole("link", { name: "Entrar em contato" }),
  ).toHaveAttribute("href", "/pt-br/contato/");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Salvar contato" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("carlos-ceagah.vcf");
  const file = await download.path();
  expect(file).not.toBeNull();
  const vcard = await readFile(file!, "utf8");
  expect(vcard).toContain("FN:Carlos Ceagah");
  expect(vcard).toContain("URL:https://ceagah.dev/");
  expect(vcard).not.toMatch(/^(TEL|EMAIL)[;:]/m);
  await page.close();
});

test("cartão preserva o tema e alterna os idiomas", async ({ page }) => {
  await page.goto("/card/");
  await page.locator("header summary").last().click();
  await page.getByText("Escuro", { exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator("header summary").first().click();
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/card\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("link", { name: "Save contact" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Get in touch" }),
  ).toHaveAttribute("href", "/en/contact/");
  await page.locator("header summary").first().click();
  await page.getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es\/card\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(
    page.getByRole("link", { name: "Guardar contacto" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Ponte en contacto" }),
  ).toHaveAttribute("href", "/es/contacto/");
  await page.locator("header summary").first().click();
  await page.getByRole("link", { name: "Português" }).click();
  await expect(page).toHaveURL(/\/card\/$/);
});

for (const colorScheme of ["light", "dark"] as const) {
  test(
    "cartão responsivo e acessível · " + colorScheme,
    async ({ page }, info) => {
      await page.emulateMedia({ colorScheme });
      await page.goto("/card/");
      await page.keyboard.press("Tab");
      await expect(
        page.getByRole("link", { name: "Pular para o conteúdo" }),
      ).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.locator("main")).toBeFocused();
      for (const width of [320, 390, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual(
          [],
        );
        await page.screenshot({
          path: info.outputPath(colorScheme + "-" + width + ".png"),
          fullPage: true,
        });
      }
    },
  );
}

test("cartão não é anunciado nas páginas e não depende de menu", async ({
  page,
}) => {
  for (const path of ["/pt-br/", "/en/", "/es/", "/pt-br/contato/"]) {
    await page.goto(path);
    await expect(
      page.locator('a[href="/card/"], a[href$="/card/"]'),
    ).toHaveCount(0);
  }
});
