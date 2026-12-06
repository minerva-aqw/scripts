/// name: Unidentified 34
/// desc: Farm Willpower Extraction (5258) for Unidentified 34: the Nulgath gold shops, the wheel, and the Facebreakers and Totem chains behind it.

const QUEST = 5258;
const LEVEL = 75;
const ITEM = 35769;
const WANT = 10;

// The nine turn-in materials.
const UNI19 = 4752;
const CHAOROOT = 11481;
const DOOMATTER = 11477;
const APPROVAL = 13205;
const APPROVAL_NEED = 50;
const FAVOR = 13032;
const FAVOR_NEED = 50;
const MTS = 5640;
const NECROT = 11480;
const FACEBREAKERS = 18768;
const LICH = 1285;
const TOTEM = 5357;
const GOLD_PARTS = 5;

// The three gold shops.
const TERCESS = "tercessuinotlim";
const TERCESS_SHOP = 1951;
const ARAN = "arcangrove";
const ARAN_SHOP = 214;
const SHADOWFALL = "shadowfall";
const LICH_SHOP = 89;

// Swindle's wheel, 2857: one Relic of Chaos a spin, and it pays Unidentified 13,
// Unidentified 19, Tainted Gem, Dark Crystal Shard, Diamond and Essence of
// Nulgath. A stack can take dozens of spins, so a run that never sees the row
// stops instead of spinning the map forever.
const SUPPLIES = 2857;
const MAX_SPINS = 150;
const RELIC = 67266;
const ESCHERION = "escherion";
const BOSS_CELL = "Boss";

const UNI13 = 4762;
const TAINTED = 4769;
const DCS = 4770;
const DIAMOND = 4771;
const ESSENCE = 5356;
const ESSENCE_NEED = 25;

// "Kindness" of Nulgath, 3046: the Facebreakers, off two one-drop rooms.
const KINDNESS = 3046;
const BREAKER = 857;
const TERROX = 1961;

// Totem of Nulgath, 726: 25 Essence and one Taro's Manslayer.
const TOTEM_QUEST = 726;
const MANSLAYER = 538;
const TARO = "Taro Blademaster";

// Swindle's Return Policy (7551): one Receipt of Swindle a turn-in, plus the
// chosen reagent. Necrot, Chaoroot and Doomatter are receipt merges at 1951
// (one receipt per ten), not gold rows.
const SWINDLE = 7551;
const RECEIPT = 57446;
const RUNE = 15395;
const UNI1 = 4700;
const UNI6 = 4715;
const UNI9 = 4718;
const UNI16 = 4749;
const UNI20 = 4767;

// Nulgath's Approval and Archfiend's Favor drop together off the same room.
const WARNUL = "evilwarnul";
const WARNUL_CELL = "r9";

function held(id: number): number {
  return (bot.itemState(id) as { qty: number }).qty;
}

/// One gold-shop row. A shop answers only in its own map, and a refusal is the
/// client's verdict: not enough gold, out of stock, or not on this account.
function buy(shop: number, map: string, id: number, qty: number, name: string): void {
  const short = qty - held(id);
  if (short <= 0) return;
  bot.travel(map);
  const trade = bot.buyItemState(shop, id, short) as { ok: boolean; status: string };
  if (!trade.ok) stopRun("unidentified 34: shop " + shop + " in " + map + " refused " + name + " (" + trade.status + ")");
}

function spinFor(id: number, qty: number, name: string): void {
  bot.quest.register([SUPPLIES], { interval: 0 });
  let spins = 0;
  try {
    while (!bot.ShouldExit && held(id) < qty) {
      if (spins >= MAX_SPINS) {
        stopRun("unidentified 34: " + name + " " + held(id) + "/" + qty + " after " + spins + " spins of quest " + SUPPLIES);
      }
      spins += 1;
      bot.notify("Unidentified 34: " + name + " " + held(id) + "/" + qty);
      bot.kill({
        monster: "Escherion",
        map: ESCHERION,
        cell: BOSS_CELL,
        blockers: "Staff of Inversion",
        pickup: RELIC,
        count: 1,
      });
    }
  } finally {
    bot.quest.unregister([SUPPLIES]);
  }
}

function tempHeld(id: number): number {
  return (bot.tempState(id) as { qty?: number }).qty || 0;
}

/// One Dark Makai Rune off Dark Makai: Skua banks it to temp and 7551 takes
/// it from there, so the farm counts temp like the Slain in roents.
function rune(): void {
  if (tempHeld(RUNE) > 0) return;
  bot.farm({ item: RUNE, monster: "Dark Makai", map: "tercessuinotlim", cell: "m1", source: "temp", pickup: [RUNE] });
}

/// Receipts to `want`: one 7551 turn-in each, runes plus the five wheel gems.
/// The turn-in pays the receipt on top of the chosen row, so a lap that grows
/// nothing is a missing auto-grant and not a farm to keep running.
function receipts(want: number): void {
  while (!bot.ShouldExit && held(RECEIPT) < want) {
    rune();
    spinFor(UNI6, 1, "Unidentified 6");
    spinFor(UNI1, 1, "Unidentified 1");
    spinFor(UNI16, 1, "Unidentified 16");
    spinFor(UNI9, 1, "Unidentified 9");
    spinFor(UNI20, 1, "Unidentified 20");

    const before = held(RECEIPT);
    bot.questPlan(SWINDLE, {}, { choice: 0 });
    if (held(RECEIPT) <= before) {
      stopRun(
        "unidentified 34: quest " + SWINDLE + " turned in at " + held(RECEIPT) + "/" + want + " Receipts of Swindle without a receipt"
      );
    }
  }
}

function goldParts(): void {
  // One receipt per ten of each merge row, so a lap tops up three.
  receipts(3);
  buy(LICH_SHOP, SHADOWFALL, LICH, 1, "Shadow Lich");
  buy(TERCESS_SHOP, TERCESS, NECROT, GOLD_PARTS, "Necrot");
  buy(TERCESS_SHOP, TERCESS, CHAOROOT, GOLD_PARTS, "Chaoroot");
  buy(TERCESS_SHOP, TERCESS, DOOMATTER, GOLD_PARTS, "Doomatter");
  buy(ARAN_SHOP, ARAN, MTS, 1, "Mystic Tribal Sword");

  // Unidentified 19 is a gold row for members and a wheel row for everyone else.
  if ((bot.me() as { upgraded: boolean }).upgraded === true) {
    buy(TERCESS_SHOP, TERCESS, UNI19, 1, "Unidentified 19");
  } else {
    spinFor(UNI19, 1, "Unidentified 19");
  }
}

function approvals(): void {
  // Both rows drop off the same monsters, so a favor shortfall is farmed by
  // asking for the approval the pair still owes rather than a second pass. The
  // target is a held count: what this lap has, plus the favor it is short. Three
  // passes is a favor that trailed two farms and is not a drop rate to keep
  // buying.
  for (let pass = 0; pass < 3; pass += 1) {
    if (held(APPROVAL) >= APPROVAL_NEED && held(FAVOR) >= FAVOR_NEED) return;
    bot.farm({
      item: APPROVAL,
      qty: Math.max(APPROVAL_NEED, held(APPROVAL) + FAVOR_NEED - held(FAVOR)),
      monster: "*",
      map: WARNUL,
      cell: WARNUL_CELL,
      pickup: [APPROVAL, FAVOR],
    });
  }
  if (held(APPROVAL) < APPROVAL_NEED || held(FAVOR) < FAVOR_NEED) {
    stopRun(
      "unidentified 34: " +
        WARNUL +
        " " +
        WARNUL_CELL +
        " left " +
        held(APPROVAL) +
        "/" +
        APPROVAL_NEED +
        " approval and " +
        held(FAVOR) +
        "/" +
        FAVOR_NEED +
        " favor"
    );
  }
}

function facebreakers(): void {
  if (held(FACEBREAKERS) >= 1) return;

  spinFor(TAINTED, 5, "Tainted Gem");
  spinFor(DCS, 5, "Dark Crystal Shard");
  spinFor(DIAMOND, 1, "Diamond of Nulgath");
  spinFor(UNI13, 1, "Unidentified 13");

  bot.questPlan(KINDNESS, {
    "857": [{ farm: { item: BREAKER, monster: "Grand Inquisitor", map: "citadel", pickup: BREAKER } }],
    "1961": [{ farm: { item: TERROX, monster: "Bone Terror", map: "battleundera", pickup: TERROX } }],
  });
  if (held(FACEBREAKERS) < 1) stopRun("unidentified 34: quest " + KINDNESS + " paid no Facebreakers of Nulgath");
}

function totem(): void {
  if (held(TOTEM) >= 1) return;

  spinFor(ESSENCE, ESSENCE_NEED, "Essence of Nulgath");
  bot.questPlan(TOTEM_QUEST, {
    "538": [{ farm: { item: MANSLAYER, monster: TARO, map: TERCESS, pickup: MANSLAYER } }],
  });
  if (held(TOTEM) < 1) stopRun("unidentified 34: quest " + TOTEM_QUEST + " paid no Totem of Nulgath");
}

// One turn-in's worth of the nine materials.
function materials(): void {
  goldParts();
  approvals();
  facebreakers();
  totem();
}

// Willpower Extraction pays one of the x1/x2/x3/x5 rows at the same rate, so
// the client reports no choose-one group and the turn-in takes -1.
const REWARDS = (bot.quest(QUEST).info() as { rewards?: number }).rewards ?? 0;
const CHOICE = REWARDS > 0 ? 0 : -1;

if (held(ITEM) >= WANT) {
  bot.notify("Unidentified 34: already " + held(ITEM) + "/" + WANT);
} else {
  requireLevel("unidentified 34", LEVEL);

  let have = held(ITEM);
  while (!bot.ShouldExit && have < WANT) {
    materials();

    const before = have;
    bot.questPlan(QUEST, {}, { choice: CHOICE });
    // A turn-in that paid nothing is a refused hand-in, not something another
    // lap of the same nine rows fixes.
    have = held(ITEM);
    if (have <= before) {
      stopRun("unidentified 34: quest " + QUEST + " turned in at " + have + "/" + WANT);
    }
  }

  bot.notify("Unidentified 34: " + have + "/" + WANT);
}
