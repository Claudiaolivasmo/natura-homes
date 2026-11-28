import { cpSync, existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const exportDirectory = path.resolve("out");
const englishDirectory = path.join(exportDirectory, "en");
const englishHome = path.join(englishDirectory, "index.html");

if (!existsSync(englishHome)) {
  throw new Error(`Expected English static export at ${englishHome}`);
}

for (const entry of readdirSync(englishDirectory)) {
  cpSync(
    path.join(englishDirectory, entry),
    path.join(exportDirectory, entry),
    { recursive: true, force: true },
  );
}

const rootHome = readFileSync(path.join(exportDirectory, "index.html"), "utf8");
if (!rootHome.includes('<html lang="en"')) {
  throw new Error("The root export does not contain the English document");
}

console.log("Mapped the complete English static export to the site root; /en remains available.");
