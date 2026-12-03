/// name: Malgor's Armor Set
/// desc: Quest 9127 in fireavatar for ShadowLord's Helm and Malgor the ShadowLord: five Shadow of War materials, elemental cores and eighty-five vouchers into seven merge rows, then two turn-ins.

const QUEST = 9127;
const LEVEL = 80;
const RANK = 10;
const FACTION_RANK = 10;

const HELM = 76560;
const ARMOR = 76559;

// Three of the six pieces are bought for two vouchers, so the gold is the
// largest single cost: 85 half-million and 15 hundred-thousand rows a set.
const V500 = 61043;
const V500_SHOP = 395;
const ALCHEMY = "alchemyacademy";
const V100 = 62749;
const V100_SHOP = 693;
const SPELLCRAFT = "spellcraft";
const V500_SETS = 85;
const V100_SETS = 15;

// The four Shadow of War materials, each one turn-in of its own repeatable
// quest, and the per-set counts the seven merge rows add up to.
const GARISH = 71820;
const GARISH_QUEST = 8813;
const GARISH_N = 95;
const TIMESKEEP = "timekeep";

const SEAMS = 71952;
const SEAMS_QUEST_A = 8814;
const SEAMS_QUEST_B = 8815;
const SEAMS_N = 557;
const STREAMWAR = "streamwar";
const SEAMS_CELL = "r3a";

const THREAD = 72743;
const THREAD_QUEST = 8869;
const THREAD_N = 67;
const DEADLINES = "deadlines";

const ACQ = 73825;
const ACQ_QUEST = 8966;
const ACQ_N = 40;
const WORLDSCORE = "worldscore";

const WILL = 71626;
const WILL_QUEST = 8788;
const WILL_N = 73;
const RUINEDCROWN = "ruinedcrown";

const CORE = 76483;
const CORE_QUEST = 9126;
const CORE_N = 40;
const MANACRADLE = "manacradle";

// Fragments are the last row the streamwar shop carries, and the green slayer is
// a merge into the dark one, so it is built first.
const PIECES = [
  { item: 71827, name: "Green Dragon Slayer", map: STREAMWAR, shop: 2163 },
  { item: 71905, name: "Dark Dragon Slayer", map: STREAMWAR, shop: 2163 },
  { item: 76482, name: "Dragon's Tear", map: MANACRADLE, shop: 2242 },
  { item: 70580, name: "Timestream Ravager", map: DEADLINES, shop: 2169 },
  { item: 71608, name: "Mana Guardian", map: TIMESKEEP, shop: 2161 },
  { item: 73570, name: "Mystical Devotee of Mana", map: WORLDSCORE, shop: 2182 },
  { item: 70606, name: "ShadowFlame Defender", map: RUINEDCROWN, shop: 2156 },
];

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

/// `mergeOne(piece)`: one shop row. The map is joined first — a merge shop
/// answers only in its own map — and the row is read back, because a merge
/// spends its materials whether the row pays or not.
function mergeOne(piece: { item: number; name: string; map: string; shop: number }): void {
  bot.travel(piece.map);
  const bought = bot.buyItemState(piece.shop, piece.item, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    stopRun(
      "malgor's armor set: merge " +
        piece.name +
        " at shop " +
        piece.shop +
        " in " +
        piece.map +
        ": " +
        bought.status
    );
  }
  if (heldOf(piece.item) < 1) {
    stopRun(
      "malgor's armor set: shop " +
        piece.shop +
        " in " +
        piece.map +
        " did not hand over " +
        piece.name +
        " — its materials were spent either way"
    );
  }
}

// Garish Remnant: the resignation letter is a solo drop, the drool and wings are
// the farm's eight each.
function farmGarish(qty: number): void {
  farmQuestMaterial(GARISH_QUEST, GARISH, qty, 0, [
    { monster: "Mal-formed Gar", map: TIMESKEEP, count: 1, item: 71809, timeout: 900, source: "temp" },
    { monster: "Mumbler", map: TIMESKEEP, count: 8, item: 71810, source: "temp" },
    { monster: "Decaying Locust", map: TIMESKEEP, count: 8, item: 71811, source: "temp" },
  ]);
}

// Prismatic Seams: two quests pay the same row off any monster in the northern
// cell, so both are registered and the kill is the whole leg.
function farmSeams(qty: number): void {
  if (heldOf(SEAMS) >= qty) return;
  bot.quest.register([SEAMS_QUEST_A, SEAMS_QUEST_B], { choice: 0 });
  try {
    bot.farm({
      item: SEAMS,
      qty: qty,
      monster: "*",
      map: STREAMWAR,
      cell: SEAMS_CELL,
      noProgressTimeout: 0,
      notify: "prismatic seams {held}/{qty}",
    });
  } finally {
    bot.quest.unregister([SEAMS_QUEST_A, SEAMS_QUEST_B]);
  }
}

// Unbound Thread: two eight-kill legs and the dragon's scale.
function farmThread(qty: number): void {
  farmQuestMaterial(THREAD_QUEST, THREAD, qty, 0, [
    { monster: "Frenzied Mana", map: DEADLINES, count: 8, item: 72741, source: "temp" },
    { monster: "Shadowfall Warrior", map: DEADLINES, count: 8, item: 72740, source: "temp" },
    { monster: "Eternal Dragon", map: DEADLINES, count: 1, item: 72742, timeout: 1800, source: "temp" },
  ]);
}

// Acquiescence: fourteen of each stone, and the Mask's favour once.
function farmAcq(qty: number): void {
  farmQuestMaterial(ACQ_QUEST, ACQ, qty, 0, [
    { monster: "Elemental Attempt", map: WORLDSCORE, count: 14, item: 73822, source: "temp" },
    { monster: "Crystalized Mana", map: WORLDSCORE, count: 14, item: 73823, source: "temp" },
    { monster: "Mask of Tranquility", map: WORLDSCORE, count: 1, item: 73824, timeout: 900, source: "temp" },
  ]);
}

// Willpower: Warlic's favour once, eight samples and eight residues.
function farmWill(qty: number): void {
  farmQuestMaterial(WILL_QUEST, WILL, qty, 0, [
    { monster: "Calamitous Warlic", map: RUINEDCROWN, count: 1, item: 71569, timeout: 1800, source: "temp" },
    { monster: "Mana-Burdened Mage", map: RUINEDCROWN, count: 8, item: 71568, source: "temp" },
    { monster: "Frenzied Mana", map: RUINEDCROWN, count: 8, item: 71567, source: "temp" },
  ]);
}

// Elemental Core: twenty tears, a shard and a scale a core.
function farmCores(qty: number): void {
  farmQuestMaterial(CORE_QUEST, CORE, qty, 0, [
    { monster: "Dark Tainted Mana", map: MANACRADLE, count: 20, item: 76479, timeout: 900, source: "temp" },
    { monster: "Malgor", map: MANACRADLE, count: 1, item: 76480, timeout: 900, source: "temp" },
    { monster: "The Mainyu", map: MANACRADLE, count: 1, item: 76481, timeout: 900, source: "temp" },
  ]);
}

if (heldOf(HELM) > 0 && heldOf(ARMOR) > 0) {
  bot.notify("Malgor's Armor Set already held");
} else {
  requireLevel("malgor's armor set", LEVEL);
  requireRank("malgor's armor set", "Evil", FACTION_RANK);
  requireRank("malgor's armor set", "Blacksmithing", RANK);

  // One set a reward row: the quest pays two rows and each turn-in takes one, so
  // a character holding one of them builds a single set.
  const sets = (heldOf(HELM) > 0 ? 0 : 1) + (heldOf(ARMOR) > 0 ? 0 : 1);
  needGold("malgor's armor set", 500000 * V500_SETS * sets + 100000 * V100_SETS * sets);

  // Materials first, merges second: a merge row spends what it is given even
  // when it refuses, so nothing is paid for before every leg is in the bag.
  farmGarish(GARISH_N * sets);
  farmSeams(SEAMS_N * sets);
  farmThread(THREAD_N * sets);
  farmAcq(ACQ_N * sets);
  farmWill(WILL_N * sets);
  farmCores(CORE_N * sets);

  buyStock(V500_SHOP, ALCHEMY, V500, "Gold Voucher 500k", V500_SETS * sets);
  buyStock(V100_SHOP, SPELLCRAFT, V100, "Gold Voucher 100k", V100_SETS * sets);

  for (let set = 0; set < sets; set++) {
    for (const piece of PIECES) mergeOne(piece);
  }

  // Row 0 is the helm and row 1 the armour in the quest's own reward order. A
  // turn-in that pays the wrong row is caught by the missing check below, not
  // silently paid for twice.
  for (let row = 0; row < 2; row++) {
    const target = row === 0 ? HELM : ARMOR;
    if (heldOf(target) > 0) continue;

    const before = heldOf(target);
    bot.questPlan(QUEST, {}, { choice: row });
    if (heldOf(target) <= before) {
      stopRun(
        "malgor's armor set: quest " +
          QUEST +
          " row " +
          row +
          " turned in without paying (held " +
          heldOf(target) +
          "/1) — a set was spent either way, so the reward order wants re-reading live"
      );
    }
  }

  if (heldOf(HELM) < 1 || heldOf(ARMOR) < 1) {
    stopRun(
      "malgor's armor set: helm " +
        heldOf(HELM) +
        "/1 and armour " +
        heldOf(ARMOR) +
        "/1 after " +
        sets +
        " sets"
    );
  }
  bot.notify("Malgor's Armor Set: ShadowLord's Helm and Malgor the ShadowLord held");
}
