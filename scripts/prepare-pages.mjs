import { cp, copyFile, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("dist/client");
const indexPath = path.join(outputDirectory, "index.html");

const exists = async (file) => stat(file).then(() => true, () => false);

// The build output folder differs between environments (e.g. CI vs. local).
// Find the prerendered site and normalise it into dist/client.
if (!(await exists(indexPath))) {
  const candidates = [".output/public", "dist/public", "dist", ".output"].map((dir) => path.resolve(dir));
  let source;
  for (const dir of candidates) {
    if (await exists(path.join(dir, "index.html"))) {
      source = dir;
      break;
    }
  }
  if (!source) {
    throw new Error("No prerendered index.html found in dist/client, .output/public or dist. Run the production build first.");
  }
  await cp(source, outputDirectory, { recursive: true });
  console.log(`Copied static site from ${path.relative(process.cwd(), source)} to dist/client`);
}

const html = await readFile(indexPath, "utf8");
const basePath = process.env["VITE_BASE_PATH"] ?? "/";
const localReferences = [...html.matchAll(/(?:src|href)="(\/[^"]*)"/g)].map((match) => match[1]);
const incorrectlyRooted = localReferences.filter((reference) => !reference.startsWith(basePath));

if (incorrectlyRooted.length > 0) {
  throw new Error(
    `Assets bypass the configured base path ${basePath}: ${incorrectlyRooted.join(", ")}`,
  );
}

await copyFile(indexPath, path.join(outputDirectory, "404.html"));
await writeFile(path.join(outputDirectory, ".nojekyll"), "");
console.log(`GitHub Pages files ready in dist/client with base path ${basePath}`);
