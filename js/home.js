// ГЛАВНАЯ СТРАНИЦА. Все числа берутся из data/game.js.

$(".hero .plain").textContent = `See all ${BUILDINGS.length} buildings`;
$("#wall-title").textContent = `${BUILDINGS.length} buildings, every recipe`;

// Конвейер: каждый предмет по порядку, список повторён дважды, чтобы лента шла без шва
{
  const goods = ICONS.filter((r) => r !== "Electricity" && r !== "Research").map((r) => `<span>${icon(r)}</span>`).join("");
  $("#belt").innerHTML = goods + goods;
}

// Первый завод: панель → бур → депо
{
  const PER_MINUTE = 30;   // один цикл в игре длится 2 секунды
  const solar = byId.SolarPanel, drill = byId.CoalDrill, depot = byId.TruckDepot;
  const level = { SolarPanel: 1, CoalDrill: 1, TruckDepot: 1 };
  const box = $("#toy");
  const unit = (b) => `<div class="pic" role="img" aria-label="${b.name}" id="pic-${b.id}"></div>
    <div class="unit"><h3>${b.name}</h3><p id="say-${b.id}"></p><button class="btn" type="button" data-up="${b.id}"></button></div>`;
  box.innerHTML = `<div class="line">${unit(solar)}<div class="wire" aria-hidden="true"></div>${unit(drill)}<div class="pipe" aria-hidden="true"></div>${unit(depot)}</div>
    <div class="money"><div><output id="income"></output></div><p id="note"></p><button type="button" data-up="">Start again</button></div>`;

  const mult = (b) => b.levels[level[b.id] - 1].m;
  const draw = () => {
    const power = amountOut(solar.recipes[0].o.Electricity, mult(solar));
    const need = amountIn(drill.recipes[0].i.Electricity, mult(drill));
    const works = power >= need;
    const coal = works ? amountOut(drill.recipes[0].o.Coal, mult(drill)) * PER_MINUTE : 0;
    const batch = amountOut(depot.storage.Coal, mult(depot));
    let spent = 0;
    for (const b of [solar, drill, depot]) {
      spent += b.cost + b.levels.slice(1, level[b.id]).reduce((s, l) => s + l.up, 0);
      $("#pic-" + b.id).style.cssText = levelPic(b, level[b.id]);
      const next = b.levels[level[b.id]], btn = $(`[data-up="${b.id}"]`);
      btn.disabled = !next;
      btn.textContent = next ? `Upgrade for $${fmt(next.up)}` : "Top level";
    }
    $("#say-SolarPanel").textContent = `Level ${level.SolarPanel}. Makes ${power} kW while the sun is up.`;
    $("#say-CoalDrill").textContent = works ? `Level ${level.CoalDrill}. Uses ${need} kW and digs ${fmt(coal)} coal per minute.` : `Level ${level.CoalDrill}. Stopped: it needs ${need} kW, but the panel makes only ${power}.`;
    $("#say-CoalDrill").className = works ? "" : "bad";
    $("#say-TruckDepot").textContent = `Level ${level.TruckDepot}. Sends a truck when it has ${batch} coal.`;
    $("#income").textContent = `$${fmt(coal * resPrice("Coal"))}`;
    $("#note").textContent = works
      ? `per minute. A truck leaves every ${Math.round(batch / coal * 60)} seconds. This factory cost you $${fmt(spent)}.`
      : `per minute. No power, no coal, no money. Upgrade the ${solar.name}.`;
    $(".line .pipe").classList.toggle("off", !works);
  };
  box.addEventListener("click", (e) => {
    const up = e.target.dataset.up;
    if (up === undefined) return;
    if (up) level[up]++; else for (const id in level) level[id] = 1;
    draw();
  });
  draw();
}

// Три куска железной руды на каждом шаге: сколько получается и сколько это стоит
{
  const steps = [[3, "IronOre", "IronDrill"], [4, "MoltenIron", "ElectricFurnace"], [2, "IronIngot", "IngotCaster"], [2, "IronPlate", "Press"], [1, "Tools", "Workshop"]];
  const worth = steps.map(([n, r]) => n * resPrice(r)), top = Math.max(...worth);
  $("#chain").innerHTML = steps.map(([n, r, b], i) => `<li>${icon(r)}<span><b>${n}× ${resName(r)}</b><small>${i ? "after the" : "from the"} <a href="buildings.html#${byId[b].slug}">${byId[b].name}</a></small></span><span class="bar" style="--w:${worth[i] / top * 100}%">$${fmt(worth[i])}</span></li>`).join("");
  $("#ore-from").textContent = "$" + worth[0];
  $("#ore-to").textContent = "$" + worth[worth.length - 1];
}

$("#wall").innerHTML = BUILDINGS.map((b) => `<a class="cover" href="buildings.html#${b.slug}" style="${coverPos(b)}" title="${b.name}" aria-label="${b.name}"></a>`).join("");
$("#news").innerHTML = postCards(POSTS.slice(0, 3));

// Нажал на снимок, и он открылся большим
{
  const big = $("#big");
  document.addEventListener("click", (e) => {
    const shot = e.target.closest(".shot");
    if (shot) { big.innerHTML = `<img src="${$("img", shot).getAttribute("src")}" alt="${esc($("img", shot).alt)}">`; big.showModal(); }
    else if (big.open) big.close();
  });
}
