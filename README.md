# 沃澜 · Wolan catalog preview

A Chinese-language procurement prototype for local review. It includes the 73 original catalog paths, plus search, a guide index, a mat selector, a multi-product inquiry list and a brand page.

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

1. Search for “站立工位垫” or “SUP-002-02” and open the matching product.
2. Open [场景选型](http://127.0.0.1:4173/guides/mats/). Switch between “流水线久站” and “洁净入口”. Compare the two choices, enter sample dimensions and a city, then select “带入产品详情”.
3. Review the transferred details, edit the draft, and select “加入采购清单”. Add another product, open “采购清单”, and copy the combined text.
4. Check a narrow phone viewport using the browser's responsive mode. Check whether a first-time buyer understands what to measure.

Use sample values only. Drafts use browser session storage. No quote is sent, no calls are placed, and no tracking or remote data requests are included. Clipboard access depends on the browser. If blocked, the text is selected for manual copying.

## Build and verification

```sh
node test.cjs
node build.cjs
```

These scripts also run with Bun. The test checks page responses, catalog text without JavaScript, internal links, invalid routes, and read-only behavior. The build writes static files to dist/. Use the local server for the complete flow. Opening files directly can limit cross-page storage and clipboard access.

- Edit product content in src/catalog.json. It includes public catalog names and routes from [VORLAN](https://www.vorlansupply.com/), proposed buyer questions and specification prompts.
- Edit shared HTML in src/templates.cjs and the drawings in src/art.cjs.
- The site and picker scripts handle search, comparison, draft handoff and the inquiry list. Their matching CSS files control layout.

## Review scope

This prototype has no publishing or production integration. The catalog is sample content. Illustrations are schematic. Verify product availability, actual model specifications, evidence, company details and content rights before publication. The preview deliberately disables indexing. For a production build, use verified canonical URLs, sitemap and structured data, replace demo-only inquiry behavior, and review crawler settings separately.
