const assert = require("node:assert/strict");
const { once } = require("node:events");
const server = require("./server.cjs");
const build = require("./build.cjs");
const { pages, cats } = require("./src/templates.cjs");
const catalog = require("./src/catalog.json");
async function test() {
  const files = build();
  assert.equal(catalog.length, 8);
  const products = catalog.flatMap((c) => c.items);
  assert.equal(products.length, 64);
  assert.equal(new Set(products.map((p) => p.id)).size, 64);
  assert.equal(new Set(products.map((p) => p.q)).size, 64);
  const directory = files.get("/products/index.html");
  assert.ok(directory?.includes("<h1>产品目录</h1>"));
  assert.ok(files.get("/index.html").includes('id="catalog"'));
  assert.ok(
    files.get("/catalog/index.html").includes('href="../products/index.html"'),
  );
  for (const category of cats) {
    for (const entry of [category, ...category.items])
      assert.ok(
        directory.includes('href="..' + entry.path + 'index.html"'),
        entry.path,
      );
  }
  assert.equal(new Set(pages.map((p) => p[1])).size, 96);
  assert.equal(pages.filter((p) => p[5]?.["@type"] === "FAQPage").length, 8);
  assert.equal(pages.filter((p) => p[5]?.["@type"] === "Article").length, 8);
  assert.equal(
    files.get("/search/index.html").match(/data-category/g).length,
    8,
  );
  const origin = "https://catalog.example";
  const published = build(origin);
  const topics = JSON.parse(published.get("/knowledge.json")).topics;
  assert.equal(topics.length, 8);
  assert.equal(JSON.parse(published.get("/products.json")).products.length, 64);
  assert.equal(published.get("/sitemap.xml").match(/<loc>/g).length, 94);
  assert.ok(!files.has("/sitemap.xml"));
  assert.ok(!published.get("/sitemap.xml").includes("/inquiry/"));
  for (const [, path] of pages) {
    const html = published.get(path + "index.html");
    assert.ok(html.includes('href="/products/">产品目录</a>'), path);
    if (!["/search/", "/inquiry/"].includes(path)) {
      assert.ok(
        html.includes('<link rel="canonical" href="' + origin + path + '">'),
        path,
      );
      assert.ok(
        published
          .get("/sitemap.xml")
          .includes("<loc>" + origin + path + "</loc>"),
      );
    }
  }
  for (const topic of topics) {
    const guide = published.get(
      new URL(topic.guide.url).pathname + "index.html",
    );
    for (const [, paragraph] of topic.guide.sections)
      assert.ok(guide.includes(paragraph));
    for (const entry of topic.faq) {
      const { pathname, hash } = new URL(entry.url);
      const page = published.get(pathname + "index.html");
      assert.ok(page.includes('id="' + hash.slice(1) + '"'));
      assert.ok(page.includes(entry.answer));
    }
  }
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  try {
    const url = "http://127.0.0.1:" + server.address().port;
    for (const [slug, path] of pages) {
      const res = await fetch(url + path);
      assert.equal(res.status, 200, path);
      const html = await res.text();
      assert.equal(html, files.get(path + "index.html"));
      assert.match(html, /noindex,nofollow/);
      assert.equal(html.match(/<h1>/g)?.length, 1, path);
      assert.ok(!html.includes("pages.dev"));
      assert.match(html, /<a class="logo"[^>]*>VORLAN <span>沃澜<\/span><\/a>/);
      const link = html.match(/href="([^"]+)">产品目录<\/a>/);
      assert.equal(
        new URL(link[1], url + path).href,
        url + "/products/index.html",
      );
      const product = products.find((p) => p.slug === slug);
      if (product) {
        for (const value of [product.name, product.id])
          assert.ok(html.includes(value), path);
        assert.ok(!html.includes(product.a));
        assert.ok(html.includes("index.html#" + product.slug));
      }
      const metadata = html.match(
        /<script type="application\/ld\+json">(.*?)<\/script>/,
      );
      if (metadata) {
        const schema = JSON.parse(metadata[1]);
        if (schema["@type"] === "FAQPage") {
          assert.equal(schema.mainEntity.length, 8);
          for (const item of schema.mainEntity) {
            assert.ok(html.includes(item.name));
            assert.ok(html.includes(item.acceptedAnswer.text));
          }
        } else {
          assert.equal(schema["@type"], "Article");
          assert.ok(html.includes(schema.headline));
        }
      }
      for (const [, target] of html.matchAll(
        /(?:href|src|action)="([^"]+)"/g,
      )) {
        const link = new URL(target, url + path);
        assert.equal(link.origin, url, target);
        assert.ok(files.has(link.pathname), path + " -> " + target);
        if (link.hash)
          assert.ok(
            files
              .get(link.pathname)
              .includes('id="' + link.hash.slice(1) + '"'),
          );
      }
    }
    const redirect = await fetch(url + "/products/floor-mat", {
      redirect: "manual",
    });
    assert.equal(redirect.status, 301);
    assert.equal(redirect.headers.get("location"), "/products/floor-mat/");
    for (const path of [
      "/unknown/",
      "/src/catalog.json",
      "/.git/config",
      "/README.md",
    ]) {
      assert.equal((await fetch(url + path)).status, 404, path);
    }
    assert.equal(
      (await fetch(url + "/inquiry/", { method: "POST" })).status,
      405,
    );
    console.log(
      `Passed: ${pages.length} pages, catalog navigation, branding, static product text, internal links, redirects and preview boundaries.`,
    );
  } finally {
    server.close();
  }
}
test().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
