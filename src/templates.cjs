const guides = require("./guides.json");
const photo = (c) =>
  `<img class="product-photo" src="@images/${c.slug}.jpg" alt="${c.name}品类示意图，AI 生成" width="800" height="533">`;
const cats = require("./catalog.json").map((c, i) => ({
  ...c,
  i,
  path: "/products/" + c.slug + "/",
  items: c.items.map((p) => ({
    ...p,
    i,
    path: "/products/" + c.slug + "/" + p.slug + "/",
  })),
}));
const logo = '<a class="logo" href="#home">VORLAN <span>沃澜</span></a>';
const pickerLink = '<a href="#picker" class="chooser">按场景比较地垫 ›</a>';
const picker =
  () => `<div class="wrap">${crumb("按场景选地垫")}<h1>地垫选型</h1><div class="demo"><div class="start"><div><h3>这块垫子铺在哪里？</h3><p>选一个场景，看看需要核对什么。</p></div><div class="art">${photo(cats[1])}${photo(cats[2])}</div></div>
<div class="inner"><div id="scenes" class="buttons" aria-label="选择使用场景"></div><p id="intro"></p><div id="pair" class="pair"></div><div class="form"><div><h3>补充已知条件</h3><p class="caption">不确定的地方可以留空。</p><label>铺设位置或尺寸<input id="size" placeholder="例如 120 × 60 cm，单人位"></label><label id="ask"></label><select id="opt" aria-labelledby="ask"></select><div class="two"><label>预计用量<input id="qty" placeholder="例如 20 张"></label><label>收货城市<input id="city" placeholder="例如 西安"></label></div></div><div><h3>给供应商的询价单</h3><label for="draft">随选择自动生成，可带入产品详情</label><textarea id="draft" rows="8" readonly></textarea><button class="act" id="copy">复制询价单</button> <button class="act second" id="openProduct">带入产品详情</button><p id="msg" role="status"></p></div></div></div></div>
</div>`;
const all = cats.flatMap((c) => c.items),
  arrow =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m7 4 6 6-6 6"/></svg>',
  esc = (v) =>
    String(v)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
const search = (val = "") =>
  `<form class="search" role="search" action="#search" method="get"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" name="q" required aria-label="搜索产品、问答和专业知识" placeholder="搜产品、用途或问题" value="${esc(val)}"><button>搜索</button></form>`;
const row = (p, terms = "", category = false) =>
  `<a class="row" href="#${p.slug}" ${category ? "data-category" : ""} ${terms ? 'data-terms="' + esc(terms) + '"' : ""}><div><b>${esc(p.name)}</b>${p.scene || p.short ? '<div class="sub">' + esc(p.scene || p.short) + "</div>" : ""}</div>${arrow}</a>`;
const related = (c, p) =>
  `<div class="reading"><a href="#faq-${c.slug}${p ? "#" + p.slug : ""}">常见问题 ›</a><a href="#read-${c.slug}">专业知识 ›</a>${[1, 2].includes(c.i) ? pickerLink : ""}</div>`;
const grid = () =>
  `<div class="grid">${cats.map((c) => `<a class="tile" href="#${c.slug}">${photo(c)}<h3>${c.name}</h3></a>`).join("")}</div>`;
const title = (s, n = "") =>
  `<div class="bar"><h2>${s}</h2><span>${n}</span></div>`;
const crumb = (s, c) =>
  `<div class="crumb"><a href="#home">首页</a> / ${c ? '<a href="#' + c.slug + '">' + c.name + "</a> / " : ""}${esc(s)}</div>`;
const home = () => `<section class="hero"><div class="wrap">
<div class="intro"><h1>工业品与办公后勤采购</h1>
${search()}<div class="try"><span>试试</span>${["流水线", "洁净室", "财务凭证", "物业"].map((k) => '<a href="#search?q=' + k + '">' + k + "</a>").join("")}</div></div>
<img class="plan" alt="潜水泵、装订机和金属垫片的 AI 生成示意图" src="@images/hero.jpg" width="1080" height="720" fetchpriority="high"></div></section>
<div class="wrap"><section class="block" id="catalog">${title("产品目录", '<a class="link" href="#catalog">查看全部产品 ›</a>')}${grid()}</section></div>`;
const catalog = () =>
  `<div class="wrap library">${crumb("产品目录")}
  <div class="library-head"><h1>产品目录</h1>${search()}</div>
  <div class="catalog-groups">${cats
    .map(
      (c) =>
        `<section><h2><a href="#${c.slug}">${photo(c)}${esc(c.name)}${arrow}</a></h2>
    <ul>${c.items.map((p) => `<li><a href="#${p.slug}">${esc(p.name)}</a></li>`).join("")}</ul></section>`,
    )
    .join("")}</div></div>`;
const category = (c) =>
  `<div class="wrap">${crumb(c.name)}<section class="lead"><div><h1>${c.name}</h1>${related(c)}</div>${photo(c)}</section><div class="panel"><div class="rows">${c.items.map((p) => row(p)).join("")}</div></div></div>`;
function detail(p) {
  const c = cats[p.i],
    template = [
      "您好，想咨询" + p.name + "（" + p.id + "）的报价和交期。",
      "使用场景：",
      ...p.spec.map((x) => x + "："),
      "数量：",
      "收货城市：",
      "期望到货日期：",
    ].join("\n");
  return `<div class="wrap">${crumb(p.name, c)}<div class="detail"><article><div class="label">${p.id}</div><h1>${p.name}</h1>
  <p class="introText">${p.scene}</p>
  <section class="note"><h2>询价要点</h2><div class="spec">${p.spec.map((k) => "<span>" + k + "</span>").join("")}</div></section>
  ${related(c, p)}
  <p class="sub spaced">供货与交期另行确认。${p.i === 6 ? "能效以型号资料为准。" : ""}</p></article>
  <aside class="side"><h2>询价单</h2><textarea id="draft" data-id="${p.id}" aria-label="中文询价单" rows="${Math.min(11, p.spec.length + 6)}">${esc(template)}</textarea>
  <div class="actions"><button class="act" id="copy">复制询价单</button><button class="act second" data-save="${p.id}" data-name="${p.name}">加入采购清单</button></div><p role="status" id="msg"></p><p class="sub">复制后自行发送。</p></aside></div></div>`;
}
function directory(faq) {
  const label = faq ? "常见问题 FAQ" : "专业知识";
  return `<div class="wrap library">${crumb(label)}<div class="library-head"><h1>${label}</h1>${search()}</div>
 <div class="rows">${cats.map((c) => `<a class="row" href="#${faq ? "faq" : "read"}-${c.slug}">${photo(c)}<div><b>${faq ? c.name : guides[c.slug].title}</b><div class="sub">${faq ? c.items.length + " 个问题" : c.name}</div></div>${arrow}</a>`).join("")}</div></div>`;
}
function faqPage(c) {
  return `<div class="wrap reading-page">${crumb(c.name, { name: "FAQ", slug: "faq" })}<h1>${c.name}常见问题</h1>
 <section class="answers">${c.items.map((p) => `<details name="answers" id="${p.slug}"><summary>${esc(p.q)}</summary><div><p>${esc(p.a)}</p><a href="#${p.slug}">${p.name} · 查看询价要点 ›</a></div></details>`).join("")}</section>
 ${row({ slug: "read-" + c.slug, name: guides[c.slug].title, short: "专业知识" })}</div>`;
}
function article(c) {
  const g = guides[c.slug];
  return `<div class="wrap reading-page">${crumb(c.name, { name: "专业知识", slug: "guide" })}<article class="knowledge"><h1>${g.title}</h1><p class="abstract">${g.intro}</p>
 ${g.sections.map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join("")}
 <aside><b>询价示例</b><p>${g.example}</p></aside></article>
 <div class="reading"><a href="#${c.slug}">浏览${c.name} ›</a><a href="#faq-${c.slug}">相关 FAQ ›</a></div></div>`;
}
const searchPage = () => {
  const products = [...cats, ...all].map((p) =>
    row(
      p,
      [
        p.name,
        p.id,
        p.scene,
        p.short,
        cats[p.i].name,
        ...p.aliases,
        ...(p.spec || []),
      ].join(" "),
      Boolean(p.items),
    ),
  );
  const answers = all.map((p) =>
    row(
      {
        name: p.q,
        slug: "faq-" + cats[p.i].slug + "#" + p.slug,
        short: "FAQ · " + p.name,
      },
      [p.name, p.q, p.a, "FAQ"].join(" "),
    ),
  );
  const articles = cats.map((c) => {
    const g = guides[c.slug];
    return row(
      { name: g.title, slug: "read-" + c.slug, short: "专业知识 · " + c.name },
      [
        c.name,
        g.title,
        g.intro,
        ...g.sections.flat(),
        g.example,
        "专业知识",
      ].join(" "),
    );
  });
  return `<div class="wrap">${crumb("搜索")}<h1>搜索</h1><div class="spaced">${search()}</div>
<section class="block">${title("搜索结果", '<span id="count" aria-live="polite"></span>')}
<div class="rows" id="results">${[...products, ...answers, ...articles].join("")}</div><div class="none" hidden>没有匹配结果，试试产品简称。<br><a class="link" href="#catalog">浏览目录</a></div></section></div>`;
};
const about = () =>
  `<div class="wrap">${crumb("关于沃澜")}<article class="prose"><h1>关于沃澜</h1><h2>西安惠朗电子科技有限公司</h2><p>沃澜是西安惠朗电子科技有限公司旗下的供应品牌，面向企业提供工业品、车间用品和办公后勤用品的选型与询价服务。</p><h2>如何询价？</h2><p>从产品目录选择所需条目，填写已知的规格、数量、收货城市和到货时间。多项采购可以汇总到一张清单。</p><p>此为本地演示，AI 生成图用于识别品类。具体型号、是否可供、起订量、运费和交期需逐项核实。</p><a class="chooser" href="#catalog">浏览产品目录 ›</a></article></div>`;
const basket = () =>
  `<div class="wrap">${crumb("采购清单")}<h1>采购清单</h1><p class="introText">将多个产品的需求合并后复制。原型仅在当前标签页中暂存，不会发送给商家。</p><p id="msg" role="status"></p><div id="empty" class="none">还没有加入产品。进入产品详情，填写规格后点击“加入采购清单”。<br><a class="link" href="#catalog">浏览产品目录</a></div><div id="basket" hidden><div id="entries"></div><textarea id="draft" aria-label="合并询价单" readonly rows="12"></textarea><div class="actions"><button class="act" id="copy">复制合并询价单</button><a href="#catalog" class="act second">继续选品</a></div></div></div>`;
const pages = [
  [
    "home",
    "/",
    "工业品与办公后勤采购",
    "按场景或品名查找工业品、车间用品与办公后勤用品。",
    home,
  ],
  [
    "catalog",
    "/products/",
    "产品目录",
    "按品类浏览全部产品，查看规格与询价要点。",
    catalog,
  ],
  ...cats.map((c) => [c.slug, c.path, c.name, c.hint, () => category(c)]),
  ...all.map((p) => [
    p.slug,
    p.path,
    p.name + " · 规格与询价",
    p.name + "适用于" + p.scene + "。询价时可提供" + p.spec.join("、") + "。",
    () => detail(p),
  ]),
  [
    "faq",
    "/faq/",
    "常见问题 FAQ",
    "按品类查找采购问题和简明答案。",
    () => directory(true),
  ],
  [
    "guide",
    "/guides/",
    "专业知识",
    "产品选型、测量和询价方法。",
    () => directory(false),
  ],
  ...cats.flatMap((c) => {
    const g = guides[c.slug];
    return [
      [
        "faq-" + c.slug,
        "/faq/" + c.slug + "/",
        c.name + "常见问题",
        c.hint,
        () => faqPage(c),
        {
          "@type": "FAQPage",
          mainEntity: c.items.map((p) => ({
            "@type": "Question",
            name: p.q,
            acceptedAnswer: { "@type": "Answer", text: p.a },
          })),
        },
      ],
      [
        "read-" + c.slug,
        "/guides/" + c.slug + "/",
        g.title,
        g.intro,
        () => article(c),
        {
          "@type": "Article",
          headline: g.title,
          description: g.intro,
          articleSection: c.name,
        },
      ],
    ];
  }),

  [
    "picker",
    "/guides/mats/",
    "地垫选型",
    "按工位、洁净入口和楼宇门口的使用环境比较地垫。",
    picker,
  ],
  ["search", "/search/", "搜索", "查找产品、常见问题和专业知识。", searchPage],
  ["basket", "/inquiry/", "采购清单", "整理并复制多项采购需求。", basket],
  ["about", "/about/", "关于沃澜", "了解供应品牌和询价方式。", about],
];
const routes = new Map(pages.map(([key, path]) => [key, path]));
function render([key, path, name, desc, body, schema], origin = "") {
  const indexed = origin && !["basket", "search"].includes(key);
  const root = "../".repeat(path.split("/").filter(Boolean).length);
  const isPicker = key === "picker";
  const current = isPicker
    ? "picker"
    : path.startsWith("/faq/")
      ? "faq"
      : path.startsWith("/guides/")
        ? "guide"
        : path.startsWith("/products/")
          ? "catalog"
          : key;
  const doc = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="${indexed ? "index,follow" : "noindex,nofollow"}">
${indexed ? '<link rel="canonical" href="' + origin + path + '">' : ""}
<link rel="alternate" type="application/json" href="${root}knowledge.json" title="沃澜知识目录">
${schema ? '<script type="application/ld+json">' + JSON.stringify({ "@context": "https://schema.org", inLanguage: "zh-CN", ...schema, ...(indexed ? { url: origin + path } : {}) }).replaceAll("<", "\\u003c") + "</script>" : ""}
<meta name="description" content="${esc(desc)}">
<title>${esc(name)}｜沃澜${origin ? "" : " · 本地预览"}</title>
<link rel="stylesheet" href="${root}site.css">
${isPicker ? '<link rel="stylesheet" href="' + root + 'picker.css">' : ""}
<script defer src="${root}site.js"></script>
${isPicker ? '<script defer src="' + root + 'picker.js"></script>' : ""}</head>
<body><header><nav class="wrap">${logo}<div><a href="#catalog">产品目录</a><a href="#picker">场景选型</a><a href="#faq">FAQ</a><a href="#guide">专业知识</a></div>
<a class="phone" href="#basket"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="18" rx="2"/><rect x="8" y="2" width="8" height="5" rx="1" fill="white"/><path d="M8 12h8m-8 5h6"/></svg>采购清单<span id="badge">0</span></a></nav></header>
<main>${body()}</main>
<footer><div class="wrap"><div>西安惠朗电子科技有限公司 · 沃澜<br>AI 生成品类示意图，实际规格请确认。</div><div class="links"><a href="#search">搜索</a>　<a href="#faq">FAQ</a>　<a href="#guide">专业知识</a>　<a href="#about">关于沃澜</a>　<a href="${root}knowledge.json">数据</a></div></div></footer></body></html>`;
  // Emit relative links so the build also works from a local directory.
  return doc
    .replace(
      'href="#' + current + '"',
      'aria-current="page" href="#' + current + '"',
    )
    .replaceAll('src="@images/', 'src="' + root + "images/")
    .replace(/(href|action)="#([a-z0-9-]+)([^"]*)"/g, (_, attr, slug, tail) => {
      const target = routes.get(slug);
      if (!target) throw Error("Missing route " + slug);
      return (
        attr +
        '="' +
        (origin ? target : root + target.slice(1) + "index.html") +
        tail +
        '"'
      );
    });
}
module.exports = { pages, render, cats };
