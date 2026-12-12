import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("ícones estão disponíveis nas páginas e na exportação", async ({
  browser,
  request,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  const page = await context.newPage();
  for (const path of ["/", "/pt-br/", "/en/", "/es/", "/inexistente/"]) {
    await page.goto(path);
    await expect(
      page.locator('link[rel="icon"][href="/favicon.ico"]'),
    ).toHaveCount(1);
    for (const size of [16, 32, 48, 192, 512]) {
      await expect(
        page.locator(
          `link[rel="icon"][href="/favicon-${size}.png"][sizes="${size}x${size}"]`,
        ),
      ).toHaveCount(1);
    }
    await expect(
      page.locator(
        'link[rel="apple-touch-icon"][href="/apple-touch-icon.png"][sizes="180x180"]',
      ),
    ).toHaveCount(1);
  }
  for (const [path, type] of [
    ["/favicon.ico", "image/x-icon"],
    ...[16, 32, 48, 192, 512].map((size) => [
      `/favicon-${size}.png`,
      "image/png",
    ]),
    ["/apple-touch-icon.png", "image/png"],
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain(type);
  }
  await context.close();
});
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
  await expect(page).toHaveTitle("ceagah.dev — Além do Código");
  await expect(page.locator("main h1")).toContainText("Carlos");
  await expect(page.locator("main header img")).toBeVisible();
  await context.close();
});
for (const [locale, title] of [
  ["pt-br", "ceagah.dev — Além do Código"],
  ["en", "ceagah.dev — Beyond the Code"],
  ["es", "ceagah.dev — Más allá del código"],
]) {
  test(`404 retorna à Home no idioma escolhido: ${locale}`, async ({
    page,
  }) => {
    await page.addInitScript((selected) => {
      localStorage.setItem("ceagah.locale", selected);
    }, locale);
    expect((await page.goto("/inexistente/"))?.status()).toBe(404);
    await page.getByRole("link", { name: "Voltar ao início" }).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/$`));
    await expect(page).toHaveTitle(title);
  });
}
for (const url of ["/", "/pt-br/", "/inexistente/"]) {
  test("acessibilidade " + url, async ({ page }, info) => {
    if (url === "/")
      await page.addInitScript(() =>
        localStorage.setItem("ceagah.locale", "pt-br"),
      );
    expect((await page.goto(url))?.status()).toBe(
      url === "/inexistente/" ? 404 : 200,
    );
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
for (const colorScheme of ["dark", "light"] as const) {
  test("componentes e mídia " + colorScheme, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    const assets: string[] = [];
    page.on("request", (req) => {
      if (req.url().includes("/images/hero-")) assets.push(req.url());
    });
    await page.goto("/pt-br/");
    await expect(page.locator("main header img")).toHaveJSProperty(
      "complete",
      true,
    );
    expect(
      await page
        .locator("main header img")
        .evaluate((i) => (i as HTMLImageElement).naturalWidth),
    ).toBeGreaterThan(0);
    expect(assets).toHaveLength(1);
    expect(assets[0]).toContain("hero-" + colorScheme);
    expect(
      await page
        .locator("html")
        .evaluate((el) => getComputedStyle(el).scrollBehavior),
    ).toBe("auto");
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Pular para o conteúdo" }),
    ).toBeFocused();
    await page.getByRole("radio", { name: "Sistema" }).focus();
    await page.keyboard.press("Tab");
    await expect(page.locator("header summary:visible").last()).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Ver projetos" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#projects")).toBeFocused();
    await page.locator("main summary").first().focus();
    await page.keyboard.press("Space");
    await expect(page.locator("main details").first()).toHaveAttribute(
      "open",
      "",
    );
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      await page.screenshot({
        path: info.outputPath(colorScheme + "-" + width + ".png"),
        fullPage: true,
      });
    }
  });
}
test("escolha manual, recarga e retorno ao sistema", async ({ page }) => {
  const images: string[] = [];
  page.on("request", (req) => {
    if (req.url().includes("/images/hero-")) images.push(req.url());
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/pt-br/");
  const art = async (value: string) => {
    await expect
      .poll(() =>
        page
          .locator("main header img")
          .evaluate((e) => (e as HTMLImageElement).currentSrc),
      )
      .toContain("hero-" + value);
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      value === "light" ? "rgb(252, 250, 255)" : "rgb(13, 11, 20)",
    );
  };
  await art("dark");
  await page.getByText("Claro", { exact: true }).click();
  await art("light");
  images.length = 0;
  await page.reload();
  await expect(page.getByRole("radio", { name: "Claro" })).toBeChecked();
  await art("light");
  expect(images.filter((i) => i.includes("hero-dark"))).toEqual([]);
  await page.getByRole("radio", { name: "Claro" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Escuro" })).toBeChecked();
  await page.emulateMedia({ colorScheme: "light" });
  await art("dark");
  await page.keyboard.press("ArrowRight");
  await art("light");
  await page.emulateMedia({ colorScheme: "dark" });
  await art("dark");
});
test("funciona com armazenamento bloqueado", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw Error("blocked");
      },
    }),
  );
  await page.goto("/pt-br/");
  await page.getByText("Escuro", { exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
