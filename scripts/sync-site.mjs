// Copies the logo into a local tukee.dev checkout: npm run sync -- ../agency-site [--check]
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const [, , target, flag] = process.argv;
if (!target || (flag && flag !== "--check")) throw Error("Usage: npm run sync -- ../agency-site [--check]");
if (JSON.parse(await readFile(join(target, "package.json"), "utf8")).name !== "tukee-dev") throw Error("Expected the tukee.dev checkout");
const files = [
  ["src/brand.mjs", "src/brand.mjs"],
  ...(await readdir("icons")).map((f) => ["icons/" + f, "public/" + f]),
  ...(await readdir("logo")).map((f) => ["logo/" + f, "public/brand/" + f]),
];
if (!flag) await mkdir(join(target, "public/brand"), { recursive: true });
for (const [from, to] of files) {
  const data = await readFile(from), path = join(target, to);
  if (!flag) await writeFile(path, data);
  else if (!data.equals(await readFile(path))) throw Error("Stale copy: " + to);
}
console.log(flag ? "in sync" : `copied ${files.length} files`);
