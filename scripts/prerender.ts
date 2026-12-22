import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const { rendered, redirects, siteUrl } = (await import(
  pathToFileURL(resolve("dist-ssr/entry-server.js")).href
)) as typeof import("../src/entry-server.tsx");

const template = readFileSync("dist/index.html", "utf8");
const fileFor = (path: string) => `dist${path === "/" ? "/index" : path}.html`;

for (const { path, head, body } of rendered) {
  const html = template.replace("<!--head-->", () => head).replace("<!--app-->", () => body);
  writeFileSync(fileFor(path), html);
}

for (const [from, to] of Object.entries(redirects)) {
  const url = siteUrl + to;
  writeFileSync(
    fileFor(from),
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Page moved</title>
<script>sessionStorage.setItem("referrer",document.referrer);location.replace("${to}"+location.search+location.hash)</script>
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${to}">
<meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body><p>This page moved. <a href="${to}">Go to the new page</a></p></body>
</html>
`,
  );
}

const urls = rendered.filter((p) => p.indexed).map((p) => `  <url><loc>${siteUrl}${p.path}</loc></url>`);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
);

rmSync("dist-ssr", { recursive: true });
console.log(`Pre-rendered ${rendered.length} pages and ${Object.keys(redirects).length} redirects.`);
