/// name: Blinding Light of Destiny
/// desc: Build the Blinding Light of Destiny through the Doomwood forge chain.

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
  oreLabel: string;
  metal: number;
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
  oreLabel: "Copper",
  metal: 12407,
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
  oreLabel: "Silver",
  metal: 12408,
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
  oreLabel: "Barium",
  metal: 12404,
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

/// What a quest wants of one requirement, read from its own projection. The
/// requirement list is there before the quest is accepted, and the fallback is
/// the value this chain has used since it was written.
function needOf(quest: number, item: number, fallback: number): number {
  const info = bot.quest(quest).info() as {
    turnin?: Array<{ id?: number; need?: number }>;
  };
  for (const entry of info.turnin || []) {
    if (entry.id === item) return entry.need || fallback;
  }
  return fallback;
}

/// A farm for a requirement the bag may already satisfy. Undead Energy and the
/// Blinding Light Fragments are permanent, and a permanent item sitting in the
/// bag does not fill the quest's own counter: that counter only moves on a gain
/// while the quest is open. A plain farm reads the bag, sees enough, returns at
/// once, and the plan then dies on "handler finished but the requirement still
/// reads 0/25" — which is exactly how the Celestial Copper run failed. Asking for
/// the bag's count *plus* the want forces the kills to be fresh.
function freshFarm(item: number, want: number, monster: string, map: string, cell?: string): PlanStep[] {
  const have = (bot.itemState(item) as { qty: number }).qty || 0;
  return [{ farm: { item: item, qty: have + want, monster: monster, map: map, cell: cell } }];
}

/// The fragment quests all want ten Blinding Light Fragments off the same room,
/// so the handler is built per quest rather than shared: the bag count it starts
/// from has to be this run's, not load time's.
function fragmentsFor(quest: number): QuestPlanHandlers {
  return { "12704": freshFarm(FRAGMENT, needOf(quest, FRAGMENT, 10), "*", UNDERB, "Enter") };
}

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
  "12641": [{ farm: { item: 12641, monster: "Kitsune", cell: "Boss", map: "kitsune", source: "temp", timeout: 900 } }],
  "12642": [{ farm: { item: 12642, monster: "Greenguard Dragon", cell: "Boss", map: "greendragon", source: "temp" } }],
  "12643": [{ farm: { item: 12643, monster: "Chaos Sphinx", cell: "r7", map: "sandcastle", source: "temp", timeout: 900 } }],
  "12644": [{ farm: { item: 12644, monster: "Rock Roc", cell: "Enter", map: "roc", source: "temp" } }],
  "12645": [{ farm: { item: 12645, monster: "Grand Inquisitor", cell: "m14", map: "citadel", source: "temp", timeout: 900 } }],
  "12646": [{ farm: { item: 12646, monster: "ProtoSartorium", cell: "Boss", map: "crashsite", source: "temp", timeout: 900 } }],
  "12647": [{ farm: { item: 12647, monster: "Harpy", map: "djinn", source: "temp" } }],
  "5752": [{ farm: { item: 5752, monster: "Earth Elemental", cell: "r2", map: "dragonplane" } }],
};

function held(item: number): number {
  return (bot.itemState(item) as { qty: number }).qty;
}

function owns(item: number): boolean {
  const record = bot.itemState(item) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

// A merge spends its materials out of the bag, and a stack sitting in the bank
// is not missing — it is a withdrawal. This is that read, so a banked piece is
// pulled in instead of being treated as absent and farmed or stopped on.
function inBag(item: number, qty?: number): boolean {
  return (bot.ensureItemState(item, qty === undefined ? 1 : qty) as { ok: boolean }).ok;
}

function acquire(shop: number, item: number, qty: number, map?: string): void {
  if (inBag(item, qty)) return;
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

function repeatQuest(
  quest: number,
  handlers: QuestPlanHandlers,
  item: number,
  target: number,
  ceiling: number,
  choice: number
): void {
  // `choice` is the reward row's own item id, not its index: this chain pays a
  // choose-one of two to four rows in six of its quests, and 0 always means the
  // first row. Passing 0 at a quest whose first row is something else buys the
  // wrong thing, and the loop then grinds out turn-ins that pay nothing it is
  // counting.
  const opts: QuestPlanOpts = { choice };
  let rounds = 0;
  while (held(item) < target) {
    if (rounds >= ceiling) {
      stopRun(
        "blod: quest " +
          quest +
          " asking for row " +
          choice +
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

    if (rounds > 0) bot.pickupNow(item);
    planQuest(quest, handlers, opts);
    rounds += 1;
  }
}

/// `questPlan` with the one refusal that means "ask again in a moment".
///
/// `Missing Quest Progress` is the server's copy of the quest counters being a
/// beat behind the client's: the last drop raised the client's own object, the
/// plan trusted it and turned in, and the server had not counted the gain yet.
/// Nothing is missing from the bag. Handing the same plan back re-reads the
/// projection and either turns the quest in or farms the requirement the server
/// says is short, which is the answer either way.
function planQuest(quest: number, handlers: QuestPlanHandlers, opts: QuestPlanOpts): void {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      bot.questPlan(quest, handlers, opts);
      return;
    } catch (error) {
      if (String(error).indexOf("Missing Quest Progress") < 0 || attempt === 2) throw error;
      bot.pickupNow("*");
    }
  }
}

function ensureEnergy(n: number): void {
  if (inBag(ENERGY, n)) return;
  bot.farm({ item: ENERGY, qty: n, monster: "*", cell: "Enter", map: UNDERB });
}

function ensureSpirit(n: number): void {
  if (inBag(SPIRIT, n)) return;
  if (owns(BLADE.blindingWeapon)) {
    repeatQuest(BLADE.fragment, fragmentsFor(BLADE.fragment), SPIRIT, n, 40, SPIRIT);
    return;
  }
  bot.quest.register([2082, 2083], { choice: SPIRIT, interval: 0 });
  try {
    // The loop asks the bank-aware question every round, not the bag one: the
    // orbs a character has banked are orbs they already farmed, and a stack the
    // withdrawal has not moved yet used to read as "none" and send the bot back
    // to farming essence for an hour with 12,500 of them in the bank.
    let before = held(SPIRIT);
    let stalled = 0;
    while (!inBag(SPIRIT, n)) {
      bot.farm({ item: ESSENCE, qty: 25, monster: "*", cell: "Enter", map: UNDERB, pickup: [BONE_DUST] });
      const now = held(SPIRIT);
      if (now > before) {
        stalled = 0;
        before = now;
      } else {
        stalled += 1;
        if (stalled >= 25) {
          stopRun(
            "blod: Spirit Orbs are " +
              now +
              "/" +
              n +
              " in the bag after 25 rounds of essence — either a banked stack the withdrawal is not moving (free a bag slot, or withdraw them by hand) or the orb counter is not filling"
          );
        }
      }
    }
  } finally {
    bot.quest.unregister([2082, 2083]);
  }
}

function ensureLoyal(n: number): void {
  if (inBag(LOYAL, n)) return;
  if (owns(BLADE.blindingWeapon)) {
    repeatQuest(BLADE.fragment, fragmentsFor(BLADE.fragment), LOYAL, n, 40, LOYAL);
    return;
  }
  ensureSpirit(held(SPIRIT) + (n - held(LOYAL)) * 100);
  acquire(LIGHT_SHOP, LOYAL, n, NECRO);
}

function ensureBright(n: number): void {
  if (inBag(AURA_BRIGHT, n)) return;
  if (owns(BOW.blindingWeapon)) {
    repeatQuest(BOW.fragment, fragmentsFor(BOW.fragment), AURA_BRIGHT, n, 60, AURA_BRIGHT);
    return;
  }
  // The reference asks for the aura in this order too: the fragment quests first,
  // then the Ultimate Weapon Kit quest, and only then the light merge. That order
  // is the difference between two fights and ten thousand Spirit Orbs, because
  // the merge rate is one Bright Aura for 50 Loyal Spirit Orbs, and a Loyal orb
  // is itself 100 Spirit Orbs.
  //
  // 2163 pays one row of four and the aura row is the second, so it is asked for
  // by id: three auras a turn-in is enough for the mace's two, and asking with 0
  // would buy the kit row instead and never pay an aura at all.
  if (bot.quest(2163).available() === true) {
    repeatQuest(2163, ULTIMATE_HANDLERS, AURA_BRIGHT, n, Math.ceil(n / 3) + 2, AURA_BRIGHT);
    return;
  }

  // The kit is unlocked in the run's own order, before any metal is forged, so
  // this branch should no longer be reachable. It does not walk the kit quests
  // any more: doing that from inside a metal merge meant the merge row sat half
  // paid while the bot went off to fight for a weapon kit, which reads exactly
  // like the merge being skipped.

  bot.notify(
    "blod: no Ultimate Weapon Kit route to the auras — paying the light merge, 50 Loyal Spirit Orbs (5,000 Spirit Orbs) a Bright Aura"
  );
  ensureLoyal(held(LOYAL) + (n - held(AURA_BRIGHT)) * 50);
  acquire(LIGHT_SHOP, AURA_BRIGHT, n, NECRO);
}

function ensureBrilliant(n: number): void {
  if (inBag(AURA_BRILLIANT, n)) return;
  if (!owns(MACE.blindingWeapon)) {
    stopRun("blod: " + n + " Brilliant Aura are due before the Mace exists, and only its fragment quest pays them");
  }
  repeatQuest(MACE.fragment, fragmentsFor(MACE.fragment), AURA_BRILLIANT, n, n + 20, AURA_BRILLIANT);
}

function ensureKits(quest: number, item: number, handlers: QuestPlanHandlers, n: number): void {
  if (inBag(item, n)) return;
  // The kit row is the quest's own item, so its id is the choice.
  repeatQuest(quest, handlers, item, n, n + 4, item);
}

function stock(cost: Cost): void {
  // The kit ladder is where the refusal actually shows up: seven temp counters
  // and one permanent hammer, and the last counter reaches the server a beat
  // after the client. `ensureKits` runs through `repeatQuest`, which retries.
  if (cost.basic) ensureKits(2136, BASIC_KIT, BASIC_HANDLERS, cost.basic);
  if (cost.advanced) ensureKits(2162, ADVANCED_KIT, ADVANCED_HANDLERS, cost.advanced);
  if (cost.ultimate) ensureKits(2163, ULTIMATE_KIT, ULTIMATE_HANDLERS, cost.ultimate);
  if (cost.spirit) ensureSpirit(cost.spirit);
  if (cost.loyal) ensureLoyal(cost.loyal);
  if (cost.bright) ensureBright(cost.bright);
  if (cost.brilliant) ensureBrilliant(cost.brilliant);
  if (cost.energy) ensureEnergy(cost.energy);
}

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

function passLadder(): void {
  if ((bot.questValue(SLOT) as number) >= 5) return;
  ensureSpirit(100);
  bot.questPlan(
    2084,
    {
      "18350": [{ farm: { item: 18350, monster: "Ephemerite", map: "timevoid", source: "temp" } }],
    },
    // One row, the Loyal Spirit Orb itself, so the index is the whole choice.
    { choice: 0 }
  );
}

/// False when the daily cannot pay this metal's ore today. A spent daily is not
/// the end of the run: the ladder holds three metals, one ore a day, and a bag
/// that already carries another one's ore can still forge that.
function mineOre(weapon: Weapon): boolean {
  if (inBag(weapon.ore)) return true;
  if (bot.quest(MINE).dailyComplete()) return false;
  bot.questPlan(
    MINE,
    {
      "1708": [{ farm: { item: 1708, monster: "Balboa", map: "stalagbite" } }],
      "11483": [{ farm: { item: 11483, monster: "Balboa", map: "stalagbite", source: "temp" } }],
    },
    { choice: weapon.ore }
  );
  return inBag(weapon.ore);
}

function forgeMetal(weapon: Weapon): boolean {
  // The metal is spent forging the base weapon, so an owned base is a row that
  // is already forged and whose daily ore is already gone.
  if (owns(weapon.base)) return true;
  if (inBag(weapon.destiny)) return true;
  // The enchantment metal is the daily quest's *output*: the ore is its input.
  // Holding the metal already means that quest is behind us, so neither the ore
  // nor the spent daily is a gate - a character carrying three Celestial Copper
  // was told the ore was missing and sent away until the reset.
  if (!inBag(weapon.metal)) {
    if (!mineOre(weapon)) return false;
    ensureSpirit(5);
    bot.questPlan(
      weapon.enchant,
      {
        "12417": [{ farm: { item: 12417, monster: "Seed Spitter", map: "arcangrove", source: "temp" } }],
        "11285": freshFarm(ENERGY, needOf(weapon.enchant, ENERGY, 25), "*", UNDERB, "Enter"),
      },
      // One row, the enchantment metal, so the index is the whole choice.
      { choice: 0 }
    );
  }
  // The metal row wants the metal plus five Loyal Spirit Orbs and two Bright
  // Auras, so those are stocked first and the merge is the very next thing: no
  // other farm runs between the stock and the row.
  ensureLoyal(5);
  ensureBright(2);
  acquire(METAL_SHOP, weapon.destiny, 1, DWARF);
  if (!inBag(weapon.destiny)) {
    stopRun(
      "blod: the Dwarfhold metal row (shop " +
        METAL_SHOP +
        ") did not hand over the " +
        weapon.label +
        " of Destiny, item " +
        weapon.destiny
    );
  }
  return true;
}

function proveMetal(weapon: Weapon): void {
  if ((bot.questValue(SLOT) as number) >= 8) return;
  bot.questPlan(
    weapon.proof,
    {
      "18351": [{ farm: { item: FORGE_KEY, monster: "Albino Bat", map: DWARF } }],
    },
    // One row, Spirit Orb x100, so the index is the whole choice.
    { choice: 0 }
  );
}

/// The kit ladder, one rung behind the other: 2136 is what the forge key pays,
/// 2162 opens when 2136 is finished, 2163 when 2162 is. So this is only ever safe
/// after a forge key has been earned — `proveMetal` is what earns one.
function openKits(): void {
  if ((bot.questValue(SLOT) as number) >= 11) return;
  ensureKits(2136, BASIC_KIT, BASIC_HANDLERS, 1);
  ensureKits(2162, ADVANCED_KIT, ADVANCED_HANDLERS, 1);
  ensureKits(2163, ULTIMATE_KIT, ULTIMATE_HANDLERS, 1);
}

function buildWeapon(weapon: Weapon): void {
  if (owns(weapon.blindingWeapon)) return;
  // A merge takes its ingredient out of the bag, so an owned piece is withdrawn
  // rather than read as missing and merged a second time.
  if (owns(weapon.base)) {
    inBag(weapon.base);
  } else {
    stock(weapon.baseCost);
    acquire(LIGHT_SHOP, weapon.base, 1, NECRO);
  }
  if (owns(weapon.brightWeapon)) {
    inBag(weapon.brightWeapon);
  } else {
    stock(weapon.brightCost);
    acquire(LIGHT_SHOP, weapon.brightWeapon, 1, NECRO);
  }
  stock({ ultimate: 1 });
  acquire(LIGHT_SHOP, weapon.blindingWeapon, 1, NECRO);
}

function ensureBlinding(): void {
  if (inBag(AURA_BLINDING)) return;
  if (!owns(MACE.blindingWeapon)) {
    stopRun("blod: Blinding Aura is a fragment reward and no Blinding weapon is owned");
  }
  repeatQuest(MACE.fragment, fragmentsFor(MACE.fragment), AURA_BLINDING, 1, 400, AURA_BLINDING);
}

function takeToken(quest: number): void {
  if (inBag(TOKEN)) return;
  bot.questPlan(quest, {}, { choice: 0 }); // one row, the token itself
  const ready = bot.ensureItemState(TOKEN, 1) as { ok: boolean };
  if (!ready.ok && !(bot.pickupNow(TOKEN) as { ok: boolean }).ok) {
    stopRun("blod: quest " + quest + " paid no token " + TOKEN);
  }
}

if (!owns(BLOD)) {

  if ((bot.questValue(SLOT) as number) >= 13) {
    takeToken(RECOVER);
  } else {
    unlockChain();
    passLadder();

    // 2136 Basic Weapon Kit does not exist until a forge key is earned, and the
    // forge key is the proof quest that follows a forged metal — so the mace's
    // metal and its proof run *before* the kit ladder, not after. Ordering it the
    // other way asked for a quest the character could not accept yet, which reads
    // as a refused turn-in and stops the whole run on its first rung.
    //
    // The two Bright Auras that metal row spends are the light-merge price, and
    // that price is exactly what the kit ladder exists to end: every weapon after
    // this one pays auras off 2163 instead.
    // The metals are walked in forge order, but a metal the daily has already
    // spent its ore on is skipped rather than fatal: the daily pays one ore a
    // day, and a bag that still carries the next metal's ore is a row that can
    // be forged right now. Only when every remaining metal is blocked does the
    // run stop, and then it names them.
    const METALS: Weapon[] = [MACE, BOW, BLADE];
    const blocked: string[] = [];
    for (const weapon of METALS) {
      // A weapon whose Blinding row is already in the bag needs no metal at all:
      // its merge is behind us, so the ore and the daily do not gate it.
      if (owns(weapon.blindingWeapon)) continue;
      if (!owns(weapon.destiny) && !inBag(weapon.destiny)) {
        if (!forgeMetal(weapon)) {
          blocked.push(weapon.label);
          continue;
        }
        // A forge key comes off a proved metal and opens the kit ladder, so each
        // forged metal is proved before the kits are asked for again.
        proveMetal(weapon);
        openKits();
      }
      buildWeapon(weapon);
    }

    // The auras, the fragments and the spirit orbs are what the last merge eats,
    // and none of them answers to the mine's daily clock — so they are stocked
    // before the daily gate is allowed to end the run. A day the mine cannot pay
    // for still moves the merge forward; the next run opens on the metal alone.
    stock({ brilliant: 75, bright: 125, spirit: 500, loyal: 250, ultimate: 1 });
    ensureBlinding();
    if (blocked.length > 0) {
      stopRun(
        "blod: Mine Crafting is spent today, so the " +
          blocked.join(" and ") +
          " metal(s) cannot be forged yet — the auras, fragments and orbs the last merge wants are stocked; run again after the daily reset"
      );
    }
    takeToken(FINAL);
  }

  acquire(BLOD_SHOP, BLOD, 1);
  bot.notify("Blinding Light of Destiny: in the bag");
}
