const scenes = [
  [
    "流水线久站",
    "先区分固定工位和多工位连铺。两者可以同时成立，询价时可以要求兼顾。",
    "是否有推车经过",
    ["暂不确定", "需要推车通过", "仅人员通行"],
    [
      "抗疲劳地垫",
      "单个站立工位，关注脚下缓冲。",
      "站立范围、厚度、边缘过渡、面层纹理",
    ],
    [
      "拼接地垫",
      "连续铺装或局部更换，关注接缝及收边。",
      "单片有效尺寸、拼接方向、边条、缓冲要求",
    ],
  ],
  [
    "洁净入口",
    "先确定现场希望如何维护垫面，再决定用什么计量单位询价。",
    "主要通行对象",
    ["暂不确定", "人员穿鞋套", "人员穿工作鞋", "人员及推车"],
    [
      "可撕式粘尘垫",
      "按层揭除，需持续补充耗材。",
      "长宽、每本层数、每箱本数、粘性",
    ],
    [
      "可水洗除尘垫",
      "清洗后继续使用，需要清洗和晾干安排。",
      "长宽、材质、清洗方法、防滑底",
    ],
  ],
  [
    "楼宇门口",
    "先量门扇开启时的净空，再看入口是平铺还是预留了凹槽。",
    "安装位置",
    ["暂不确定", "直接平铺", "预留凹槽"],
    [
      "刮泥吸水地垫",
      "重点看雨天带入的水分和泥沙。",
      "成品厚度、底背、刮泥与吸水需求",
    ],
    [
      "铝合金入口地垫",
      "重点看型材与入口地面如何衔接。",
      "凹槽尺寸、刮泥条、排水、推车荷载",
    ],
  ],
  [
    "车间有油污",
    "油品种类和接触时长会影响选型。先核实耐油及防滑依据，再比较铺装方式。",
    "地面接触情况",
    ["暂不确定", "偶尔溅油", "经常接触油污"],
    [
      "耐油防滑地垫",
      "先核实接触介质以及表面防滑需求。",
      "油品、接触时间、防滑依据、清洗方式",
    ],
    [
      "抗疲劳地垫（需核实耐油性）",
      "久站场景还需缓冲，普通款的耐油性能未知。",
      "耐油和防滑资料、缓冲厚度、边缘过渡",
    ],
  ],
];
const el = (id) => document.getElementById(id),
  memory = new Map();
let i = 0,
  j = 0;
function save() {
  memory.set(i, [el("size").value, el("opt").value]);
  memory.set(i + "-" + j, el("qty").value);
}
function show() {
  let s = scenes[i];
  el("scenes").innerHTML = scenes
    .map(
      (x, n) =>
        '<button aria-pressed="' +
        (n === i) +
        '" data-scene="' +
        n +
        '">' +
        x[0] +
        "</button>",
    )
    .join("");
  el("intro").textContent = s[1];
  el("pair").innerHTML = s
    .slice(4)
    .map(
      ([name, desc, ask], n) =>
        '<div class="' +
        (j === n ? "chosen" : "") +
        '"><b>' +
        name +
        "</b><p>" +
        desc +
        '</p><small>询价前核对</small><span class="check">' +
        ask +
        '</span><br><button data-dir="' +
        n +
        '" aria-pressed="' +
        (j === n) +
        '">' +
        (n === j ? "已选此项" : "选择此项") +
        "</button></div>",
    )
    .join("");
  el("ask").textContent = s[2];
  el("opt").innerHTML = s[3].map((x) => "<option>" + x + "</option>").join("");
  let v = [...(memory.get(i) || ["", s[3][0]]), memory.get(i + "-" + j) || ""];
  ["size", "opt", "qty"].forEach((k, n) => (el(k).value = v[n]));
  draft();
}
function draft() {
  let s = scenes[i],
    x = s[4 + j],
    v = (k) => el(k).value.trim() || "待确认";
  el("draft").value = [
    "您好，想咨询" + x[0] + "。",
    "使用场景：" + s[0],
    "位置或尺寸：" + v("size"),
    s[2] + "：" + v("opt"),
    "预计用量：" + v("qty"),
    "收货城市：" + v("city"),
    "请协助确认" + x[2] + "。",
    "请列明可供型号、计价单位、含税价、运费和交期。",
  ].join("\n");
  el("msg").textContent = "";
}
el("scenes").onclick = (e) => {
  if (e.target.dataset.scene != null) {
    save();
    i = Number(e.target.dataset.scene);
    j = 0;
    show();
    el("scenes").children[i].focus({ preventScroll: true });
  }
};
el("pair").onclick = (e) => {
  if (e.target.dataset.dir != null) {
    save();
    j = Number(e.target.dataset.dir);
    show();
    el("pair").querySelectorAll("button")[j].focus({ preventScroll: true });
  }
};
for (let k of ["size", "opt", "qty", "city"]) el(k).oninput = draft;
show();
const productPaths = [
  ["floor-mat/anti-fatigue-mat", "floor-mat/interlocking-mat"],
  ["dust-mat/pe-sticky-mat", "dust-mat/washable-dust-mat"],
  ["floor-mat/entrance-mat", "floor-mat/aluminum-entrance-mat"],
  ["floor-mat/oil-resistant-mat", "floor-mat/anti-fatigue-mat"],
];
el("openProduct").onclick = () => {
  const path = productPaths[i][j];
  try {
    sessionStorage.setItem(
      "wolan:selection",
      JSON.stringify({ path, draft: el("draft").value }),
    );
  } catch {
    el("msg").textContent = "无法跨页保留参数，请先复制询价单。";
    return;
  }
  location.href =
    "../../products/" +
    path +
    (location.pathname.endsWith("/") ? "/" : "/index.html");
};
