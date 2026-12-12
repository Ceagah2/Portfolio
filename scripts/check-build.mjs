import { randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
const env = { ...process.env, TEST_DRAFT: randomUUID() };
const run = (...args) =>
  execFileSync(process.execPath, args, { env, stdio: "inherit" });
for (const preview of ["0", "1"]) {
  env.PORTFOLIO_PREVIEW = preview;
  run("node_modules/next/dist/bin/next", "build", "--webpack");
  run("scripts/check-export.mjs", preview === "1" ? "--preview" : "--public");
}
