/// name: Brightoak
/// desc: Complete the Brightoak arc of the Queen of Monsters saga: Rivensylth, the Brightoak Grove, Elfhame, Darkheart and Gaiazor, through the four Guardian runes and the Ravinos and Lapis token chains.

const SLOT = 199;
const LAST = 4810;

const RIVEN = "rivensylth";
const BRIGHT = "brightoak";
const ELFHAME = "elfhame";
const DARKHEART = "darkheart";
const GAIZOR = "gaiazor";
const ARCANGROVE = "arcangrove";
const CLOISTER = "cloister";

const POTION = 32202; // Restoration of Nature Potion, one per 4660 turn-in
const WATER_MAP = "sandsea";
const WATER_SHOP = 245;
const ELIXIR = 32204; // Paddylump's Elixir, one per reset from 820
const ELIXIR_QUEST = 820;
const BLOOD = 5584; // Sparrow's Blood, one per reset from 803
const BLOOD_QUEST = 803;
const LAPIS_III = 33489;

// The whole arc is one ladder: slot 199 runs 1…34 in story order, so "is this
// link behind me" is a single read. The engine only skips a once-only quest,
// and most of this arc is repeatable, so every call is guarded on the value it
// sets — re-running a repeatable link costs a token it no longer has. Values
// 31 and 32 carry the Lapis chain, which is why that block is guarded on the
// token instead (see below).
function behind(value: number): boolean {
  return (bot.questValue(SLOT) as number) >= value;
}

function held(item: number): number {
  return (bot.itemState(item) as { qty: number }).qty;
}

function owned(item: number): boolean {
  const record = bot.itemState(item) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

function buy(map: string, shop: number, name: string, qty: number): void {
  const record = bot.itemState(name) as { qty: number };
  if (record.qty >= qty) return;
  bot.travel(map);
  const bought = bot.buyItemState(shop, name, qty - record.qty) as {
    ok: boolean;
    status: string;
  };
  if (!bought.ok) stopRun("brightoak: shop " + shop + " refused " + name + " (" + bought.status + ")");
}

/// Every Guardian rune takes Restoration of Nature Potions, and 4660 is the
/// repeatable quest that pays them: three Bright Ore off the Treeants, four
/// Herbal Remedies off the Wolfwoods, and one bought Water of Life.
function naturePotions(n: number): void {
  if (held(POTION) >= n) return;
  while (held(POTION) < n) {
    buy(WATER_MAP, WATER_SHOP, "Water of Life", n - held(POTION));
    bot.questPlan(4660, {
      "32200": [
        { farm: { item: 32200, monster: "Bright Treeant", map: BRIGHT, cell: "r2", source: "temp" } },
      ],
      "32201": [{ farm: { item: 32201, monster: "Wolfwood", map: BRIGHT, cell: "r2", source: "temp" } }],
    });
  }
}

/// Paddylump's Elixir is a daily reward, so it is farmed on the day 4662 asks
/// for it and the run ends with the reset named when that day is spent.
function paddylumpsElixir(): void {
  if (held(ELIXIR) >= 1) return;
  if (bot.quest(ELIXIR_QUEST).dailyComplete()) {
    stopRun(
      "brightoak: Gnome Sweet Gnome needs Paddylump's Elixir and today's " +
        ELIXIR_QUEST +
        " is already claimed; re-run after the daily reset"
    );
  }
  bot.notify("Paddylump's Elixir <- daily " + ELIXIR_QUEST);
  bot.questPlan(ELIXIR_QUEST, {
    "5669": [{ farm: { item: 5669, monster: "Acornent", map: CLOISTER, source: "temp" } }],
    "5670": [{ farm: { item: 5670, monster: "Karasu", map: CLOISTER, source: "temp" } }],
  });
}

/// Outside Assistance wants a Sparrow's Blood, and 803 is its only source.
function sparrowsBlood(): boolean {
  if (held(BLOOD) >= 1) return true;
  if (bot.quest(BLOOD_QUEST).dailyComplete()) return false;
  bot.notify("Sparrow's Blood <- daily " + BLOOD_QUEST);
  bot.questPlan(BLOOD_QUEST, {
    "5592": [{ farm: { item: 5592, monster: "*", map: ARCANGROVE, cell: "Back", source: "temp" } }],
    "5593": [{ farm: { item: 5593, monster: "*", map: ARCANGROVE, cell: "RightBack", source: "temp" } }],
    "5594": [{ farm: { item: 5594, monster: "*", map: ARCANGROVE, cell: "LeftBack", source: "temp" } }],
  });
  return held(BLOOD) >= 1;
}

if (!bot.quest(LAST).done()) {

  // Rivensylth. The grove only marks its survey spots in spirit form, so this
  // is the reference script's pair of clicks: take the grove floor, then wear
  // it. The gather below is the real gate, so a refusal here is not fatal.
  if (!behind(1)) {
    bot.travel(RIVEN);
    try {
      bot.mapItem(3935);
      bot.equip(32057);
    } catch (error) {
      bot.notify("Brightoak: spirit form did not take, surveying as-is");
    }
    bot.questPlan(4637, { "32045": [{ gather: { id: 3944, map: RIVEN } }] });
  }
  if (!behind(2)) {
    bot.questPlan(4638, {
      "32046": [{ farm: { item: 32046, monster: "Cave Creeper", map: RIVEN, source: "temp" } }],
    });
  }
  if (!behind(3)) {
    bot.questPlan(4639, { "32047": [{ gather: { id: 3945, map: RIVEN } }] });
  }
  if (!behind(4)) {
    bot.questPlan(4640, {
      "32048": [{ farm: { item: 32048, monster: "Mushroom", map: RIVEN, source: "temp" } }],
    });
  }
  if (!behind(5)) {
    bot.questPlan(4641, {
      "32049": [{ gather: { id: 3948, map: RIVEN } }],
      "32050": [{ farm: { item: 32050, monster: "Pine Grizzly", map: "pines", source: "temp" } }],
    });
  }
  if (!behind(6)) {
    bot.questPlan(4642, {
      "32051": [{ farm: { item: 32051, monster: "Cave Creeper", map: RIVEN, source: "temp" } }],
    });
  }
  if (!behind(7)) {
    bot.questPlan(4643, { "32052": [{ gather: { id: 3946, map: RIVEN } }] });
  }
  if (!behind(8)) {
    bot.questPlan(4644, {
      "32053": [{ farm: { item: 32053, monster: "Avada", map: RIVEN, source: "temp", timeout: 900 } }],
    });
  }

  // Brightoak Grove and Elfhame. Rose By Any Other Name has no ladder value of
  // its own; it is the quest 4659 opens on, so it runs while 4659 is unset.
  if (!behind(9)) {
    bot.questPlan(4466, {
      "30814": [{ farm: { item: 30814, monster: "Bright Treeant", map: BRIGHT, source: "temp" } }],
    });
    bot.questPlan(4659, {
      "32198": [{ gather: { id: 3983, map: ELFHAME } }],
      "32199": [{ farm: { item: 32199, monster: "Ruin Stalker", map: ELFHAME, source: "temp" } }],
    });
  }
  if (!behind(10)) {
    buy(WATER_MAP, WATER_SHOP, "Water of Life", 1);
    bot.questPlan(4660, {
      "32200": [
        { farm: { item: 32200, monster: "Bright Treeant", map: BRIGHT, cell: "r2", source: "temp" } },
      ],
      "32201": [{ farm: { item: 32201, monster: "Wolfwood", map: BRIGHT, cell: "r2", source: "temp" } }],
    });
  }
  if (!behind(11)) {
    naturePotions(1);
    bot.questPlan(4661, {
      "32203": [{ farm: { item: 32203, monster: "Blighted Deer", map: ELFHAME, source: "temp" } }],
    });
  }
  if (!behind(12)) {
    paddylumpsElixir();
    bot.questPlan(4662, {
      "32205": [{ farm: { item: 32205, monster: "Ruin Dweller", map: ELFHAME, source: "temp" } }],
    });
  }
  if (!behind(13)) {
    naturePotions(2);
    bot.questPlan(4663, {
      "32206": [{ farm: { item: 32206, monster: "Wolfrider", map: ELFHAME, source: "temp" } }],
    });
  }
  if (!behind(14)) {
    bot.questPlan(4664, {
      "32207": [{ farm: { item: 32207, monster: "Ratawampus", map: ELFHAME, source: "temp" } }],
    });
  }
  if (!behind(15)) {
    naturePotions(3);
    bot.questPlan(4665, {
      "32208": [{ farm: { item: 32208, monster: "Ratawampus", map: ELFHAME, source: "temp" } }],
      "32209": [{ farm: { item: 32209, monster: "Ruin Dweller", map: ELFHAME, source: "temp" } }],
    });
  }
  if (!behind(16)) {
    naturePotions(4);
    bot.questPlan(4666, {
      "32210": [
        { farm: { item: 32210, monster: "Ruin Stalker", map: ELFHAME, cell: "r2", source: "temp" } },
      ],
    });
  }
  if (!behind(17)) {
    bot.questPlan(4667, { "32211": [{ gather: { id: 3984, map: ELFHAME } }] });
  }
  if (!behind(18)) {
    bot.questPlan(4668, {
      "32212": [{ farm: { item: 32212, monster: "Guardian Spirit", map: ELFHAME, source: "temp", timeout: 1800 } }],
    });
  }

  // The grove's own quests carry no ladder value; they all sit before the
  // Darkheart chapter, so they run while 4692 is unset.
  if (!behind(19)) {
    bot.questPlan(4469, {
      "30818": [{ farm: { item: 30818, monster: "Hootbear", map: BRIGHT, source: "temp" } }],
    });
    bot.questPlan(4470, {
      "30820": [{ gather: { id: 3667, map: BRIGHT } }],
      "30819": [{ farm: { item: 30819, monster: "Brightpool Guardian", map: BRIGHT, source: "temp" } }],
    });
    bot.questPlan(4467, {
      "30816": [{ gather: { id: 3666, map: BRIGHT } }],
      "30815": [{ farm: { item: 30815, monster: "Grove Spore", map: BRIGHT, source: "temp" } }],
    });
    bot.questPlan(4468, {
      "30817": [{ farm: { item: 30817, monster: "Twisted Goblin", map: BRIGHT, source: "temp" } }],
    });
    bot.questPlan(4463, {
      "30809": [{ farm: { item: 30809, monster: "Wolfwood", map: BRIGHT, cell: "r2", source: "temp" } }],
      "30810": [{ farm: { item: 30810, monster: "Hootbear", map: BRIGHT, cell: "r3", source: "temp" } }],
      "30811": [{ farm: { item: 30811, monster: "Tainted Earth", map: BRIGHT, cell: "r6", source: "temp" } }],
    });
  }

  // Darkheart.
  if (!behind(19)) {
    bot.questPlan(4692, { "32736": [{ gather: { id: 4052, map: DARKHEART } }] });
  }
  if (!behind(20)) {
    bot.questPlan(4693, {
      "32737": [{ farm: { item: 32737, monster: "Mutated Leech", map: DARKHEART, source: "temp" } }],
    });
  }
  if (!behind(21)) {
    bot.questPlan(4694, {
      "32738": [{ farm: { item: 32738, monster: "Mutated Leech", map: DARKHEART, source: "temp" } }],
    });
  }
  if (!behind(22)) {
    bot.questPlan(4695, {
      "32739": [{ gather: { id: 4053, map: DARKHEART } }],
      "32740": [{ farm: { item: 32740, monster: "Wisterrora", map: DARKHEART, source: "temp" } }],
    });
  }
  if (!behind(23)) {
    bot.questPlan(4696, {
      "32741": [{ gather: { id: 4054, map: DARKHEART } }],
      "32742": [
        { farm: { item: 32742, monster: "Toxic Grove Spider", map: DARKHEART, cell: "r2", source: "temp" } },
      ],
    });
  }
  if (!behind(24)) {
    bot.questPlan(4697, {
      "32751": [{ gather: { id: 4055, map: DARKHEART } }],
      "32743": [{ farm: { item: 32743, monster: "Brightpool Guardian", map: BRIGHT, source: "temp" } }],
    });
  }
  if (!behind(25)) {
    bot.questPlan(4698, {
      "32744": [
        { farm: { item: 32744, monster: "Tainted Earth", map: DARKHEART, cell: "Enter", source: "temp" } },
      ],
      "32745": [
        { farm: { item: 32745, monster: "Toxic Grove Spider", map: DARKHEART, cell: "r2", source: "temp" } },
      ],
      "32752": [
        { farm: { item: 32752, monster: "Mutated Leech", map: DARKHEART, cell: "Enter", source: "temp" } },
      ],
    });
  }
  if (!behind(26)) {
    bot.questPlan(4699, { "32746": [{ gather: { id: 4056, map: DARKHEART } }] });
  }
  if (!behind(27)) {
    bot.questPlan(4700, {
      "32747": [{ farm: { item: 32747, monster: "Gaiazor", map: DARKHEART, source: "temp", timeout: 1800 } }],
    });
  }

  // Gaiazor: Ravinos and Lapis trade tokens through six repeatable links, each
  // turn-in paying the next token, so the order here is the chain.
  if (!behind(28)) {
    bot.questPlan(4799, { "33466": [{ gather: { id: 4204, map: GAIZOR } }] });
    bot.questPlan(4800, {
      "33467": [{ farm: { item: 33467, monster: "Wolfwood", map: GAIZOR, source: "temp" } }],
      "33468": [{ farm: { item: 33468, monster: "Wisterrora", map: GAIZOR, source: "temp" } }],
      "33469": [{ farm: { item: 33469, monster: "Tree Golem", map: GAIZOR, source: "temp" } }],
    });
    bot.questPlan(4801, {
      "33470": [{ farm: { item: 33470, monster: "Tree Golem", map: GAIZOR, source: "temp" } }],
      "33471": [{ farm: { item: 33471, monster: "Wolfwood", map: GAIZOR, source: "temp" } }],
      "33472": [{ farm: { item: 33472, monster: "Wisterrora", map: GAIZOR, source: "temp" } }],
    });
    bot.questPlan(4802, {
      "33473": [{ farm: { item: 33473, monster: "Tree Golem", map: GAIZOR, source: "temp" } }],
      "33474": [{ farm: { item: 33474, monster: "Wisterrora", map: GAIZOR, source: "temp" } }],
      "33475": [{ gather: { id: 4205, map: GAIZOR } }],
    });
  }
  if (!behind(29)) {
    bot.questPlan(4803, {
      "33476": [
        { farm: { item: 33476, monster: "Toxic Grove Spider", map: DARKHEART, source: "temp" } },
      ],
      "33477": [{ farm: { item: 33477, monster: "Trollola Plant", map: "bloodtusk", source: "temp" } }],
      "33478": [{ farm: { item: 33478, monster: "Sulfur Imp", map: "firestorm", source: "temp" } }],
    });
  }
  if (!behind(30)) {
    bot.questPlan(4804, { "33479": [{ gather: { id: 4206, map: GAIZOR } }] });
  }

  // The Lapis chain shares ladder value 31 with the link after it, so the token
  // it ends on is the guard, not the value: holding Lapis Token III means the
  // three links below are done and the Sparrow's Blood is not spent again.
  if (!behind(32) && !owned(LAPIS_III)) {
    bot.questPlan(4805, {
      "33486": [{ farm: { item: 33486, monster: "Wolfwood", map: GAIZOR, source: "temp" } }],
      "33487": [{ farm: { item: 33487, monster: "Wisterrora", map: GAIZOR, source: "temp" } }],
    });
    if (!sparrowsBlood()) {
      stopRun(
        "brightoak: Outside Assistance needs a Sparrow's Blood and today's " +
          BLOOD_QUEST +
          " is already claimed; re-run after the daily reset"
      );
    }
    bot.questPlan(4806, {});
    bot.questPlan(4807, {
      "33490": [{ gather: { id: 4207, map: GAIZOR } }],
      "33491": [{ gather: { id: 4208, map: GAIZOR } }],
      "33492": [{ gather: { id: 4209, map: GAIZOR } }],
    });
  }
  if (!behind(32)) {
    bot.ensureItemState(LAPIS_III, 1);
    bot.questPlan(4808, { "33493": [{ gather: { id: 4210, map: GAIZOR } }] });
  }
  if (!behind(33)) {
    bot.questPlan(4809, {
      "33494": [{ farm: { item: 33494, monster: "Nevanna", map: GAIZOR, source: "temp", timeout: 900 } }],
    });
  }
  if (!behind(34)) {
    bot.questPlan(4810, {
      "33495": [{ farm: { item: 33495, monster: "Gaiazor", map: GAIZOR, source: "temp", timeout: 1800 } }],
    });
  }

  bot.notify("Brightoak: the Gaiazor is down, the arc is done");
}
