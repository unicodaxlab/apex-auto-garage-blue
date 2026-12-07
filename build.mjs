// Build: node build.mjs (needs react, react-dom, react-icons, esbuild and tailwindcss v4)
import { build } from "/opt/npm-tools/node_modules/esbuild/lib/main.js";
import { compile } from "/opt/npm-tools/node_modules/tailwindcss/dist/lib.mjs";
import fs from "node:fs"; import path from "node:path";
const ROOT = path.dirname(new URL(import.meta.url).pathname); const OUT = path.join(ROOT, "dist"); const TW = "/opt/npm-tools/node_modules/tailwindcss";
const CORE = path.join(ROOT, "src/core");
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
await build({ entryPoints: [path.join(ROOT, "src/main.tsx")], bundle: true, minify: true, format: "esm", target: "es2020", outfile: path.join(OUT, "app.js"),
  jsx: "automatic", nodePaths: ["/opt/npm-tools/node_modules"], define: { "process.env.NODE_ENV": '"production"' }, logLevel: "warning" });
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const src = walk(path.join(ROOT, "src")).filter((f) => /\.(tsx?|html)$/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join("\n");
const cand = new Set(src.split(/[\s"'`{}<>]+/).filter(Boolean));
const css = fs.readFileSync(path.join(ROOT, "src/styles.css"), "utf8");
const c = await compile(css, { base: ROOT, loadStylesheet: async (id) => { const f = id === "tailwindcss" ? path.join(TW, "index.css") : path.resolve(ROOT, "src", id); return { path: f, base: path.dirname(f), content: fs.readFileSync(f, "utf8") }; } });
fs.writeFileSync(path.join(OUT, "styles.css"), c.build([...cand]));
fs.cpSync(path.join(ROOT, "public"), OUT, { recursive: true }); fs.copyFileSync(path.join(ROOT, "index.html"), path.join(OUT, "index.html"));
console.log("built", path.basename(ROOT), fs.statSync(path.join(OUT, "app.js")).size, "js", fs.statSync(path.join(OUT, "styles.css")).size, "css");
