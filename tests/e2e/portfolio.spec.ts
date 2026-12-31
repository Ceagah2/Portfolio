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
  "lab/homedroid",
  "lab/once-upon-a-nightmare",
  "lab/password-generator",
  "lab/raccoon-city-stories",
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
  await expect(articles).toHaveCount(6);
  await page.getByRole("button", { name: /Web/ }).click();
  await expect(articles).toHaveCount(2);
  await page.getByRole("button", { name: /Jogos/ }).click();
  await expect(page.getByRole("status")).toContainText("Nenhuma");
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(articles).toHaveCount(6);
});
test("da Home ao mesmo experimento nos três idiomas", async ({ page }) => {
  await page.goto("/pt-br/");
  await page.locator("#lab").getByRole("link").click();
  const card = page
    .getByRole("article")
    .filter({ hasText: "Password Generator" });
  const toolUrl = "https://password.ceagah.dev";
  await expect(
    card.getByRole("link", { name: /Experimentar/ }),
  ).toHaveAttribute("href", toolUrl);
  await card
    .getByRole("link", { name: /Conhecer o experimento/ })
    .press("Enter");

  for (const [locale, nextLanguage, action, heading] of [
    [
      "pt-br",
      "English",
      "Experimentar",
      "Cansei de procurar aquele código em Python.",
    ],
    [
      "en",
      "Español",
      "Try it",
      "I got tired of looking for that Python script.",
    ],
    [
      "es",
      null,
      "Probar herramienta",
      "Me cansé de buscar aquel código en Python.",
    ],
  ] as const) {
    const path = "/" + locale + "/lab/password-generator/";
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Password Generator",
    );
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      "https://ceagah.dev" + path,
    );
    const main = page.getByRole("main");
    const link = main.getByRole("link", {
      name: action + " · Password Generator",
      exact: true,
    });
    await expect(link).toHaveAttribute("href", toolUrl);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(
      main.getByRole("heading", { name: heading, exact: true }),
    ).toBeVisible();
    const details = main.locator("details");
    await expect(details).toHaveCount(2);
    await details.first().locator("summary").press("Space");
    await expect(details.first()).toHaveAttribute("open", "");
    if (nextLanguage) {
      await page.locator("header summary:visible").last().click();
      await page.getByRole("link", { name: nextLanguage }).click();
    }
  }
  await page.locator("main a").last().press("Enter");
  await expect(page).toHaveURL("/es/lab/");
});
for (const { slug, title, headings } of [
  {
    slug: "homedroid",
    title: "Home Lab v0",
    headings: {
      "pt-br": "Mais uma vez, a culpa é do YouTube.",
      en: "Once again, YouTube is to blame.",
      es: "Una vez más, la culpa es de YouTube.",
    },
  },
  {
    slug: "once-upon-a-nightmare",
    title: "Once Upon a Nightmare",
    headings: {
      "pt-br": "Preciso parar de assistir ao YouTube Shorts.",
      en: "I need to stop watching YouTube Shorts.",
      es: "Tengo que dejar de ver YouTube Shorts.",
    },
  },
  {
    slug: "raccoon-city-stories",
    title: "Resident Evil · Raccoon City Stories",
    headings: {
      "pt-br": "Aprendi a jogar antes mesmo de ter o jogo.",
      en: "I learned how to play before I even had the game.",
      es: "Aprendí a jugar antes de tener el juego.",
    },
  },
]) {
  test(
    "Lab abre " + title + " e preserva o experimento ao trocar de idioma",
    async ({ page }) => {
      await page.goto("/pt-br/lab/");
      const card = page.getByRole("article").filter({ hasText: title });
      await card
        .getByRole("link", { name: /Conhecer o experimento/ })
        .press("Enter");

      for (const [locale, nextLanguage] of [
        ["pt-br", "English"],
        ["en", "Español"],
        ["es", null],
      ] as const) {
        await expect(page).toHaveURL("/" + locale + "/lab/" + slug + "/");
        const main = page.getByRole("main");
        await expect(main.getByRole("heading", { level: 1 })).toHaveText(title);
        await expect(
          main.getByRole("heading", { name: headings[locale], exact: true }),
        ).toBeVisible();
        await expect(main.locator('a[href^="https://"]')).toHaveCount(0);
        const details = main.locator("details");
        await expect(details).toHaveCount(2);
        for (const detail of await details.all()) {
          await detail.locator("summary").press("Space");
          await expect(detail).toHaveAttribute("open", "");
        }
        if (nextLanguage) {
          await page.locator("header summary:visible").last().click();
          await page.getByRole("link", { name: nextLanguage }).click();
        }
      }
    },
  );
}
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
