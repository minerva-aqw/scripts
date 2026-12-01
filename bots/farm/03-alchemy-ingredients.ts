/// name: Alchemy ingredients
/// desc: Farm every monster-dropped alchemy reagent to 30, the stack a potion craft asks for.

const QTY = 30;

const member = bot.me().upgraded === true;

// Every reagent the alchemy shop also sells is farmable somewhere; these are
// the drops. Chaos Entity (11482) and Fish Oil (11467) are shop-only and are
// left out. Dragon Scale is id 11475, not the other item of that name.
const DOOMATTER = member
  ? { item: 11477, monster: "Fear Feeder", map: "creepy", cell: "", pad: "" }
  : { item: 11477, monster: "Creature Creation", map: "maul", cell: "", pad: "" };

const REAGENTS = [
  { item: 11475, monster: "*", map: "lair", cell: "Hole", pad: "Center" },
  { item: 11478, monster: "*", map: "lair", cell: "Enter", pad: "Spawn" },
  { item: 11479, monster: "Lemurphant", map: "ravinetemple", cell: "", pad: "" },
  { item: 11474, monster: "Crashroom", map: "orecavern", cell: "", pad: "" },
  { item: 11473, monster: "Deathmole", map: "orecavern", cell: "", pad: "" },
  { item: 11481, monster: "Naga Baas", map: "orecavern", cell: "", pad: "" },
  { item: 11469, monster: "Swamp Frogdrake", map: "mudluk", cell: "", pad: "" },
  { item: 11476, monster: "Trollola Plant", map: "bloodtusk", cell: "", pad: "" },
  { item: 11470, monster: "Rhison", map: "bloodtusk", cell: "", pad: "" },
  { item: 11468, monster: "Living Fire", map: "mafic", cell: "", pad: "" },
  { item: 11471, monster: "Rock Roc", map: "roc", cell: "", pad: "" },
  { item: 11480, monster: "Skeleton Fighter", map: "deathsrealm", cell: "", pad: "" },
  DOOMATTER,
  // `twig` is members-only, so the tears are skipped rather than failing there.
  ...(member ? [{ item: 11472, monster: "Sweetish Fish", map: "twig", cell: "", pad: "" }] : []),
];

for (const reagent of REAGENTS) {
  bot.farm({
    item: reagent.item,
    qty: QTY,
    monster: reagent.monster,
    map: reagent.map,
    cell: reagent.cell,
    pad: reagent.pad,
  });
}

bot.notify("Alchemy ingredients: " + QTY + " of each farmable reagent");
