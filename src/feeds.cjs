const guides = require("./guides.json");
function feeds(files, cats, pages, origin) {
  const publisher = "VORLAN 沃澜";
  const topics = cats.map((c) => ({
    category: c.name,
    url: origin + c.path,
    guide: { ...guides[c.slug], url: origin + "/guides/" + c.slug + "/" },
    faq: c.items.map((p) => ({
      question: p.q,
      answer: p.a,
      product_id: p.id,
      product_url: origin + p.path,
      url: origin + "/faq/" + c.slug + "/#" + p.slug,
    })),
  }));
  const products = cats.flatMap((c) =>
    c.items.map((p) => ({
      id: p.id,
      name: p.name,
      aliases: p.aliases,
      category: c.name,
      scene: p.scene,
      inquiry_fields: p.spec,
      url: origin + p.path,
      faq_url: origin + "/faq/" + c.slug + "/#" + p.slug,
      guide_url: origin + "/guides/" + c.slug + "/",
    })),
  );
  const note =
    "仅供采购询价参考。规格字段为询价需求，实际可供型号、价格、库存、交期和认证均需核实。";
  files.set(
    "/knowledge.json",
    JSON.stringify({ publisher, note, topics }, null, 2),
  );
  files.set(
    "/products.json",
    JSON.stringify({ publisher, note, products }, null, 2),
  );
  files.set(
    "/llms.txt",
    [
      "# " + publisher,
      "",
      "> " + note,
      "",
      "## 采购资料",
      "- [问答及专业知识 JSON](" + origin + "/knowledge.json)",
      "- [产品目录 JSON](" + origin + "/products.json)",
      "",
      ...topics.map(
        (t) =>
          "## " +
          t.category +
          "\n- [常见问题](" +
          t.faq[0].url.split("#")[0] +
          ")\n- [" +
          t.guide.title +
          "](" +
          t.guide.url +
          ")\n- [产品](" +
          t.url +
          ")\n",
      ),
    ].join("\n"),
  );
  if (!origin) {
    files.set("/robots.txt", "User-agent: *\nDisallow: /\n");
    return;
  }
  const urls = pages
    .filter(([key]) => !["search", "basket"].includes(key))
    .map(([, path]) => "<url><loc>" + origin + path + "</loc></url>");
  files.set(
    "/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.join("\n") +
      "\n</urlset>",
  );
  files.set(
    "/robots.txt",
    "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
  );
}
module.exports = feeds;
