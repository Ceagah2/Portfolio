import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function isConventionalCommit(message) {
  const header = message.split(/\r?\n/, 1)[0];
  return /^(build|chore|ci|docs|feat|fix|perf|refactor|revert|style|test)(\([a-z0-9][a-z0-9._/-]*\))?!?: \S(?:.*\S)?$/.test(
    header,
  );
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const message = readFileSync(process.argv[2], "utf8");
  if (!isConventionalCommit(message)) {
    console.error(
      "Invalid commit message. Use type(scope): description, e.g. feat(home): add projects.",
    );
    process.exitCode = 1;
  }
}
