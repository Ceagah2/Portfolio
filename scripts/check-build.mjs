import { randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
const env = { ...process.env, TEST_DRAFT: randomUUID() };
const run = (...args) =>
  execFileSync(process.execPath, args, { env, stdio: "inherit" });
for (const preview of ["0", "1"]) {
  env.PORTFOLIO_PREVIEW = preview;
  env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY = "";
  env.WEB3_FORMS_API_KEY = preview === "1" ? "test-only" : "";
  env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY = "";
  run("node_modules/next/dist/bin/next", "build", "--webpack");
  run("scripts/check-export.mjs", preview === "1" ? "--preview" : "--public");
}
