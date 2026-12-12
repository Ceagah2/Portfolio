import { expect, it, vi, afterEach } from "vitest";
import { render } from "@testing-library/react";
import { fields, send } from "@/lib/contact";
afterEach(() => {
  vi.unstubAllGlobals();
});
it("limita os campos e descarta espaços em branco", () => {
  expect(fields.name.safeParse("   ").success).toBe(false);
  expect(fields.name.safeParse("a".repeat(101)).success).toBe(false);
  expect(fields.email.safeParse("a@").success).toBe(false);
  expect(fields.message.safeParse("a".repeat(2001)).success).toBe(false);
  expect(fields.message.parse(" Olá ")).toBe("Olá");
});
it("sem chave, permite localizar a alternativa e bloqueia envio", async () => {
  vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY", "");
  try {
    const { ContactForm } = await import("@/components/shared/contact");
    const { container } = render(<ContactForm locale="pt-br" />);
    expect(container.querySelector("fieldset")?.disabled).toBe(true);
    expect(container.querySelector("[role=status]")?.textContent).toContain(
      "GitHub",
    );
  } finally {
    vi.unstubAllEnvs();
  }
});
it.each([
  [500, '{"success":true}'],
  [200, '{"success":"true"}'],
  [200, "invalid"],
])("não confirma resposta ambígua %i %s", async (status, data) => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: status === 200,
      json: async () => JSON.parse(data),
    }),
  );
  expect(
    await send(
      { name: "Carlos", email: "dev@example.org", message: "Teste" },
      "token",
      "test-only",
    ),
  ).toBe("error");
});
it("não transmite dados sem a chave pública ou a verificação", async () => {
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  const fields = { name: "Carlos", email: "dev@example.org", message: "Teste" };
  expect(await send(fields, " ", "test-only")).toBe("error");
  expect(await send(fields, "token", "")).toBe("error");
  expect(request).not.toHaveBeenCalled();
});
