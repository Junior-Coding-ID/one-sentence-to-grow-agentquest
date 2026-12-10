import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));
const text = readFileSync(entryPath, "utf8").trim();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
console.log(text);
console.error(`karakter: ${text.length}`);
