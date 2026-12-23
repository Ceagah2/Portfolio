import { test } from "node:test";
import { strict as assert } from "node:assert";
import { isConventionalCommit } from "./commit-message.mjs";

test("accepts conventional headers and breaking changes", () => {
  for (const message of [
    "feat: add projects",
    "fix(home): correct link",
    "refactor(api)!: change response\n\nBREAKING CHANGE: response changed",
  ]) {
    assert.equal(isConventionalCommit(message), true, message);
  }
});

test("rejects invalid headers", () => {
  for (const message of [
    "update project",
    "feature: add project",
    "feat:",
    "fix: ",
    "Fix: change",
    "feat(scope):  ",
  ]) {
    assert.equal(isConventionalCommit(message), false, message);
  }
});
