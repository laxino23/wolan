const fs = require("node:fs"),
  path = require("node:path");
const { pages, render, cats } = require("./src/templates.cjs");
function build(origin = "") {
  if (
    origin &&
    (!origin.startsWith("https://") || new URL(origin).origin !== origin)
  )
    throw Error("Expected an HTTPS origin without a path or trailing slash");
  const files = new Map();
  for (const page of pages)
    files.set(page[1] + "index.html", render(page, origin));
  const catalog = origin ? "/products/" : "../products/index.html";
  files.set(
    "/catalog/index.html",
    `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${catalog}"><title>产品目录｜沃澜</title><a href="${catalog}">产品目录</a></html>`,
  );
  for (const file of ["site.css", "site.js", "picker.css", "picker.js"])
    files.set(
      "/" + file,
      fs.readFileSync(path.join(__dirname, "src", file), "utf8"),
    );
  require("./src/feeds.cjs")(files, cats, pages, origin);
  for (const name of ["hero", ...cats.map((c) => c.slug)]) {
    const file = name + ".jpg";
    files.set(
      "/images/" + file,
      fs.readFileSync(path.join(__dirname, "src/images", file)),
    );
  }
  files.set(
    "/404.html",
    '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>404</title><h1>找不到这个页面</h1><a href="/">返回首页</a></html>',
  );
  return files;
}
if (require.main === module) {
  const origin = process.argv[2] || "";
  const files = build(origin);
  for (const [key, text] of files) {
    const dest = path.join(__dirname, origin ? "dist-public" : "dist", key);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, text);
  }
  console.log(
    "Built " +
      pages.length +
      " pages in " +
      (origin ? "dist-public/" : "dist/"),
  );
}
module.exports = build;
