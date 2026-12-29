// DEVLOG: список записей и сама запись (devlog.html#адрес). Тексты лежат в data/posts.js.
{
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
  const toHtml = (text) => text.replace(/\r/g, "").replace(/^(## .+)\n(?!\n)/gm, "$1\n\n").replace(/^(?!- )(.+)\n(?=- )/gm, "$1\n\n").trim().split(/\n\s*\n/).map((block) =>
    block.startsWith("## ") ? `<h2>${inline(block.slice(3))}</h2>`
    : block.startsWith("- ") ? `<ul>${block.split("\n").map((l) => `<li>${inline(l.replace(/^- /, ""))}</li>`).join("")}</ul>`
    : `<p>${inline(block.replace(/\n/g, " "))}</p>`).join("");

  const draw = () => {
    const p = POSTS.find((x) => x.slug === decodeURIComponent(location.hash.slice(1)));
    document.title = p ? `${p.title} - Industrium` : "Devlog - Industrium";
    $("#main").innerHTML = p
      ? `<a class="back" href="#all">← All entries</a><article class="post"><h1>${esc(p.title)}</h1><p><time datetime="${esc(p.date)}">${niceDate(p.date)}</time></p><img src="${esc(p.image)}" alt="">${toHtml(p.text)}</article>`
      : `<div class="row"><h1>Devlog</h1></div><div class="news">${postCards(POSTS)}</div>`;
    scrollTo({ top: 0, behavior: "instant" });
  };
  addEventListener("hashchange", draw);
  draw();
}
