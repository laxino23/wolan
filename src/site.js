(() => {
  const reveal = () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.tagName === "DETAILS") {
      target.open = true;
      target.scrollIntoView({ block: "start" });
    }
  };
  reveal();
  window.addEventListener("hashchange", reveal);
  const get = (id) => document.getElementById(id);
  const msg = get("msg"),
    draft = get("draft");
  function read(key, fallback) {
    try {
      return JSON.parse(sessionStorage.getItem("wolan:" + key)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function write(key, value) {
    try {
      sessionStorage.setItem("wolan:" + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
  const basket = () => read("basket", []);
  const updateBadge = () => {
    get("badge").textContent = basket().length;
  };
  if (get("results")) {
    const field = document.querySelector("[name=q]");
    field.value = new URLSearchParams(location.search).get("q") || "";
    const clean = (s) =>
      s.normalize("NFKC").toLowerCase().replaceAll("黏尘", "粘尘").trim();

    const rows = [...document.querySelectorAll("[data-terms]")];
    function filter() {
      const query = field.value;
      const terms = clean(query)
        .split(/[^\p{L}\p{N}-]+/u)
        .filter(Boolean);
      for (const row of rows) {
        row.hidden =
          (!terms.length && !row.hasAttribute("data-category")) ||
          !terms.every((t) => clean(row.dataset.terms).includes(t));
        if (clean(row.querySelector("b").textContent) === clean(query))
          get("results").prepend(row);
      }
      const n = rows.filter((r) => !r.hidden).length;
      get("count").textContent = n + " 个匹配";
      document.querySelector(".none").hidden = n > 0;
    }
    filter();
    field.addEventListener("input", filter);
    field.form.addEventListener("submit", (e) => {
      e.preventDefault();
      filter();
      history.replaceState(null, "", "?q=" + encodeURIComponent(field.value));
    });
  }
  if (get("copy"))
    get("copy").onclick = async () => {
      try {
        await navigator.clipboard.writeText(draft.value);
        msg.textContent = "已复制，尚未发送。";
      } catch {
        draft.focus();
        draft.select();
        msg.textContent = "已选中，请手动复制。";
      }
    };
  const save = document.querySelector("[data-save]");
  if (save) {
    const { save: id, name } = save.dataset;
    const existing = basket().find((x) => x.id === id);
    const selection = read("selection", null);
    const selected =
      selection &&
      location.pathname.includes("/products/" + selection.path + "/");
    if (selected) {
      draft.value = selection.draft;
      write("selection", null);
      msg.textContent = "已带入场景选型信息，可继续补充。";
    } else draft.value = read(id, existing?.draft ?? draft.value);
    if (existing) save.textContent = "更新采购清单";
    draft.oninput = () => {
      write(id, draft.value);
      msg.textContent = "";
    };
    save.onclick = () => {
      if (!draft.value.trim()) {
        msg.textContent = "请先填写询价需求。";
        return;
      }
      const next = basket().filter((x) => x.id !== id);
      next.push({ id, name, draft: draft.value });
      if (!write("basket", next)) {
        msg.textContent = "无法暂存，请直接复制。";
        return;
      }
      write(id, draft.value);
      updateBadge();
      if (matchMedia("(prefers-reduced-motion: no-preference)").matches)
        get("badge").animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.28)" },
            { transform: "scale(1)" },
          ],
          { duration: 240 },
        );
      save.textContent = "更新采购清单";
      const link = document.createElement("a");
      link.href = document.querySelector(".phone").href;
      link.textContent = "查看采购清单 ›";
      msg.replaceChildren("已保存。", link);
    };
  }
  function showBasket() {
    if (!get("basket")) return;
    const items = basket();
    get("basket").hidden = !items.length;
    get("empty").hidden = !!items.length;
    draft.value = items
      .map((x, i) => i + 1 + "．" + x.name + "（" + x.id + "）\n" + x.draft)
      .join("\n\n");
    get("entries").replaceChildren(
      ...items.map((x) => {
        const row = document.createElement("div"),
          btn = document.createElement("button");
        row.className = "row";
        row.textContent = x.name + "　" + x.id;
        btn.textContent = "移出清单";
        btn.onclick = () => {
          if (
            !write(
              "basket",
              basket().filter((y) => y.id !== x.id),
            )
          ) {
            msg.textContent = "暂存不可用。";
            return;
          }
          msg.textContent = "已移出，产品页仍保留草稿。";
          showBasket();
          updateBadge();
        };
        row.append(btn);
        return row;
      }),
    );
  }
  window.addEventListener("pageshow", () => {
    updateBadge();
    showBasket();
  });
})();
