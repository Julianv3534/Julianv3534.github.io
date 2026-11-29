import { copyFile, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("dist/client");
const indexPath = path.join(outputDirectory, "index.html");

try {
  await stat(indexPath);
} catch {
  throw new Error("Missing dist/client/index.html. Run the production build first.");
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
