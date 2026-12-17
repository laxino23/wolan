const fs = require("node:fs"),
  path = require("node:path");
const { pages, render } = require("./src/templates.cjs");
function build() {
  const files = new Map();
  for (const page of pages) files.set(page[1] + "index.html", render(page));
  for (const file of ["site.css", "site.js", "picker.css", "picker.js"])
    files.set(
      "/" + file,
      fs.readFileSync(path.join(__dirname, "src", file), "utf8"),
    );
  files.set("/robots.txt", "User-agent: *\nDisallow: /\n");
  files.set(
    "/404.html",
    '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>404</title><h1>找不到这个页面</h1><a href="/">返回首页</a></html>',
  );
  return files;
}
if (require.main === module) {
  const files = build();
  for (const [key, text] of files) {
    const dest = path.join(__dirname, "dist", key);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, text);
  }
  console.log("Built " + pages.length + " preview pages in dist/");
}
module.exports = build;
