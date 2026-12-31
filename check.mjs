// Fails if the built site contains an em dash or a phrase from .banned-phrases.
// Run with: npm run check
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const banned = readFileSync(".banned-phrases", "utf8")
  .split("\n").map((s) => s.trim().toLowerCase()).filter(Boolean);
banned.push("\u2014", "&mdash;", "&#8212;", "&#x2014;", "\\u2014");

const files = readdirSync("out", { recursive: true })
  .map((f) => join("out", f)).filter((f) => /\.(html|txt|pdf)$/.test(f));
if (!files.some((f) => f.endsWith("index.html"))) throw new Error("no built site in out/");

let failed = false;
for (const file of files) {
  // PDFs need pdftotext (brew install poppler); this throws if it is missing.
  const text = file.endsWith(".pdf")
    ? execFileSync("pdftotext", [file, "-"], { encoding: "utf8" })
    : readFileSync(file, "utf8");
  const flat = text.toLowerCase().replace(/\s+/g, " ");
  for (const phrase of banned) {
    // Whole words only, so short phrases do not match inside build hashes.
    const at = flat.split(phrase);
    const hit = at.slice(1).some((after, i) => !/\w$/.test(at[i]) && !/^\w/.test(after));
    if (hit || (/^\W/.test(phrase) && at.length > 1)) {
      console.error(`${file}: contains "${phrase}"`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log(`checked ${files.length} files, clean`);
