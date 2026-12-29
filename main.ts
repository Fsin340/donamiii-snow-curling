// Snow Maiden Curling entry point.
// The game itself is a single offline HTML file (index.html).
// Run with: npx tsx main.ts  ->  http://localhost:3000
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(dir, "index.html"), "utf-8");

createServer((_req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
}).listen(3000, () => console.log("Snow Maiden Curling at http://localhost:3000"));
