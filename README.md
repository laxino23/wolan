# 沃澜 · Wolan catalog preview

A Chinese-language procurement prototype for local review. It includes the 73 original catalog paths, a dedicated [product directory](http://127.0.0.1:4173/products/), two libraries, eight FAQ pages with 64 questions, eight practical articles, search, a mat selector, an inquiry list and a brand page.

## Quick start

Use Node.js 22+ or Bun 1.4+. No dependencies, database or API keys are required.

```sh
git clone https://github.com/laxino23/wolan.git
cd wolan
node server.cjs
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). If you use Bun, run `bun server.cjs` instead. Stop with Ctrl+C. Set the PORT environment variable to select another port.

To update an existing checkout, stop the preview, run `git pull --ff-only`, then restart the server. The server builds pages in memory once at startup and binds to loopback only.

## Five-minute review

1. Open “产品目录” to browse all 64 products in eight categories. Search for “站立工位垫” or “SUP-002-02” and open the matching product.
2. Open [场景选型](http://127.0.0.1:4173/guides/mats/). Switch between “流水线久站” and “洁净入口”. Compare the two choices, enter sample dimensions and a city, then select “带入产品详情”.
3. Review the transferred details, edit the draft, and select “加入采购清单”. Add another product, open “采购清单”, and copy the combined text.
4. Open FAQ or 专业知识. Search for “每本层数” and follow an answer back to a product. A direct FAQ link opens the selected answer.
5. Check a narrow phone viewport using the browser's responsive mode. Check whether a first-time buyer understands what to measure.

Use sample values only. Drafts use browser session storage. No quote is sent, no calls are placed, and no tracking or remote data requests are included. Clipboard access depends on the browser. If blocked, the text is selected for manual copying.

## Build and verification

```sh
node test.cjs
node build.cjs
```

These scripts also run with Bun. The test checks page responses, catalog text without JavaScript, internal links, invalid routes, and read-only behavior. For a hosted preview, set the build command to `node build.cjs` and publish `dist/` with directory indexes enabled. Use the local server for the complete flow. Opening files directly can limit cross-page storage and clipboard access.

- Edit product content in src/catalog.json. It includes public catalog names and routes from [VORLAN](https://www.vorlansupply.com/), proposed buyer questions and specification prompts.
- Edit shared HTML in src/templates.cjs and the eight articles in src/guides.json. The category and header photos in src/images/ are AI-generated examples. Do not use them as evidence of an exact model.
- The site and picker scripts handle search, comparison, draft handoff and the inquiry list. Their matching CSS files control layout.

## Review scope

This prototype has no publishing or production integration. The catalog is sample content. The generated photos are illustrative. Verify product availability, actual model specifications, evidence, company details and content rights before publication. The preview deliberately disables indexing.

## Offline checks for an indexable build

Run `node build.cjs https://catalog.example` to create dist-public/ using a placeholder origin. This only writes local files. Substitute the intended HTTPS origin without a trailing slash for a release candidate. The root paths must be served at the origin root. The default server is always a private preview.

The indexable build sets self-referencing canonicals and lists 94 pages in sitemap.xml, excluding the inquiry list and search results. FAQ pages and articles contain visible HTML plus matching JSON-LD. Both builds include products.json, knowledge.json, and a short llms.txt. These are read-only prototype exports. Their schema differs from the existing production catalog. Review any external consumers before migration. Keep the local-only inquiry behavior and sample content in mind before publishing.
