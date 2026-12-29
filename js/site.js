// ОБЩЕЕ ДЛЯ ВСЕХ СТРАНИЦ: ссылки, меню, подвал. Поменяй здесь, и поменяется на всём сайте.
const SITE = {
  play: "https://www.roblox.com/games/136848864741237/Industrium",
  author: "Markin6102",
  profile: "https://www.roblox.com/users/7262991371/profile/",
  menu: [["The game", "index.html"], ["Buildings", "buildings.html"], ["Devlog", "devlog.html"]],
  footTitle: "Start with one coal drill",
  footText: "Industrium is free to play on Roblox, up to 8 players on a server.",
};

// Дальше код, его трогать не нужно ------------------------------------------------

const $ = (s, root = document) => root.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (n) => Number(n).toLocaleString("en-US");

const BUILDINGS = GAME.buildings.map((b, index) => ({ ...b, index, slug: b.name.toLowerCase().replace(/ /g, "-") }));
const byId = Object.fromEntries(BUILDINGS.map((b) => [b.id, b]));
const resName = (r) => GAME.resources[r].name;
const resPrice = (r) => GAME.resources[r].price;
// как в игре: расход округляется вверх, выработка вниз
const amountIn = (n, m) => Math.ceil(n * m);
const amountOut = (n, m) => Math.floor(n * m);

// порядок иконок на листе img/icons.png (8 в ряд)
const ICONS = ["Electricity", "Research", "Coal", "Oil", "Water", "Steam", "IronOre", "CopperOre", "MoltenIron", "MoltenCopper", "MoltenGold", "IronIngot", "CopperIngot", "GoldIngot", "IronPlate", "CopperPlate", "GoldPlate", "Steel", "SteelPlate", "Plastic", "PlasticCasing", "Diesel", "Gasoline", "Residue", "RichSoil", "Rock", "Gold", "CopperWire", "Circuit", "Motor", "Robot", "Sand", "Concrete", "Glass", "Tools", "Cookware", "Window", "Jewelry"];
const at = (i, n) => (n > 1 ? (i / (n - 1)) * 100 : 0) + "%";
const icon = (r) => { const i = ICONS.indexOf(r); return `<i class="ico" aria-hidden="true" style="background-position:${at(i % 8, 8)} ${at(Math.floor(i / 8), 5)}"></i>`; };
const coverPos = (b) => `background-position:${at(b.index % 6, 6)} ${at(Math.floor(b.index / 6), 6)}`;
const levelPic = (b, level) => `background-image:url('img/buildings/${b.slug}.jpg');background-size:${b.levels.length * 100}% 100%;background-position:${at(level - 1, b.levels.length)} 0`;

const niceDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
const postCards = (list) => list.map((p) => `<a href="devlog.html#${esc(p.slug)}"><img src="${esc(p.image)}" alt="" loading="lazy"><time datetime="${esc(p.date)}">${niceDate(p.date)}</time><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></a>`).join("");

{
  const here = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
  $("#top").innerHTML = `<div class="wrap"><a class="mark" href="index.html">Industrium</a>
    <nav aria-label="Main">${SITE.menu.map(([name, href]) => `<a href="${href}"${href.replace(".html", "") === here ? ' aria-current="page"' : ""}>${esc(name)}</a>`).join("")}</nav>
    <a class="btn" href="${SITE.play}">Play on Roblox</a></div>`;
  $("#foot").innerHTML = `<div class="band wrap"><h2>${esc(SITE.footTitle)}</h2><p class="lead">${esc(SITE.footText)}</p>
    <p class="acts"><a class="btn" href="${SITE.play}">Play on Roblox</a></p>
    <p class="end"><span>Made by <a href="${SITE.profile}">${esc(SITE.author)}</a></span>${SITE.menu.map(([name, href]) => `<a href="${href}">${esc(name)}</a>`).join("")}</p></div>`;
}
