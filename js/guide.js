// РАЗДЕЛ BUILDINGS: список с поиском и страница здания (buildings.html#workshop).
// Числа лежат в data/game.js, описания и советы в data/texts.js.
{
  const PER_MINUTE = 30;   // один цикл в игре длится 2 секунды
  const KINDS = [["all", "All"], ["extractor", "Extractors"], ["generator", "Generators"], ["factory", "Factories"], ["research", "Research"], ["grid", "Power grid"], ["storage", "Storage"], ["seller", "Selling"]];
  const KIND = { extractor: "Extractor", generator: "Generator", factory: "Factory", research: "Research", grid: "Power grid", storage: "Storage", seller: "Selling" };
  const VIA = { Wire: "wire", Pipe: "liquid pipe", Conveyor: "item pipe" };
  const ERA = { 2: "8 Industrial Age researches", 3: "12 Advanced Age researches" };
  // что подвести, если у здания нет рецепта
  const JUST = {
    SolarPanel: "Only daylight. Connect a wire to take the power out.", WindTurbine: "Nothing at all. Connect a wire to take the power out.",
    PowerSplitter: "One wire with power on its input.", Battery: "A wire from your generators or from a pole.", PowerExport: "A wire with spare electricity.",
    ItemStorage: "An item pipe with goods. No electricity needed.", TruckDepot: "An item pipe with goods. No electricity needed.",
    LiquidStorage: "A liquid pipe. No electricity needed.", LiquidTruckDepot: "A liquid pipe. No electricity needed.",
  };

  const unique = (list) => [...new Set(list)];
  const LIST = BUILDINGS.map((b) => {
    const [about, tip, alias] = INFO[b.id] || [b.summary || "", "", ""];
    const recipes = b.recipes.slice().sort((x, y) => (x.node ? x.node.cost : 0) - (y.node ? y.node.cost : 0));
    const takes = Object.keys(b.storage || {}).filter((r) => GAME.resources[r]);
    if (b.id === "PowerExport") takes.push("Electricity");
    return { ...b, about, tip, alias, takes, recipes,
      makes: unique(recipes.flatMap((r) => Object.keys(r.o))),
      needs: b.kind === "seller" ? [] : unique(recipes.flatMap((r) => Object.keys(r.i))) };
  });
  const bySlug = Object.fromEntries(LIST.map((b) => [b.slug, b]));

  // ---------- поиск: по зданиям, предметам и с опечатками ----------
  const typos = (a, b) => {
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row = next;
    }
    return row[b.length];
  };
  const match = (b, q) => {
    const name = b.name.toLowerCase(), low = (r) => resName(r).toLowerCase();
    const item = (list) => list.find((r) => low(r) === q) || list.find((r) => low(r).includes(q));
    const exact = (r) => (low(r) === q ? 5 : 0);
    if (name.startsWith(q)) return [100, ""];
    if (name.includes(q)) return [90, ""];
    let r = item(b.makes);
    if (r) return [80 + exact(r), "Makes " + resName(r)];
    if (b.alias.includes(q)) return [70, ""];
    r = item(b.needs);
    if (r) return [60 + exact(r), "Needs " + resName(r)];
    if (KIND[b.cat].toLowerCase().startsWith(q)) return [50, ""];
    r = item(b.takes);
    if (r) return [40, (b.kind !== "seller" ? "Stores " : resPrice(r) < 0 ? "Takes " : "Buys ") + resName(r)];
    return null;
  };
  const search = (text, kind) => {
    const pool = LIST.filter((b) => kind === "all" || b.cat === kind);
    const q = text.trim().toLowerCase().replace(/\s+/g, " ");
    if (!q) return pool.map((b) => ({ b, why: "" }));
    let hits = pool.map((b) => ({ b, m: match(b, q) })).filter((x) => x.m);
    if (!hits.length && q.length > 3) hits = pool.map((b) => {
      const words = (b.name + " " + b.alias + " " + b.makes.map(resName).join(" ")).toLowerCase().split(" ");
      const d = Math.min(...words.map((w) => typos(q, w)), typos(q, b.name.toLowerCase()));
      return { b, m: d <= (q.length > 6 ? 2 : 1) ? [10 - d, ""] : null };
    }).filter((x) => x.m);
    return hits.sort((x, y) => y.m[0] - x.m[0] || x.b.index - y.b.index).map((x) => ({ b: x.b, why: x.m[1] }));
  };

  // ---------- список ----------
  const q = $("#q");
  let kind = "all";
  const drawList = () => {
    const found = search(q.value, kind);
    $("#clear").hidden = !q.value;
    $("#cats").innerHTML = KINDS.map(([id, name]) => `<button type="button" data-kind="${id}" aria-pressed="${id === kind}">${name}</button>`).join("");
    $("#count").textContent = found.length === 1 ? "1 building" : found.length ? `${found.length} buildings` : `Nothing found. Check the spelling${kind === "all" ? "" : " or search in all kinds"}.`;
    $("#cards").innerHTML = found.map(({ b, why }) => `<a href="#${b.slug}"><span class="cover" style="${coverPos(b)}"></span><h2>${b.name}</h2>${why ? `<p class="why">${why}</p>` : ""}<p>${esc(b.about.split(/(?<=\.) /)[0])}</p><p class="cost">$${fmt(b.cost)}${b.node ? `, ${fmt(b.node.cost)} RP` : ", open from the start"}</p></a>`).join("");
  };
  q.addEventListener("input", drawList);
  q.addEventListener("keydown", (e) => { if (e.key === "Escape") { q.value = ""; drawList(); } });
  $("#clear").addEventListener("click", () => { q.value = ""; drawList(); q.focus(); });
  $("#cats").addEventListener("click", (e) => {
    if (!e.target.dataset.kind) return;
    kind = e.target.dataset.kind;
    drawList();
    $(`[data-kind="${kind}"]`).focus();
  });

  // ---------- страница здания ----------
  const links = (list) => list.map((b) => `<a href="#${b.slug}">${b.name}</a>`).join(", ");
  const good = (r, n, made) => `<span class="good${made ? " made" : ""}">${icon(r)}${fmt(n)}${r === "Electricity" ? " kW" : "×"} ${resName(r)}</span>`;
  const part = (title, html) => `<section class="part"><h2>${title}</h2>${html}</section>`;
  const powerLast = ([a], [b]) => (a === "Electricity") - (b === "Electricity");

  const recipe = (r, m) => {
    const goods = Object.entries(r.o).filter(([x]) => x !== "Electricity");
    const inputs = Object.entries(r.i).sort(powerLast);
    const made = `<div class="goods">${Object.entries(r.o).map(([x, n]) => good(x, amountOut(n, m), true)).join("")}</div>`;
    return `<div class="recipe">${inputs.length ? `<div class="turn"><div class="goods">${inputs.map(([x, n]) => good(x, amountIn(n, m))).join("")}</div><span class="pipe" role="img" aria-label="makes"></span>${made}</div>` : made}
      <p>Every 2 seconds${goods.length ? `, or ${goods.map(([x, n]) => `${fmt(amountOut(n, m) * PER_MINUTE)} ${resName(x)}`).join(", ")} per minute` : ""}.</p>
      ${r.node ? `<p class="lock">Needs research: ${r.node.name} (${fmt(r.node.cost)} RP)</p>` : ""}</div>`;
  };
  const perLevel = (b, l, i) => {
    if (b.splitter) return `${b.splitter[i]} outputs`;
    if (b.id === "PowerExport") return `Sells up to ${fmt(amountIn(b.recipes[0].i.Electricity, l.m))} kW`;
    if (b.id === "Battery") return `Holds ${fmt(b.storage.Electricity * l.m)} kW`;
    if (b.id === "ItemStorage") return `Holds ${fmt(b.storage.Coal * l.m)} of each item`;
    if (b.id === "LiquidStorage") return `Holds ${fmt(b.storage.Water * l.m)} L`;
    if (b.kind === "seller") return `Batch ×${l.m}`;
    if (b.recipes.length > 1) return `Speed ×${l.m}`;
    return Object.entries(b.recipes[0].o).map(([r, n]) => `${fmt(amountOut(n, l.m))}${r === "Electricity" ? " kW" : " " + resName(r)}`).join(", ");
  };

  const page = (b, level) => {
    const m = b.levels[level - 1].m, n = b.node;
    const first = n ? [...(n.req || []), ...(n.any ? [n.any.join(" or ")] : []), ...(ERA[n.era] ? [ERA[n.era]] : [])] : [];
    const goods = b.makes.filter((r) => r !== "Electricity" && r !== "Research");
    const starters = LIST.filter((x) => x.kind === "generator" && !x.node);
    return `<a class="back" href="#all">← All buildings</a>
    <div class="one">
      <div class="look">
        <div class="pic" role="img" aria-label="${b.name}, level ${level}" style="${levelPic(b, level)}"></div>
        <div class="levels" role="group" aria-label="Level">${b.levels.map((_, i) => `<button type="button" data-level="${i + 1}" aria-pressed="${level === i + 1}"><div class="pic" style="${levelPic(b, i + 1)}"></div>Level ${i + 1}</button>`).join("")}</div>
      </div>
      <div>
        <h1>${b.name}</h1>
        <p class="about">${esc(b.about)}</p>
        ${b.tip ? `<p class="tip"><b>Tip:</b> ${esc(b.tip)}</p>` : ""}
        <dl class="facts"><div><dt>Price</dt><dd>$${fmt(b.cost)}</dd></div><div><dt>Research</dt><dd>${n ? fmt(n.cost) + " RP" : "Not needed"}</dd></div><div><dt>Kind</dt><dd>${KIND[b.cat]}</dd></div></dl>
        ${b.makes.length ? part(`${b.recipes.length > 1 ? "Recipes" : "Recipe"}, level ${level}`, b.recipes.map((r) => recipe(r, m)).join("")) : ""}
        ${b.kind === "seller" && b.id !== "PowerExport" ? part(`What it buys, level ${level}`, `<ul class="things sold">${b.takes.slice().sort((x, y) => resPrice(x) - resPrice(y)).map((r) => `<li>${icon(r)}<div><b>${resName(r)}</b><span>Batch: ${fmt(amountOut(b.storage[r], m))}</span></div><b>${resPrice(r) < 0 ? `You pay $${-resPrice(r)}` : "$" + fmt(resPrice(r))}</b></li>`).join("")}</ul>`) : ""}
        ${b.kind === "storage" && b.takes.length > 1 ? part("What it stores", `<div class="goods">${b.takes.map((r) => `<span class="good">${icon(r)}${resName(r)}</span>`).join("")}</div>`) : ""}
        ${part("What it needs", `<ul class="things">${b.needs.sort((x, y) => powerLast([x], [y])).map((r) => `<li>${icon(r)}<div><b>${resName(r)}</b><span>Bring it by ${VIA[GAME.resources[r].via]}. ${r === "Electricity" ? `Any generator works. ${links(starters)} are open from the start.` : `Made in: ${links(LIST.filter((x) => x.makes.includes(r)))}.`}</span></div></li>`).join("")}${JUST[b.id] ? `<li class="text">${JUST[b.id]}</li>` : ""}</ul>`)}
        ${part("How to unlock", n ? `<p>Research <b>${n.name}</b> in the LAB for <b>${fmt(n.cost)} RP</b>.</p>${first.length ? `<p class="small">Before that you need: ${first.join(", ")}.</p>` : ""}` : `<p>It is open from the start. You only need $${fmt(b.cost)}.</p>`)}
        ${goods.length ? part("What to do with it", `<ul class="things">${goods.map((r) => {
          const users = LIST.filter((x) => x.needs.includes(r)), shop = LIST.find((x) => x.kind === "seller" && x.takes.includes(r)), p = resPrice(r);
          return `<li>${icon(r)}<div><b>${resName(r)}</b><span>${users.length ? `Use it in: ${links(users)}. ` : ""}${shop ? `${p < 0 ? `Getting rid of it costs $${-p} each in the ` : `Sells for $${fmt(p)} each in the `}${links([shop])}.` : ""}</span></div></li>`;
        }).join("")}</ul>`) : ""}
        ${part("Upgrades", `<ol class="steps">${b.levels.map((l, i) => `<li class="${level === i + 1 ? "now" : ""}"><b>Level ${i + 1}</b><b>${perLevel(b, l, i)}</b><span>${i ? `$${fmt(l.up)}${l.node ? ` and ${l.node.name} research (${fmt(l.node.cost)} RP)` : ""}` : "Comes with the building"}</span></li>`).join("")}</ol><p class="small">Numbers are without research bonuses.</p>`)}
      </div>
    </div>`;
  };

  let open = null, listY = 0;
  const box = $("#building");
  box.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-level]");
    if (!btn || !open) return;
    const y = scrollY;
    box.innerHTML = page(open, +btn.dataset.level);
    scrollTo({ top: y, behavior: "instant" });
    $(`[data-level="${btn.dataset.level}"]`, box).focus({ preventScroll: true });
  });
  const route = () => {
    const b = bySlug[decodeURIComponent(location.hash.slice(1))] || null;
    if (b === open && $("#cards").children.length) return;
    if (!open) listY = scrollY;
    open = b;
    $("#list").hidden = !!b;
    box.hidden = !b;
    box.innerHTML = b ? page(b, 1) : "";
    document.title = b ? `${b.name} - Industrium` : "Buildings - Industrium";
    if (!b) drawList();
    scrollTo({ top: b ? 0 : listY, behavior: "instant" });
  };
  addEventListener("hashchange", route);
  drawList();
  route();
}
