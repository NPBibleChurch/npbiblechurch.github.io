// Copies static sources into dist/. Tailwind builds dist/assets/styles.css separately.
import { cpSync, rmSync, mkdirSync, readdirSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist/assets", { recursive: true });
cpSync("public", "dist", { recursive: true });
for (const f of readdirSync("src")) {
  if (f.endsWith(".html")) cpSync(`src/${f}`, `dist/${f}`);
}
console.log("static files copied to dist/");
