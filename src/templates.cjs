const { icon, hero } = require("./art.cjs");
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
const logo =
  '<a class="logo" href="#home"><svg viewBox="0 0 40 33" aria-hidden="true"><path fill="#087175" d="M0 1h10l10 19L30 1h10L23 32h-6Z"/><path fill="#44afa7" d="M14 1h12l-6 12Z"/></svg><b>VORLAN</b>沃澜</a>';
const pickerLink =
  '<a href="#picker" class="chooser">不确定选哪种？按场景比较地垫 ›</a>';
const picker =
  () => `<div class="wrap">${crumb("按场景选地垫")}<h1>地垫选型</h1><p class="introText">先选用途，再对照询价条件。具体型号和性能需核实。</p><div class="demo"><div class="start"><div><h3>这块垫子铺在哪里？</h3><p>选一个场景，看看需要核对什么。</p></div><div class="art">${icon(1)}${icon(2)}</div></div>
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
  `<form class="search" role="search" action="#search" method="get"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" name="q" required aria-label="搜索产品或场景" placeholder="搜产品、别名或使用场景" value="${esc(val)}"><button>搜索</button></form>`;
const row = (p, question = false) =>
  `<a class="row" href="#${p.slug}"><div>${question ? "<i>" + p.name + "</i>" + p.q : "<b>" + p.name + '</b><div class="sub">' + (p.scene || p.short) + "</div>"}</div>${arrow}</a>`;
const grid = () =>
  `<div class="grid">${cats.map((c) => `<a class="tile" href="#${c.slug}">${icon(c.i)}<h3>${c.name}</h3><span class="sub">${c.short}</span></a>`).join("")}</div>`;
const title = (s, n = "") =>
  `<div class="bar"><h2>${s}</h2><span>${n}</span></div>`;
const crumb = (s, c) =>
  `<div class="crumb"><a href="#home">首页</a> / ${c ? '<a href="#' + c.slug + '">' + c.name + "</a> / " : ""}${esc(s)}</div>`;
const askList = (arr) =>
  `<div class="rows">${arr.map((p) => row(p, true)).join("")}</div>`;
const home = () =>
  `<section class="hero"><div class="wrap"><div class="intro"><h1>工业品与办公后勤采购</h1><p>按规格、数量和收货地询价，服务全国企业采购。</p>${search()}<div class="try"><span>试试</span>${["流水线", "洁净室", "财务凭证", "物业"].map((k) => '<a href="#search?q=' + k + '">' + k + "</a>").join("")}</div></div>${hero}</div></section><div class="wrap"><section class="block" id="catalog">${title("产品目录", '<a class="link" href="#picker">按场景选地垫 ›</a>')}${grid()}</section><section class="block guides">${title("采购前，先看这几个问题", '<a class="link" href="#guide">全部指南 ›</a>')}${askList([all[1], all[9], all[16], all[40]])}</section></div>`;
const category = (c) =>
  `<div class="wrap">${crumb(c.name)}<section class="lead"><div><h1>${c.name}</h1><p>${c.hint}</p></div>${icon(c.i)}</section>${[1, 2].includes(c.i) ? pickerLink : ""}<div class="panel"><div class="rows">${c.items.map((p) => row(p)).join("")}</div></div><section class="block guides">${title("怎么选" + c.name + "？")}${askList(c.items.slice(0, 4))}</section></div>`;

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
  return `<div class="wrap">${crumb(p.name, c)}<div class="detail"><article><div class="label">采购条目　${p.id}</div><h1>${p.name}</h1><p class="introText">常见用途　${p.scene}</p><section class="note"><h2>${p.q}</h2><p>${p.a}</p></section><h2>询价前准备</h2><div class="spec">${p.spec.map((k) => "<span>" + k + "</span>").join("")}</div>${[1, 2].includes(c.i) ? pickerLink : ""}<p class="sub spaced">具体型号、供货范围、价格和交期需电话确认。${p.i === 6 ? "能效等级以具体型号资料为准。" : ""}</p></article><aside class="side"><h2>整理询价单</h2><div class="sub">直接填写已知信息，暂不确定的项目可以留空。</div><textarea id="draft" data-id="${p.id}" aria-label="中文询价单" rows="${Math.min(11, p.spec.length + 6)}">${esc(template)}</textarea><div class="actions"><button class="act" id="copy">复制询价单</button><button class="act second" data-save="${p.id}" data-name="${p.name}">加入采购清单</button></div><p role="status" id="msg"></p><p class="sub">原型体验，填写后不会发送给商家。</p></aside></div><section class="block guides">${title("同类条目", '<a href="#' + c.slug + '">查看全部 ›</a>')}<div class="rows">${c.items
    .filter((x) => x !== p)
    .slice(0, 4)
    .map((p) => row(p))
    .join("")}</div></section></div>`;
}
const guide = () =>
  '<div class="wrap">' +
  crumb("选型指南") +
  "<h1>选型指南</h1>" +
  pickerLink +
  cats
    .map(
      (c) =>
        '<section class="block">' +
        title(c.name) +
        askList(c.items) +
        "</section>",
    )
    .join("") +
  "</div>";
const searchPage =
  () => `<div class="wrap">${crumb("搜索产品")}<h1>搜索产品</h1><div class="spaced">${search()}</div>
<section class="block">${title("搜索结果", '<span id="count"></span>')}
<div class="rows" id="results">${[...cats, ...all].map((p) => row(p).replace('class="row"', `class="row" data-terms="${esc([p.name, p.id, p.scene, p.short, p.hint, cats[p.i].name, ...p.aliases, ...(p.spec || []), p.q].join(" "))}"`)).join("")}</div><div class="none" hidden>没有匹配的条目。试试常用简称或使用场景。<br><a class="link" href="#catalog">浏览全部品类</a></div></section></div>`;
const about = () =>
  `<div class="wrap">${crumb("关于沃澜")}<article class="prose"><h1>关于沃澜</h1><h2>西安惠朗电子科技有限公司</h2><p>沃澜是西安惠朗电子科技有限公司旗下的供应品牌，面向企业提供工业品、车间用品和办公后勤用品的选型与询价服务。</p><h2>如何询价？</h2><p>从产品目录选择所需条目，填写已知的规格、数量、收货城市和到货时间。多项采购可以汇总到一张清单。</p><p>此为本地演示，产品插图用于识别品类。具体型号、是否可供、起订量、运费和交期需逐项核实。</p><a class="chooser" href="#catalog">浏览产品目录 ›</a></article></div>`;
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
  ...cats.map((c) => [c.slug, c.path, c.name, c.hint, () => category(c)]),
  ...all.map((p) => [
    p.slug,
    p.path,
    p.name + " · 规格与询价",
    p.a,
    () => detail(p),
  ]),
  ["guide", "/guides/", "选型指南", "按品类浏览采购问题。", guide],
  [
    "picker",
    "/guides/mats/",
    "地垫选型",
    "按工位、洁净入口和楼宇门口的使用环境比较地垫。",
    picker,
  ],
  [
    "search",
    "/search/",
    "搜索产品",
    "按名称、别名、编号和场景查找产品。",
    searchPage,
  ],
  ["basket", "/inquiry/", "采购清单", "整理并复制多项采购需求。", basket],
  ["about", "/about/", "关于沃澜", "了解供应品牌和询价方式。", about],
];
const routes = new Map(pages.map(([key, path]) => [key, path]));
function render([key, path, name, desc, body]) {
  const root = "../".repeat(path.split("/").filter(Boolean).length);
  const isPicker = key === "picker";
  const doc = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta name="description" content="${esc(desc)}">
<title>${esc(name)}｜沃澜 · 本地预览</title>
<link rel="stylesheet" href="${root}site.css">
${isPicker ? '<link rel="stylesheet" href="' + root + 'picker.css">' : ""}
<script defer src="${root}site.js"></script>
${isPicker ? '<script defer src="' + root + 'picker.js"></script>' : ""}</head>
<body><header><nav class="wrap">${logo}<div><a href="#catalog">产品目录</a><a href="#picker">场景选型</a><a href="#guide">选型指南</a><a href="#about">关于沃澜</a></div>
<a class="phone" href="#basket"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="18" rx="2"/><rect x="8" y="2" width="8" height="5" rx="1" fill="white"/><path d="M8 12h8m-8 5h6"/></svg>采购清单<span id="badge">0</span></a></nav></header>
<main>${body()}</main>
<footer><div class="wrap"><div>西安惠朗电子科技有限公司旗下品牌 · 沃澜<br>本地设计预览，询价单不会提交。</div><div class="links"><a href="#catalog">产品目录</a>　<a href="#search">搜索</a>　<a href="#picker">场景选型</a>　<a href="#guide">指南</a>　<a href="#about">关于沃澜</a></div></div></footer></body></html>`;
  // Emit relative links so the build also works from a local directory.
  return doc.replace(
    /(href|action)="#([a-z0-9-]+)([^"]*)"/g,
    (_, attr, slug, tail) => {
      const target = slug === "catalog" ? "/" : routes.get(slug);
      if (!target) throw Error("Missing route " + slug);
      return (
        attr +
        '="' +
        root +
        target.slice(1) +
        "index.html" +
        (slug === "catalog" ? "#catalog" : tail) +
        '"'
      );
    },
  );
}
module.exports = { pages, render };
