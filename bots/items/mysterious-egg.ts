/// name: Mysterious Egg
/// desc: Farm the seven Seven Deadly Dragons keys and hand in Mysterious Chest (6171) for the Mysterious Egg, choosing the egg over the Elemental DragonSlayer rows.

const QUEST = 6171;
const EGG = 42497;

// The egg is free from AQW's BuyBack page if this pet is already owned, and the
// pet is what the egg hatches into - so a character that got it the story way
// never needs the seven keys at all. That is a note, not a stop: owning the pet
// is worth checking before a seven-dragon tour.
const PET = "Manticore Cub Pet";

// The Sloth key only drops while the hazmat suit is equipped, and the suit is a
// temp item off two map objects in the same map (quest 5944 protective gear).
const SUIT_QUEST = 5944;
const SUIT = 40710;
const SUIT_PARTS = [
  { item: 40664, mapItem: 5381 },
  { item: 40665, mapItem: 5380 },
];
const SLOTH_MAP = "sloth";

type Key = {
  item: number;
  name: string;
  monster: string;
  map: string;
  cell?: string;
  pad?: string;
};

const KEYS: Key[] = [
  { item: 40630, name: "Key of Pride", monster: "Valsarian", map: "pride", cell: "r13", pad: "Left" },
  { item: 40631, name: "Key of Gluttony", monster: "Deflated Glutus", map: "gluttony", cell: "Enter2", pad: "Top" },
  { item: 40691, name: "Key of Greed", monster: "Goregold", map: "greed", cell: "r16", pad: "Left" },
  { item: 40712, name: "Key of Sloth", monster: "Phlegnn", map: SLOTH_MAP },
  { item: 40901, name: "Key of Lust", monster: "Lascivia", map: "lust" },
  { item: 40975, name: "Key of Envy", monster: "Maloth", map: "maloth" },
  { item: 42116, name: "Key of Wrath", monster: "Gorgorath", map: "wrath" },
];

function held(idOrName: number | string): number {
  return (bot.itemState(idOrName) as { qty?: number }).qty || 0;
}

function owns(idOrName: number | string): boolean {
  const record = bot.itemState(idOrName) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

// The suit is worn, not carried: a temp item the character equips, and the Sloth
// key does not drop without it on.
function hazmat(): void {
  if (held(SUIT) < 1) {
    const part = SUIT_PARTS[0].item;
    bot.questPlan(SUIT_QUEST, {
      [String(part)]: [{ gather: { id: SUIT_PARTS[0].mapItem, map: SLOTH_MAP, qty: 1 } }],
      [String(SUIT_PARTS[1].item)]: [{ gather: { id: SUIT_PARTS[1].mapItem, map: SLOTH_MAP, qty: 1 } }],
    });
  }
  if (held(SUIT) < 1) {
    stopRun("mysterious egg: quest " + SUIT_QUEST + " paid no hazmat suit (item " + SUIT + ")");
  }
  bot.equip(SUIT);
}

if (owns(EGG)) {
  bot.notify("Mysterious Egg: already in the bag");
} else {
  if (owns(PET)) {
    bot.notify(
      "Mysterious Egg: this character owns the " +
        PET +
        " — the egg is free on aq.com > Account > Manage Account > Buy Back, and that is faster than seven dragons"
    );
  }

  const quest = bot.quest(QUEST);
  if (quest.available() !== true && quest.active() !== true) {
    stopRun("mysterious egg: quest " + QUEST + " is not open on this character");
  }
  if (quest.active() !== true) quest.accept();

  for (const key of KEYS) {
    if (owns(key.item)) continue;
    if (key.item === 40712) hazmat();
    bot.notify("Mysterious Egg: " + key.name);
    bot.farm({
      item: key.item,
      monster: key.monster,
      map: key.map,
      cell: key.cell,
      pad: key.pad,
      timeout: 1800,
    });
    if (!owns(key.item)) {
      stopRun(
        "mysterious egg: " + key.name + " is still missing after " + key.monster + " in " + key.map
      );
    }
  }

  // The reward list is eleven rows of Elemental DragonSlayer gear with the egg
  // last, and `choice` is the reward's own item id - so the egg is named, not
  // counted to.
  if (quest.ready() !== true) {
    let short = "";
    for (const req of (bot.quest(QUEST).wants() as Array<{ name: string; have: number; need: number }>)) {
      short += (short === "" ? "" : ", ") + req.name + " " + req.have + "/" + req.need;
    }
    stopRun("mysterious egg: " + QUEST + " will not take the keys (" + short + ")");
  }
  quest.turnIn(EGG);

  if (owns(EGG)) {
    bot.notify("Mysterious Egg: in the bag");
  } else {
    stopRun("mysterious egg: " + QUEST + " turned in and item " + EGG + " is in neither the bag nor the bank");
  }
}
