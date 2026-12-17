import { sync } from "glob";
import { join } from "path";
import { readdir, readFile, writeFile } from "fs/promises";

const packageEntry = require.resolve("@patternfly/eslint-plugin-pf-codemods");
const rulesDirFor = (version: string) =>
  packageEntry.replace(
    /dist\/(esm|js)\/index\.js/,
    join("src", "rules", version)
  );

const baseReadMePath = join(process.cwd(), "scripts", "baseReadMe.md");

async function buildRuleReadMe(ruleDir: string) {
  const files = await readdir(ruleDir);

  const readMe = files.find((file) => file.includes(".md"));
  const input = files.find((file) => file.includes("Input.tsx"));
  const output = files.find((file) => file.includes("Output.tsx"));

  if (!readMe) {
    throw new Error(`Missing .md file in rule directory: ${ruleDir}`);
  }

  const readMeContent = await readFile(join(ruleDir, readMe), "utf-8");

  if (readMeContent.includes("%inputExample%") && (!input || !output)) {
    throw new Error(
      `Either missing the example files, or remove the example part from .md file in rule directory: ${ruleDir}`
    );
  }

  if (!input || !output) {
    return readMeContent;
  }

  const inputContent = await readFile(join(ruleDir, input), "utf-8");
  const outputContent = await readFile(join(ruleDir, output), "utf-8");

  return readMeContent
    .replace("%inputExample%", inputContent.trim())
    .replace("%outputExample%", outputContent.trim());
}

const buildSection = (version: string) =>
  sync(join(rulesDirFor(version), "*"))
    .sort()
    .map(buildRuleReadMe);

async function main() {
  const baseReadMeContent = await readFile(baseReadMePath, "utf-8");

  const v6ReadMes = await Promise.all(buildSection("v6"));
  const feltV1ReadMes = await Promise.all(buildSection("felt-v1"));

  const feltV1Heading =
    "## Felt (v1) rules\n\n" +
    "Migration codemods for `@rh-felt/react-core`. Run them with " +
    "`npx @patternfly/pf-codemods --felt-v1 ./path-to-src`.\n";

  const sections = [
    baseReadMeContent,
    ...v6ReadMes,
    feltV1Heading,
    ...feltV1ReadMes,
  ];

  const readMeContent = sections.reduce(
    (acc, section) => acc + section + "\n",
    ""
  );

  await writeFile(join(process.cwd(), "README.md"), readMeContent);
}

main();
