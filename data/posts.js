// ЗАПИСИ DEVLOG
//
// Новая запись: скопируй любой блок от { до }, вставь его первым и поменяй текст.
//   slug     адрес записи: маленькие английские буквы и дефисы
//   date     дата: год-месяц-день
//   image    картинка из папки img/shots
//   summary  одно-два предложения для карточки
//   text     сама запись. Пустая строка начинает новый абзац,
//            "## " в начале строки делает заголовок, "- " делает пункт списка.
//
const POSTS = [
  {
    slug: "diesel-levels-three-and-four",
    date: "2026-12-29",
    title: "Diesel gets two more levels",
    image: "img/shots/diesel.jpg",
    summary: "The Diesel Generator now goes up to level 4 and 1,800 kW. The Gasoline Generator steps back and becomes the small one.",
    text: `
The Diesel Generator used to stop at level 2. Now it has four levels, like most buildings.

## The new levels

- **Level 3** makes 1,200 kW. It gets four turbos, a second exhaust and a cooling block with three fans.
- **Level 4** makes 1,800 kW. It gets glowing coils, a control cabin and its own crane.

Pipes and wires stay connected when you upgrade.

## Mind the fuel

A level 4 generator burns 15 diesel every two seconds. One level 2 Oil Separator makes 14, so plan for a second one.

## Gasoline is the small one now

The Gasoline Generator was stronger than diesel at the top level, which made no sense. It now makes 200 kW at level 1 and 600 kW at level 4. If your factory runs on gasoline, check your power after this update.

All the numbers are on the [Buildings page](buildings.html#diesel-generator).
`,
  },
  {
    slug: "seven-new-buildings",
    date: "2026-12-29",
    title: "Seven new buildings",
    image: "img/shots/new-buildings.jpg",
    summary: "Wind turbines, a quarry, concrete, glass, a workshop and two ways to use what the Oil Separator leaves behind.",
    text: `
Rock, gasoline and plates used to have one use: you sold them. Now they are the start of something.

## New from the first minute

- **Wind Turbine** makes a little power day and night, with no fuel. Put one next to your solar panels and the first drill keeps digging in the dark.
- **Quarry** digs rock and sand at the same time. You can sell both, but there is a better idea.

## Rock and sand become goods

- **Concrete Plant** mixes rock and water into concrete.
- **Glass Furnace** melts sand into glass.

One Quarry feeds one Concrete Plant and one Glass Furnace of the same level, so the three of them make a neat little block.

## Plates become things people buy

The **Workshop** makes tools from iron plates right away. Cookware, windows and jewelry open with their own research.

## For oil factories

- **Gasoline Generator** burns gasoline. It is cheaper than a Diesel Generator, but weaker.
- **Waste Recycler** turns waste back into oil, so you stop paying to get rid of it.

All of them live in a new research branch or next to their neighbours, and every one has four levels. See the numbers on the [Buildings page](buildings.html).
`,
  },
  {
    slug: "pipes-that-glow",
    date: "2026-12-28",
    title: "Pipes that glow, one wire into twelve",
    image: "img/shots/truck-depot.jpg",
    summary: "Light now runs along working pipes, the Power Splitter tidies up your wires, and STATS tells you what is wrong.",
    text: `
## Pipes light up

When something flows through a pipe, short lights run along it in the direction of the flow, in the pipe's own colour. If a drill stops or a tank is full, the pipe goes dark. You can see the problem from across the map.

If you prefer it without lights, click the world name at the top of the screen and switch **Pipe lights** off.

## Power Splitter

One wire goes in, six come out. With upgrades it is eight, ten and twelve. It makes no power itself, but it saves you a forest of poles.

## STATS

A new button next to the tips. It shows money and power per minute, what every item is doing, and a list of machines that stand still with the reason: no wire, not enough power, nothing to work with, storage full.
`,
  },
  {
    slug: "start-with-one-coal-drill",
    date: "2026-12-20",
    title: "Start with one coal drill",
    image: "img/shots/first-factory.jpg",
    summary: "Every factory starts the same way: a drill, a solar panel and a lot of empty ground. Here is the first hour.",
    text: `
Every factory in Industrium starts the same way: one Coal Extractor, one Solar Panel and a lot of empty grass.

## The first hour

- **Dig coal.** Wire the Solar Panel to the Coal Extractor, then run an item pipe from the extractor to a Truck Depot.
- **Wait for the truck.** A depot sells only a full batch, so the first money takes a moment.
- **Build for the night.** Panels sleep when the sun goes down. A Wind Turbine or a Coal Power Plant does not.
- **Start your research.** A Research Station makes points while you build.

## Then it gets out of hand

Iron comes first: drill, furnace, caster, press. Then copper, oil, plastic and steel. The question stops being "can I keep the lights on" and becomes "how big can this get".

There is no correct layout. There is only the route from rock to profit that you can actually keep running.
`,
  },
  {
    slug: "every-level-looks-different",
    date: "2026-11-08",
    title: "You can see every upgrade",
    image: "img/shots/four-tiers.jpg",
    summary: "Most buildings have four levels, and each one looks bigger than the last. Why the look matters.",
    text: `
Most buildings in Industrium have four levels. An upgrade does more than add a number: it changes what the building looks like.

A first-level drill is a small rig on bare ground. By level four it glows at night and you can spot it from the other side of your plot.

## Why looks matter

Because the factory is the scoreboard. When you look across your land, you should see how far you have come without opening a menu.

## What it means for your layout

- **Leave some room.** The build grid shows how big a building can grow.
- **Power comes first.** A bigger machine needs more of it, so check your generators before you press Upgrade.
- **Feed it.** A faster furnace wants more ore. Upgrade the whole chain, not one link.
`,
  },
  {
    slug: "power-and-the-night",
    date: "2026-10-14",
    title: "Power, pipes and the night",
    image: "img/shots/night.jpg",
    summary: "Solar panels are cheap and quiet, until the sun goes down. How power shapes a factory.",
    text: `
Pipes move your goods, but power is what makes the whole factory run.

## Day and night

Solar panels are cheap, and they stop when the sun goes down. A factory built only on solar has a deadline every single day.

The fix is planning. Add a plant that does not care what time it is, or store the spare power in a Battery and use it at night.

## Three kinds of lines

- **Item pipes** carry solid things: ore, ingots, plates, plastic.
- **Liquid pipes** carry water, oil, steam, fuel and molten metal.
- **Wires** carry power. A wire that does not reach is a building that does not run.

## Keep it readable

A factory you cannot understand is a factory you cannot grow. Lay out power first, then the lines, then the buildings around them. Your future self will thank you.
`,
  },
];
