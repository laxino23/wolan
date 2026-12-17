const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const poly = (d, f, s = "none", w = 1) =>
  `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const line = (d, s, w) => poly(d, "none", s, w);
const e = (x, y, r, h, f, s = "none", w = 1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const rect = (x, y, w, h, c, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const ink = "#17374a",
  dark = "#0b525e",
  t = "#14888a",
  a = "#48b3af",
  l = "#9bdbd5",
  silver = "#b0c9d0",
  light = "#e0eeee",
  y = "#ffb14d",
  white = "#fff";
const box = (x, z, w, h, c, d, f) =>
  poly(`M${x} ${z}l${w} ${w * 0.32}v${h}l-${w} -${w * 0.32}Z`, c) +
  poly(`M${x + w} ${z + w * 0.32}l32 -16v${h}l-32 16Z`, d) +
  poly(`M${x} ${z}l32 -16 ${w} ${w * 0.32} -32 16Z`, f);
const cyl = (x, z, w, h, c, d) =>
  rect(x - w, z, 2 * w, h, c) +
  e(x, z + h, w, w * 0.32, c) +
  e(x, z, w, w * 0.32, d);
const ring = (x, z, r, h, c, d) =>
  cyl(x, z, r, h, c, d) +
  e(x, z, r * 0.69, r * 0.21, ink) +
  e(x, z + 2, r * 0.61, r * 0.16, "#eef5f6");
let arts = [
  e(49, 98, 8, 10, ink) +
    poly("M31 31L87 47 82 109 39 95Z", t) +
    poly("M87 47L116 31 109 90 82 109Z", dark) +
    e(104, 95, 8, 11, ink) +
    e(106, 95, 4, 6, silver) +
    line("M38 46l6 42M78 57l-3 37", a, 2) +
    box(28, 29, 57, 7, dark, ink, a) +
    box(39, 25, 45, 3, t, dark, l) +
    line("M56 18V12l18 6v5", dark, 4) +
    poly("M46 51l22 6 -1 9 -20 -6z", white) +
    line("M50 56l11 3", t, 2),
  poly("M7 73L59 34 139 55 90 100 7 79Z", ink) +
    poly("M7 73L59 31 139 55 90 94Z", dark) +
    poly("M15 71L60 36 131 56 89 88Z", t) +
    seq(14, (i) =>
      line(
        "M" + (21 + i * 4.8) + " " + (70 + i * 1.22) + "l38 -30",
        i % 2 ? dark : a,
        2,
      ),
    ) +
    poly("M11 73l78 20 3-3 -78-20Z", y),
  seq(4, (i) => box(12, 72 - i * 5, 85, 4, i % 2 ? t : a, dark, l)) +
    poly("M12 57L57 24 137 43 97 84Z", "#69c4d2") +
    poly("M12 57L57 24 99 34Q73 54 74 71Z", "#a1dfe7") +
    poly("M74 71Q72 41 95 16Q90 35 137 43Z", white, "#c0dde0") +
    poly("M74 71Q98 65 137 43Q91 57 95 16Z", "#d2eeef") +
    poly("M15 57l10-7 7 3 -10 6Z", y),
  ring(69, 77, 57, 9, ink, silver) +
    ring(69, 74, 51, 5, dark, a) +
    ring(69, 72, 43, 4, ink, light) +
    ring(79, 39, 46, 7, dark, silver) +
    e(79, 39, 40, 12, "none", y, 2) +
    e(79, 39, 34, 10, "none", dark, 1),
  line(
    "M76 73v20m0 0l-31-3m31 3 -18 11m18-11 26 9M76 93l27-8M76 93l-6-10",
    ink,
    4,
  ) +
    [
      [45, 93],
      [58, 107],
      [102, 105],
      [103, 88],
      [70, 86],
    ]
      .map(([x, z]) => e(x, z, 4, 4, ink))
      .join("") +
    rect(71, 66, 10, 22, silver) +
    rect(69, 73, 14, 12, dark) +
    line("M59 25v36", ink, 6) +
    box(39, 16, 43, 31, dark, ink, t)
      .replace("32 -16", "8 -4")
      .replace("-32 16", "-8 4")
      .replace("32 -16", "8 -4")
      .replace("-32 16", "-8 4") +
    poly("M39 16L78 27 78 54 39 43Z", t) +
    line("M43 18L78 28", a, 2) +
    box(36, 58, 46, 9, dark, ink, t) +
    line("M40 58l42 13 28-14", a, 2) +
    line("M83 79l14-5", ink, 3) +
    e(98, 74, 4, 2, y),
  box(19, 70, 80, 12, ink, dark, silver) +
    box(22, 63, 75, 6, light, silver, white) +
    box(36, 31, 60, 30, t, dark, a) +
    poly("M42 47l49 15v7L42 54Z", ink) +
    poly("M42 50l45 14 -15 12 -45-14Z", white) +
    line("M50 42l18 5", l, 3) +
    e(84, 52, 4, 3, y) +
    line("M112 62L118 20 59 3", ink, 5) +
    line("M115 19L76 8", t, 7),
  rect(49, 93, 9, 15, ink) +
    rect(88, 93, 9, 15, ink) +
    cyl(73, 81, 29, 15, dark, t) +
    cyl(73, 40, 23, 38, t, a) +
    seq(9, (i) => line("M" + (53 + i * 5) + " 44v31", i % 2 ? a : dark, 2)) +
    cyl(73, 36, 26, 8, dark, t) +
    cyl(73, 30, 21, 6, t, a) +
    line("M62 30V16q0-7 7-7h10q6 0 6 7v13", ink, 5) +
    rect(63, 52, 21, 11, light, 1) +
    line("M66 56h13", ink, 1) +
    line("M66 59h8", y, 1.5) +
    line("M95 90h23V63", dark, 17) +
    cyl(118, 61, 13, 6, t, a) +
    e(118, 61, 9, 3, ink) +
    line("M51 40C28 20 29 75 26 81", ink, 3),
  '<g transform="rotate(12 80 60)">' +
    rect(52, 10, 55, 86, dark, 2) +
    rect(52, 16, 55, 6, y) +
    '</g><g transform="rotate(-10 60 60)">' +
    rect(37, 16, 61, 88, silver, 2) +
    rect(37, 14, 60, 88, light, 2) +
    rect(37, 19, 60, 11, t) +
    seq(10, (i) => line("M" + (40 + i * 5.5) + " 22l3 5", l, 1.2)) +
    rect(45, 40, 44, 39, white) +
    seq(4, (i) => line("M50 " + (48 + i * 6) + "h32", silver, 1)) +
    seq(14, (i) => line("M" + (53 + i * 2) + " 84v8", ink, i % 3 ? 1 : 2)) +
    "</g>",
];
const icon = (i) =>
  `<svg aria-hidden="true" viewBox="0 0 148 120">${e(75, 99, 50, 7, "#163a4c", "none").replace("<ellipse", '<ellipse opacity=".07"')}${arts[i]}</svg>`;
const blue = "#96dfdf",
  bright = "#defffa",
  faded = "#559caa";
function layer(z, r, h, inner, accent = false) {
  const stroke = accent ? y : blue;
  let top =
    e(240, z, r, r * 0.302, "#0c4858", stroke, 1.3) +
    e(240, z, inner, inner * 0.302, "#0b3d50", stroke, 1.3);
  let side = poly(
    `M${240 - r} ${z}v${h}a${r} ${r * 0.302} 0 0 0 ${2 * r} 0v-${h}`,
    "#175665",
    stroke,
  );
  let stripes = seq(96, (i) => {
    let ang = (i * Math.PI) / 96;
    return line(
      "M" +
        (240 + r * Math.cos(ang)) +
        " " +
        (z + r * 0.302 * Math.sin(ang)) +
        "v" +
        h,
      i % 4 === 0 ? stroke : faded,
      0.55,
    );
  });
  return (
    side +
    stripes +
    top +
    seq(accent ? 7 : 3, (i) =>
      e(
        240,
        z,
        inner + 5 + 4 * i,
        (inner + 5 + 4 * i) * 0.302,
        "none",
        accent ? "#f3b971" : faded,
        0.65,
      ),
    )
  );
}
const hero = `<svg class="plan" viewBox="0 0 520 330" fill="none" aria-hidden="true">
<g stroke="${faded}" stroke-width=".8" stroke-dasharray="5 5"><path d="M86 89V221M394 89V221M240 3V322M0 165H487M140 94V228M340 94V228"/><ellipse cx="240" cy="230" rx="199" ry="60"/></g>
${layer(235, 96, 10, 77)}${layer(158, 132, 19, 97, true)}${layer(82, 154, 12, 133)}
${seq(16, (i) => {
  let ang = (i * Math.PI) / 8;
  return line(
    "M" +
      (240 + 149 * Math.cos(ang)) +
      " " +
      (82 + 45 * Math.sin(ang)) +
      "l" +
      9 * Math.cos(ang) +
      " " +
      2.72 * Math.sin(ang),
    bright,
    1,
  );
})}
<path d="M85 86V23M395 86V23M86 31H394M81 36l10-10M389 36l10-10M140 92h200m-205 5 10-10m190 10 10-10M86 231v75M394 231v75M86 296H394M81 301l10-10m298 10 10-10" stroke="${blue}" stroke-width=".85"/>
<path d="M345 112l73-39h66M353 187l65-37h66M315 250l103-30h66" stroke="${blue}" stroke-width="1"/>
${[
  [345, 112],
  [353, 187],
  [315, 250],
]
  .map((p) => e(...p, 3, 3, y))
  .join("")}
<g fill="${bright}" font-size="13" font-family="PingFang SC,sans-serif"><text x="429" y="65">外环</text><text x="423" y="142">缠绕体</text><text x="429" y="212">内环</text></g></svg>`;
module.exports = { icon, hero };
