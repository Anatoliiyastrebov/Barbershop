import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../src/data/legal.ts", import.meta.url), "utf8");
const placeholders = source.match(/"\[[^\]]+\]"/g);

if (placeholders) {
  console.error(
    `Impressum unvollständig — bitte in src/data/legal.ts ausfüllen: ${placeholders.join(", ")}`
  );
  process.exit(1);
}
