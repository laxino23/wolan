const assert = require("node:assert/strict");
const { once } = require("node:events");
const server = require("./server.cjs");
const build = require("./build.cjs");
const { pages } = require("./src/templates.cjs");
const catalog = require("./src/catalog.json");
async function test() {
  const files = build();
  assert.equal(catalog.length, 8);
  const products = catalog.flatMap((c) => c.items);
  assert.equal(products.length, 64);
  assert.equal(new Set(products.map((p) => p.id)).size, 64);
  assert.equal(new Set(products.map((p) => p.q)).size, 64);
  assert.equal(new Set(pages.map((p) => p[1])).size, 78);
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
      const product = products.find((p) => p.slug === slug);
      if (product)
        for (const value of [product.q, product.name, product.id, product.a])
          assert.ok(html.includes(value), path);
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
      "Passed: 78 pages, static product text, internal links, redirects and preview boundaries.",
    );
  } finally {
    server.close();
  }
}
test().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
