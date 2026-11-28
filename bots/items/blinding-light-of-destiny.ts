/// name: Blinding Light of Destiny
/// desc: Build the Blinding Light of Destiny through the Doomwood forge chain.
///
/// Quest slot 78, values 1 to 13: two shop purchases, the Spirit Orb ladder, a
/// Mine Crafting daily per metal, the three weapon-kit quests, a Finding
/// Fragments quest per weapon, then 2180.
///
/// Both halves of the chain are forced. 2180 wants 75 Brilliant Aura and the
/// Light merge shop asks 25 Bright for one, so the Mace fragment quest — one
/// Brilliant a turn-in — is the only affordable source; a Blinding weapon has
/// to exist first, and slot 12 requires one anyway. Each weapon covers one
/// currency: Mace 1 Brilliant, Bow 5 Bright, Blade 50 Spirit and 25 Loyal,
/// against final requirements of 75 / 125 / 500 / 250.
///
/// Two gates belong to the game. Mine Crafting is a daily, so every metal costs
/// a day and the run stops when the next one is not ready; and Blinding Aura is
/// a 1% roll on each fragment quest, so the last one is its own grind.

const SLOT = 78;
const MINE = 2091;

const UNDERB = "battleunderb";
const NECRO = "necropolis";
const DWARF = "dwarfhold";
const DOOM = "doomwood";

const LIGHT_SHOP = 422;
const METAL_SHOP = 434;
const DOOM_SHOP = 276;
const BLOD_SHOP = 1415;

const SPIRIT = 12184;
const LOYAL = 12311;
const AURA_BRIGHT = 6535;
const AURA_BRILLIANT = 6537;
const AURA_BLINDING = 6552;
const ENERGY = 11285;
const ESSENCE = 6697;
const BONE_DUST = 598;
const FRAGMENT = 12704;
const FORGE_KEY = 18351;

const BASIC_KIT = 12503;
const ADVANCED_KIT = 12544;
const ULTIMATE_KIT = 12652;

const BLOD = 14467;
const TOKEN = 40187;
const RECOVER = 7673;
const FINAL = 2180;

// A merge shop's own turn-in list, resolved from the live shop cache: shop 422
// for the Destiny weapons, 434 for the of-Destiny metals.
type Cost = {
  basic?: number;
  advanced?: number;
  ultimate?: number;
  spirit?: number;
  loyal?: number;
  bright?: number;
  brilliant?: number;
  energy?: number;
};

type Weapon = {
  label: string;
  ore: number;
  enchant: number;
  destiny: number;
  proof: number;
  base: number;
  brightWeapon: number;
  blindingWeapon: number;
  baseCost: Cost;
  brightCost: Cost;
  fragment: number;
  aura: number;
  target: number;
};

const MACE: Weapon = {
  label: "Celestial Copper",
  ore: 12297,
  enchant: 2107,
  destiny: 12473,
  proof: 2133,
  base: 12520,
  brightWeapon: 12693,
  blindingWeapon: 14470,
  baseCost: { basic: 1, spirit: 20, energy: 7, loyal: 1 },
  brightCost: { advanced: 1, bright: 2 },
  fragment: 2176,
  aura: AURA_BRILLIANT,
  target: 75,
};

const BOW: Weapon = {
  label: "Sanctified Silver",
  ore: 12308,
  enchant: 2108,
  destiny: 12474,
  proof: 2134,
  base: 12510,
  brightWeapon: 12689,
  blindingWeapon: 14468,
  baseCost: { basic: 1, brilliant: 1, loyal: 1, spirit: 13, energy: 17 },
  brightCost: { advanced: 1, loyal: 3 },
  fragment: 2174,
  aura: AURA_BRIGHT,
  target: 125,
};

const BLADE: Weapon = {
  label: "Blessed Barium",
  ore: 11932,
  enchant: 2104,
  destiny: 12470,
  proof: 2130,
  base: 12516,
  brightWeapon: 12742,
  blindingWeapon: 14473,
  baseCost: { basic: 1, brilliant: 1, loyal: 1, spirit: 15 },
  brightCost: { advanced: 1, brilliant: 1 },
  fragment: 2179,
  aura: SPIRIT,
  target: 500,
};

const FRAGMENTS: QuestPlanHandlers = {
  "12704": [{ farm: { item: FRAGMENT, monster: "*", cell: "Enter", map: UNDERB } }],
};

// Skua writes quest 4614 before the two `pyramid` farms below. That is a Crux
// Ship story write, not a map unlock, and it would mark the saga finished for
// every bot that guards on it; both items are temp quest items of an accepted
// 2136, so they drop without it.
const BASIC_HANDLERS: QuestPlanHandlers = {
  "54": [{ farm: { item: 54, monster: "*", cell: "Forest3", map: "forest" } }],
  "12498": [{ farm: { item: 12498, monster: "Horc Noob", map: "noobshire", source: "temp" } }],
  "12499": [{ farm: { item: 12499, monster: "Bronze Draconian", map: "lair", source: "temp" } }],
  "12500": [{ farm: { item: 12500, monster: "Rock", map: "bloodtusk", source: "temp" } }],
  "12501": [{ farm: { item: 12501, monster: "Golden Scarab", map: "pyramid", source: "temp" } }],
  "12502": [{ farm: { item: 12502, monster: "Scarecrow", cell: "Crop1", map: "farm", source: "temp" } }],
  "6925": [{ farm: { item: 6925, monster: "Mummy", map: "pyramid", source: "temp" } }],
};

const ADVANCED_HANDLERS: QuestPlanHandlers = {
  "12537": [{ farm: { item: 12537, monster: "Dai Tengu", map: "hachiko", source: "temp" } }],
  "12538": [{ farm: { item: 12538, monster: "LeatherWing", cell: "Path1", map: "pines", source: "temp" } }],
  "12539": [{ farm: { item: 12539, monster: "Chaos Vampire Knight", cell: "r4", map: "lycan", source: "temp" } }],
  "12540": [{ farm: { item: 12540, monster: "Cyclops Warlord", map: "faerie", source: "temp" } }],
  "12541": [{ farm: { item: 12541, monster: "Lich of the Stone", map: "darkoviaforest", source: "temp" } }],
  "12542": [{ farm: { item: 12542, monster: "Lightning Ball", map: "airstorm", source: "temp" } }],
  "12543": [{ farm: { item: 12543, monster: "Tomb Robber", cell: "r3", map: "sandport", source: "temp" } }],
  "2941": [{ farm: { item: 2941, monster: "Chaos Lycan", cell: "c3", map: "safiria" } }],
};

const ULTIMATE_HANDLERS: QuestPlanHandlers = {
  "12641": [{ farm: { item: 12641, monster: "Kitsune", cell: "Boss", map: "kitsune", source: "temp" } }],
  "12642": [{ farm: { item: 12642, monster: "Greenguard Dragon", cell: "Boss", map: "greendragon", source: "temp" } }],
  "12643": [{ farm: { item: 12643, monster: "Chaos Sphinx", cell: "r7", map: "sandcastle", source: "temp" } }],
  "12644": [{ farm: { item: 12644, monster: "Rock Roc", cell: "Enter", map: "roc", source: "temp" } }],
  "12645": [{ farm: { item: 12645, monster: "Grand Inquisitor", cell: "m14", map: "citadel", source: "temp" } }],
  "12646": [{ farm: { item: 12646, monster: "ProtoSartorium", cell: "Boss", map: "crashsite", source: "temp" } }],
  "12647": [{ farm: { item: 12647, monster: "Harpy", map: "djinn", source: "temp" } }],
  "5752": [{ farm: { item: 5752, monster: "Earth Elemental", cell: "r2", map: "dragonplane" } }],
};

/// Backpack count. A merge spends the bag only, so a banked stack is not a
/// material until it is withdrawn.
function held(item: number): number {
  return (bot.itemState(item) as { qty: number }).qty;
}

/// `owns(item)`: the item is in the bag or the bank, so the run is over.
function owns(item: number): boolean {
  const record = bot.itemState(item) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

/// `acquire(shop, item, qty, map?)`: buy or merge up to an absolute count, one
/// trade at a time, and read the bag as the receipt. A merge shop spends its
/// own `turnin` list, so a trade the client accepted is not a trade that
/// delivered — the count says which.
function acquire(shop: number, item: number, qty: number, map?: string): void {
  if (held(item) >= qty) return;
  if (map) bot.travel(map);
  while (held(item) < qty) {
    const before = held(item);
    const trade = bot.buyItemState(shop, item, qty - before) as {
      ok: boolean;
      status: string;
    };
    if (!trade.ok) {
      stopRun("blod: shop " + shop + " refused item " + item + " (" + trade.status + ")");
    }
    if (held(item) <= before) {
      stopRun("blod: shop " + shop + " traded item " + item + " and the bag did not rise");
    }
  }
}

/// `repeatQuest(quest, handlers, item, target, ceiling, choice?)`: turn a
/// repeatable quest in until it has paid `item` up to `target`. `questPlan`
/// only skips a once-only quest, so the count is the caller's — every aura and
/// fragment quest here sits behind its slot and still runs.
function repeatQuest(
  quest: number,
  handlers: QuestPlanHandlers,
  item: number,
  target: number,
  ceiling: number,
  choice?: number
): void {
  const opts: QuestPlanOpts = { choice: choice === undefined ? 0 : choice };
  let rounds = 0;
  while (held(item) < target) {
    if (rounds >= ceiling) {
      stopRun(
        "blod: quest " +
          quest +
          " paid " +
          held(item) +
          "/" +
          target +
          " of item " +
          item +
          " in " +
          rounds +
          " turn-ins"
      );
    }
    // A reward can land on the floor instead of the bag; the loop has to see it
    // or it pays for another turn-in to discover the same aura.
    if (rounds > 0) bot.pickupNow(item);
    bot.questPlan(quest, handlers, opts);
    rounds += 1;
  }
}

/// `ensureEnergy(n)`: Undead Energy does not drop on battleunderb until 2084 is
/// done, which is why the ladder runs before the first metal.
function ensureEnergy(n: number): void {
  if (held(ENERGY) >= n) return;
  bot.farm({ item: ENERGY, qty: n, monster: "*", cell: "Enter", map: UNDERB });
}

/// `ensureSpirit(n)`: Spirit Orbs, cheapest source first. The Blade fragment
/// quest pays 50 a turn-in; otherwise 2082 and 2083 pay 10-40 each for 25 Undead
/// Essence and 40 Bone Dust, both of which drop on battleunderb.
///
/// The orbs arrive at the turn-in, not from a drop, and `bot.farm` owns the
/// tick until it returns — a single farm to the orb count would never see the
/// count move. So the pair is registered and the farm is cut to one quest's
/// worth of material at a time, with the sweep between passes doing the paying.
function ensureSpirit(n: number): void {
  if (held(SPIRIT) >= n) return;
  if (held(BLADE.blindingWeapon) >= 1) {
    repeatQuest(BLADE.fragment, FRAGMENTS, SPIRIT, n, 40, 0);
    return;
  }
  bot.quest.register([2082, 2083], { choice: 0, interval: 0 });
  let rounds = 0;
  while (held(SPIRIT) < n) {
    if (rounds >= n) {
      stopRun("blod: Spirit Orbs stalled at " + held(SPIRIT) + "/" + n);
    }
    bot.farm({ item: ESSENCE, qty: 25, monster: "*", cell: "Enter", map: UNDERB, pickup: [BONE_DUST] });
    rounds += 1;
  }
  bot.quest.unregister([2082, 2083]);
}

/// `ensureLoyal(n)`: 50 Spirit a turn-in from the Blade, or 100 Spirit a merge.
function ensureLoyal(n: number): void {
  if (held(LOYAL) >= n) return;
  if (held(BLADE.blindingWeapon) >= 1) {
    repeatQuest(BLADE.fragment, FRAGMENTS, LOYAL, n, 40, 0);
    return;
  }
  ensureSpirit(held(SPIRIT) + (n - held(LOYAL)) * 100);
  acquire(LIGHT_SHOP, LOYAL, n, NECRO);
}

/// `ensureBright(n)`: 5 Bright a Bow turn-in, 3 rolled at 25% by 2163, or 50
/// Loyal a merge. Before 2163 is open only the merge exists, which is why the
/// first metal pays 10,000 orbs for the two the Bright Mace wants.
function ensureBright(n: number): void {
  if (held(AURA_BRIGHT) >= n) return;
  if (held(BOW.blindingWeapon) >= 1) {
    repeatQuest(BOW.fragment, FRAGMENTS, AURA_BRIGHT, n, 60, 0);
    return;
  }
  if (bot.quest(2163).done()) {
    repeatQuest(2163, ULTIMATE_HANDLERS, AURA_BRIGHT, n, 80, 0);
    return;
  }
  ensureLoyal(held(LOYAL) + (n - held(AURA_BRIGHT)) * 50);
  acquire(LIGHT_SHOP, AURA_BRIGHT, n, NECRO);
}

/// `ensureBrilliant(n)`: 1 a Mace turn-in. The merge shop also sells one for 25
/// Bright, which is 1,875 Bright for 2180's 75 — the Mace is built first so
/// this never has to take that price.
function ensureBrilliant(n: number): void {
  if (held(AURA_BRILLIANT) >= n) return;
  if (held(MACE.blindingWeapon) < 1) {
    stopRun("blod: " + n + " Brilliant Aura are due before the Mace exists, and only its fragment quest pays them");
  }
  repeatQuest(MACE.fragment, FRAGMENTS, AURA_BRILLIANT, n, n + 20, 0);
}

/// `ensureKits(quest, item, handlers, n)`: the kit quests are repeatable and
/// pay exactly one kit a turn-in, so the count is the target.
function ensureKits(quest: number, item: number, handlers: QuestPlanHandlers, n: number): void {
  if (held(item) >= n) return;
  repeatQuest(quest, handlers, item, n, n + 4, 0);
}

/// `stock(cost)`: fill a merge's own turn-in list before the trade. The costs
/// are the shop's numbers, so this stays a table lookup, not a second recipe.
function stock(cost: Cost): void {
  if (cost.basic) ensureKits(2136, BASIC_KIT, BASIC_HANDLERS, cost.basic);
  if (cost.advanced) ensureKits(2162, ADVANCED_KIT, ADVANCED_HANDLERS, cost.advanced);
  if (cost.ultimate) ensureKits(2163, ULTIMATE_KIT, ULTIMATE_HANDLERS, cost.ultimate);
  if (cost.spirit) ensureSpirit(cost.spirit);
  if (cost.loyal) ensureLoyal(cost.loyal);
  if (cost.bright) ensureBright(cost.bright);
  if (cost.brilliant) ensureBrilliant(cost.brilliant);
  if (cost.energy) ensureEnergy(cost.energy);
}

/// 2066 and 2067 are purchases, not farms: the Handle and the Medal are free
/// from the Doomwood shop and the quests only gate the ladder behind them.
function unlockChain(): void {
  if (!bot.quest(2066).done()) {
    acquire(DOOM_SHOP, 8687, 1, DOOM);
    bot.questPlan(2066, {});
  }
  if (!bot.quest(2067).done()) {
    acquire(DOOM_SHOP, 7691, 1, DOOM);
    bot.questPlan(2067, {});
  }
}

/// 2082 and 2083 are the Spirit Orb engine and 2084 wants a hundred orbs on top
/// of its compass, so the ladder and the first metal share one farm.
function passLadder(): void {
  if ((bot.questValue(SLOT) as number) >= 5) return;
  ensureSpirit(100);
  bot.questPlan(
    2084,
    {
      "18350": [{ farm: { item: 18350, monster: "Ephemerite", map: "timevoid", source: "temp" } }],
    },
    { choice: 0 }
  );
}

/// `mineOre(weapon)`: the daily picks its own reward, and the choice is the
/// metal's item id — an index would be wrong on a reward list of seven.
function mineOre(weapon: Weapon): void {
  if (held(weapon.ore) >= 1) return;
  if (bot.quest(MINE).dailyComplete()) {
    stopRun(
      "blod: Mine Crafting is spent today and the " +
        weapon.label +
        " ore is still missing; run again after the daily reset"
    );
  }
  bot.questPlan(
    MINE,
    {
      "1708": [{ farm: { item: 1708, monster: "Balboa", map: "stalagbite" } }],
      "11483": [{ farm: { item: 11483, monster: "Balboa", map: "stalagbite", source: "temp" } }],
    },
    { choice: weapon.ore }
  );
  if (held(weapon.ore) < 1) {
    stopRun("blod: Mine Crafting answered with no " + weapon.label + " ore (choice " + weapon.ore + ")");
  }
}

/// `forgeMetal(weapon)`: ore, enchantment, then the dwarfhold merge that wants
/// the enchanted metal plus 2 Bright Aura and 5 Loyal Spirit Orbs.
function forgeMetal(weapon: Weapon): void {
  if (held(weapon.destiny) >= 1) return;
  mineOre(weapon);
  ensureSpirit(5);
  bot.questPlan(
    weapon.enchant,
    {
      "12417": [{ farm: { item: 12417, monster: "Seed Spitter", map: "arcangrove", source: "temp" } }],
      "11285": [{ farm: { item: 11285, monster: "*", cell: "Enter", map: UNDERB } }],
    },
    { choice: 0 }
  );
  ensureLoyal(5);
  ensureBright(2);
  acquire(METAL_SHOP, weapon.destiny, 1, DWARF);
}

/// One of the seven forge-key quests is all value 8 wants, and it needs the
/// metal already in the bag plus a Forge Key — no metal spent, one returned.
function proveMetal(weapon: Weapon): void {
  if ((bot.questValue(SLOT) as number) >= 8) return;
  bot.questPlan(
    weapon.proof,
    {
      "18351": [{ farm: { item: FORGE_KEY, monster: "Albino Bat", map: DWARF } }],
    },
    { choice: 0 }
  );
}

/// The kits are the chain, not only materials: 2136 opens 2162, 2162 opens
/// 2163, and only 2163 rolls Bright Aura. Opening all three first means the
/// Bright for the second metal is a few kit runs instead of 10,000 orbs.
function openKits(): void {
  if ((bot.questValue(SLOT) as number) >= 11) return;
  ensureKits(2136, BASIC_KIT, BASIC_HANDLERS, 1);
  ensureKits(2162, ADVANCED_KIT, ADVANCED_HANDLERS, 1);
  ensureKits(2163, ULTIMATE_KIT, ULTIMATE_HANDLERS, 1);
}

/// `buildWeapon(weapon)`: the base merge, the Bright merge, the Blinding merge,
/// each with its own materials filled first.
function buildWeapon(weapon: Weapon): void {
  if (held(weapon.blindingWeapon) >= 1) return;
  if (held(weapon.base) < 1) {
    stock(weapon.baseCost);
    acquire(LIGHT_SHOP, weapon.base, 1, NECRO);
  }
  if (held(weapon.brightWeapon) < 1) {
    stock(weapon.brightCost);
    acquire(LIGHT_SHOP, weapon.brightWeapon, 1, NECRO);
  }
  stock({ ultimate: 1 });
  acquire(LIGHT_SHOP, weapon.blindingWeapon, 1, NECRO);
}

/// Blinding Aura is a 1% roll on every fragment quest, so it is the one reward
/// that can outlast its own grind. The three weapons each own a quest; the
/// Mace's is the cheapest and pays Brilliant as well.
function ensureBlinding(): void {
  if (held(AURA_BLINDING) >= 1) return;
  if (held(MACE.blindingWeapon) < 1) {
    stopRun("blod: Blinding Aura is a fragment reward and no Blinding weapon is owned");
  }
  repeatQuest(MACE.fragment, FRAGMENTS, AURA_BLINDING, 1, 400, 0);
}

/// `takeToken(quest)`: 2180 and 7673 both pay 40187, which is what opens the
/// Menu shop. The token is a flag, not a price: the shop sells every Blinding
/// weapon for nothing once it is in the bag.
function takeToken(quest: number): void {
  if (held(TOKEN) >= 1) return;
  bot.questPlan(quest, {}, { choice: 0 });
  const ready = bot.ensureItemState(TOKEN, 1) as { ok: boolean };
  if (!ready.ok && !(bot.pickupNow(TOKEN) as { ok: boolean }).ok) {
    stopRun("blod: quest " + quest + " paid no token " + TOKEN);
  }
}

if (!owns(BLOD)) {
  // A slot at 13 means 2180 was finished in an earlier session. 7673 re-issues
  // the token with no requirements, so the whole farm is skipped.
  if ((bot.questValue(SLOT) as number) >= 13) {
    takeToken(RECOVER);
  } else {
    unlockChain();
    passLadder();

    forgeMetal(MACE);
    proveMetal(MACE);
    openKits();
    buildWeapon(MACE);

    forgeMetal(BOW);
    buildWeapon(BOW);

    forgeMetal(BLADE);
    buildWeapon(BLADE);

    // 2180 wants 75 Brilliant, 125 Bright, 500 Spirit, 250 Loyal and one kit.
    // Each is filled by the fragment quest that pays it, so the weapons are
    // built first and the runs afterwards are only what is still short.
    stock({ brilliant: 75, bright: 125, spirit: 500, loyal: 250, ultimate: 1 });
    ensureBlinding();
    takeToken(FINAL);
  }

  // Shop 1415 has no map: it is a Menu shop and the client loads it by id.
  acquire(BLOD_SHOP, BLOD, 1);
  bot.notify("Blinding Light of Destiny: in the bag");
}
