import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const endpoint = "https://api.web3forms.com/submit";
const mock = `
const onload=new URL(document.currentScript.src).searchParams.get("onload")
window.hcaptcha={
 render(el,options){
 el.dataset.theme=options.theme
 el.dataset.sitekey=options.sitekey
 for(const [name,callback] of [["Solve",options.callback],["Expire",options["expired-callback"]],["Fail",options["error-callback"]]]){
 const button=document.createElement("button")
 button.textContent=name
 button.type="button"
 button.onclick=()=>callback("mock")
 el.appendChild(button)
 }
 return "widget"
 },
 getResponse:()=>"verified",
 getRespKey:()=>"mock",
 reset(){},remove(){}
}
window[onload]()
`;
test.beforeEach(async ({ page }) => {
  await page.route(endpoint, (route) => route.abort());
  await page.route("https://**.hcaptcha.com/**", (route) =>
    route.fulfill({ contentType: "application/javascript", body: mock }),
  );
});
async function fill(page: Page) {
  await page.goto("/pt-br/contato/");
  await page.locator("#name").fill("Carlos");
  await page.locator("#email").fill("dev@example.org");
  await page.locator("#message").fill("Teste local");
}
const submit = (page: Page) => page.locator('button[type="submit"]');
async function solve(page: Page) {
  await page
    .getByRole("button", { name: /Iniciar verificação|Repetir verificação/ })
    .click();
  await page.getByText("Solve", { exact: true }).click();
}
test("validação, expiração, bloqueio e recuperação", async ({ page }) => {
  await page.goto("/pt-br/");
  await page.locator("#contact a").first().click();
  await expect(page).toHaveURL(/pt-br\/contato\/$/);
  await submit(page).click();
  await expect(page.locator("#name")).toBeFocused();
  await expect(page.locator('[aria-invalid="true"]')).toHaveCount(3);
  await expect(page.locator("#email")).toHaveAccessibleDescription(
    "Informe um e-mail válido.",
  );
  await fill(page);
  await submit(page).click();
  await expect(page.getByRole("status")).toContainText("Conclua");
  await solve(page);
  await page.getByText("Expire", { exact: true }).click();
  await expect(page.getByRole("status")).toContainText("expirou");
  await solve(page);
  await page.getByText("Fail", { exact: true }).click();
  await expect(page.getByRole("status")).toContainText("falhou");
  await expect(page.locator("#message")).toHaveValue("Teste local");
});
test("envio único, falha do serviço, nova tentativa e sucesso", async ({
  page,
}) => {
  let count = 0;
  await page.route(endpoint, async (route) => {
    const body = route.request().postDataJSON();
    expect(body).toMatchObject({
      access_key: "test-only",
      name: "Carlos",
      email: "dev@example.org",
      message: "Teste local",
      "h-captcha-response": "verified",
    });
    count++;
    await new Promise((resolve) => setTimeout(resolve, 300));
    await route.fulfill({ json: { success: count === 2 } });
  });
  await fill(page);
  await solve(page);
  await submit(page).dblclick();
  await expect(submit(page)).toBeDisabled();
  await expect(page.getByRole("status")).toContainText("Não foi possível");
  expect(count).toBe(1);
  await expect(page.locator("#message")).toHaveValue("Teste local");
  await solve(page);
  await submit(page).click();
  await expect(page.getByRole("status")).toContainText("recebeu");
  await expect(page.locator("#message")).toHaveValue("");
  expect(count).toBe(2);
});
test("rede indisponível preserva valores", async ({ page }) => {
  await fill(page);
  await solve(page);
  await submit(page).click();
  await expect(page.getByRole("status")).toContainText("Não foi possível");
  await expect(page.locator("#email")).toHaveValue("dev@example.org");
});
for (const [path, title] of [
  ["pt-br/contato", "Vamos conversar?"],
  ["en/contact", "Let’s talk"],
  ["es/contacto", "¿Hablamos?"],
]) {
  test("acessibilidade " + path, async ({ page }, info) => {
    await page.goto("/" + path + "/");
    await expect(page.locator("h1")).toHaveText(title);
    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme });
      const width = colorScheme === "dark" ? 1440 : 320;
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      await page.screenshot({
        path: info.outputPath(colorScheme + ".png"),
        fullPage: true,
      });
      await submit(page).click();
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    }
  });
}
test("tempo limite libera a nova tentativa sem apagar a mensagem", async ({
  page,
}) => {
  await page.clock.install();
  await page.route(endpoint, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    await route.fulfill({ json: { success: true } });
  });
  await fill(page);
  await solve(page);
  await submit(page).click();
  await expect(submit(page)).toBeDisabled();
  await page.clock.fastForward(16000);
  await expect(page.getByRole("status")).toContainText("tempo de espera");
  await expect(page.locator("#message")).toHaveValue("Teste local");
  await expect(
    page.getByRole("button", { name: "Repetir verificação" }),
  ).toBeEnabled();
});
test("idioma do contato e alternativa sem JavaScript", async ({
  page,
  browser,
  baseURL,
}) => {
  await page.goto("/pt-br/contato/");
  await page.locator("header summary:visible").last().click();
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/en\/contact\/$/);
  const plain = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await plain.goto("/es/contacto/");
  await expect(submit(plain)).toBeDisabled();
  await expect(
    plain.locator("main a[href='https://github.com/Ceagah2']"),
  ).toBeVisible();
  await plain.close();
});
test("captcha respeita o sistema e o tema escolhido sem reutilizar o token", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await fill(page);
  const verify = page.getByRole("button", { name: "Iniciar verificação" });
  await verify.press("Space");
  const widget = page.locator("[data-sitekey]");
  await expect(widget).toHaveAttribute(
    "data-sitekey",
    "50b2fe65-b00b-4b9e-ad62-3ba471098be2",
  );
  await expect(widget).toHaveAttribute("data-theme", "dark");
  await page.getByText("Solve", { exact: true }).press("Enter");
  await page.getByText("Claro", { exact: true }).click();
  await expect(widget).toHaveAttribute("data-theme", "light");
  await submit(page).click();
  await expect(page.getByRole("status")).toContainText("Conclua");
  await expect(page.getByRole("group", { name: "hCaptcha" })).toBeFocused();
  await expect(page.locator("#message")).toHaveValue("Teste local");
});
