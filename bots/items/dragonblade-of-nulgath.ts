/// name: DragonBlade of Nulgath
/// desc: The member-only Nulgath blade: the two Behemoth blades off Bludrut Brawl trophies, the three twisted rows from 765, and the Legion Fenrir rune for 766.

// refs/skua-scripts/Nation/Various/DragonBlade[mem].cs, the DragonBlade half only
// (the Ebony variant is a Black Friday merge on top of this and is not walked).
//
// 766 Demanding Items of Nulgath (member)
//   DragonFire of Nulgath      1316  }
//   Crimson Plate of Nulgath   4695  }  the three twisted rows, one per 765
//   Crimson Face Plate         4961  }  turn-in (765 pays one of four)
//   Behemoth Blade of Light    5469  ← Bludrut Brawl, shop 222 battleon
//   Behemoth Blade of Shadow   5470  ← same
//   Legion Fenrir Rune        15390  ← temp, Legion Fenrir in underworld
//   Totem of Nulgath 5357 ×3          ← quest 726: 25 Essence + one Taro's Manslayer
//   → DragonBlade of Nulgath   5483
//
// 765 Twisted Items of Nulgath (member)
//   Totem of Nulgath 5357 ×3, Skull Warrior Rune 15391 (temp, Skull Warrior
//   underworld) → one of DragonFire / Crimson Plate / Crimson Face Plate /
//   Shadow Plate, chosen at turn-in.
//
// refs files this chain as member-only (`DragonBlade[mem].cs`) and refuses a free
// account before it starts; the quest data carries no upgrade flag on 765 or 766,
// so the run asks the server instead of assuming, and stops with the game's own
// words if it will not open. That check is first, because a thousand brawl
// trophies is a long way to walk for a quest that was never going to open.
const BLADE = 5483;
const BLADE_NAME = "DragonBlade of Nulgath";
const DEMANDING = 766;
const TWISTED = 765;

const DRAGONFIRE = 1316;
const CRIMSON = 4695;
const FACE_PLATE = 4961;
const TWISTS = [DRAGONFIRE, CRIMSON, FACE_PLATE];
const TWIST_NAMES: Record<number, string> = {
  1316: "DragonFire of Nulgath",
  4695: "Crimson Plate of Nulgath",
  4961: "Crimson Face Plate of Nulgath",
};

const LIGHT = 5469;
const SHADOW = 5470;
const BEHEMOTH: { item: number; name: string }[] = [
  { item: LIGHT, name: "Behemoth Blade of Light" },
  { item: SHADOW, name: "Behemoth Blade of Shadow" },
];

// Shop 222 in battleon is the brawl's own merge: the two war swords first, then
// the Behemoth blades on top of them, all paid in Combat Trophies.
const SHOP = 222;
const SHOP_MAP = "battleon";
const BASIC_WAR_SWORD = "Basic War Sword";
const STEEL_AFTERLIFE = "Steel Afterlife";
const BASIC_COST = 50;
const STEEL_COST = 50;
const BEHEMOTH_COST = 500;

const TOTEM = 5357;
const TOTEM_QUEST = 726;
const ESSENCE = 5356;
const ESSENCE_NEED = 25;
const MAN_SLAYER = 538;
const TARO = "Taro Blademaster";
const TERCESS = "tercessuinotlim";
const ESSENCE_CELL = "m2";
// The Dark Makai only spawn once Contract With the Abyss is done.
const UNLOCK = 9541;
const UNLOCK_ROUTE =
  "run bots/story/nation/abyss-contract.ts ... see bots/farm/nation/totems.ts: quest 9541 Contract With the Abyss comes after the tercessuinotlim map chain";

const UNDERWORLD = "underworld";
const FENRIR = "Legion Fenrir";
const FENRIR_RUNE = 15390;

const SKULL = "Skull Warrior";
const SKULL_RUNE = 15391;

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function owned(item: number | string): boolean {
  const record = bot.itemState(item) as { presence: string; banked: string };
  return record.presence === "present" || record.banked === "present";
}

/// One shop row bought by name and read back: the merge is the client's own, so
/// a refusal names what the shop says rather than what the bot assumed.
function buyRow(name: string): void {
  if (owned(name)) return;
  bot.travel(SHOP_MAP);
  const bought = bot.buyItemState(SHOP, name, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    throw new Error("dragonblade: shop " + SHOP + " in " + SHOP_MAP + " refused " + name + ": " + bought.status);
  }
  if (!owned(name)) {
    throw new Error("dragonblade: shop " + SHOP + " took the trophies without granting " + name);
  }
}

/// Which Behemoth blades are still missing. Walked by hand: `owned` reads the
/// client, and a `bot.*` call cannot be suspended inside a native callback.
function missingBehemoths(): string[] {
  const missing: string[] = [];
  for (const one of BEHEMOTH) {
    if (!owned(one.name)) missing.push(one.name);
  }
  return missing;
}

/// One twisted row still missing, in table order.
function firstMissingTwist(): number | null {
  for (const twist of TWISTS) {
    if (!owned(twist)) return twist;
  }
  return null;
}

function missingTwists(): number {
  let count = 0;
  for (const twist of TWISTS) {
    if (!owned(twist)) count += 1;
  }
  return count;
}

/// The war swords and both Behemoth blades, priced in trophies, in the order the
/// shop wants them. The trophies are the run's only long line, so the shortfall
/// is announced before the rounds start.
function behemothBlades(): void {
  const missing = missingBehemoths();
  if (missing.length === 0) return;

  let need = 0;
  if (!owned(BASIC_WAR_SWORD)) need += BASIC_COST;
  if (!owned(STEEL_AFTERLIFE)) need += STEEL_COST;
  need += missing.length * BEHEMOTH_COST;
  const short = need - brawlHeld();
  if (short > 0) {
    bot.notify(
      "dragonblade: " +
        missing.length +
        " Behemoth blade(s) -> " +
        need +
        " Combat Trophies, " +
        short +
        " short; the brawl pays about 10 a round"
    );
    brawlTrophies(need);
  }

  buyRow(BASIC_WAR_SWORD);
  buyRow(STEEL_AFTERLIFE);
  for (const one of BEHEMOTH) {
    buyRow(one.name);
  }
}

/// Totems for the 765 and 766 turn-ins: quest 726 takes 25 Essence of Nulgath and
/// one Taro's Manslayer a totem, and both are spent by the turn-in, so this farms
/// them per totem rather than in a batch.
function totems(want: number): void {
  if (heldOf(TOTEM) >= want) return;
  if (!bot.quest(UNLOCK).done()) {
    stopRun("dragonblade: quest " + UNLOCK + " is not done, so the Dark Makai do not spawn — " + UNLOCK_ROUTE);
  }
  while (!bot.ShouldExit && heldOf(TOTEM) < want) {
    const before = heldOf(TOTEM);
    bot.farm({
      item: ESSENCE,
      qty: ESSENCE_NEED,
      pickup: [ESSENCE],
      monster: "Dark Makai",
      map: TERCESS,
      cell: ESSENCE_CELL,
      notify: "essence of nulgath {held}/{qty}",
    });
    bot.farm({
      item: MAN_SLAYER,
      qty: 1,
      pickup: [MAN_SLAYER],
      monster: TARO,
      map: TERCESS,
      timeout: 900,
    });
    bot.questPlan(TOTEM_QUEST, {}, { choice: 0 });
    if (heldOf(TOTEM) <= before) {
      stopRun(
        "dragonblade: quest " +
          TOTEM_QUEST +
          " turned in at " +
          heldOf(TOTEM) +
          "/" +
          want +
          " totems without paying one, held essence " +
          heldOf(ESSENCE) +
          "/" +
          ESSENCE_NEED +
          " and manslayer " +
          heldOf(MAN_SLAYER) +
          "/1"
      );
    }
  }
}

/// The three twisted rows, one 765 turn-in each: the reward group is a choose-one
/// and `choice` pins the row, so the loop asks for the first row still missing.
function twistedRows(): void {
  // Only the temp rune has a farm to write: the three totems are already held by
  // the loop above, and a farm for them off the blademaster would hunt a monster
  // that never drops one.
  const TWISTED_HANDLERS = {
    "15391": [{ farm: { item: SKULL_RUNE, monster: SKULL, map: UNDERWORLD, source: "temp" } }],
  };
  let guard = 0;
  while (!bot.ShouldExit) {
    const want = firstMissingTwist();
    if (want === null) return;
    guard += 1;
    if (guard > 12) {
      stopRun(
        "dragonblade: quest " +
          TWISTED +
          " ran " +
          guard +
          " turns and still wants " +
          TWIST_NAMES[want]
      );
    }
    totems(3);
    // The totems are the requirement, so the handler above is a guard: what the
    // step actually spends is the three it just farmed.
    const before = missingTwists();
    // Same reason as 766: accept first so the two twisted rows already held are
    // read live rather than from the client's older snapshot.
    const twisted = bot.quest(TWISTED);
    if (twisted.active() !== true) twisted.accept();
    bot.questPlan(TWISTED, TWISTED_HANDLERS, { choice: want });
    const after = missingTwists();
    if (after >= before) {
      stopRun(
        "dragonblade: quest " +
          TWISTED +
          " turned in asking for " +
          TWIST_NAMES[want] +
          " and did not pay it (missing " +
          after +
          "/" +
          TWISTS.length +
          ")"
      );
    }
    bot.notify("dragonblade: twists " + (TWISTS.length - after) + "/" + TWISTS.length);
  }
}

if (owned(BLADE)) {
  bot.notify("dragonblade: " + BLADE_NAME + " already held");
} else {
  // refs' copy of this script is marked member-only and refuses a free account
  // before it starts, but the quest data itself carries no upgrade flag on 765 or
  // 766, so the bot does not invent that gate — it asks the server. The accept is
  // the answer, and a refusal prints in the game's own words.
  const member = (bot.me() as { upgraded: boolean }).upgraded === true;
  const opening = bot.quest(DEMANDING);
  if (opening.done() !== true && opening.active() !== true) {
    try {
      opening.accept();
    } catch (error) {
      stopRun(
        "dragonblade: the game refused quest " +
          DEMANDING +
          " — " +
          String(error) +
          " (level " +
          (bot.me() as { level: number }).level +
          (member ? ", member" : ", free account: refs files this chain as member-only") +
          ")"
      );
    }
    if (opening.active() !== true) {
      stopRun(
        "dragonblade: quest " +
          DEMANDING +
          " did not open and the game gave no refusal — it needs Rank 10 Evil and Contract With the Abyss done"
      );
    }
  }

  // The blades first: they are the trophies' long line, and a run that stops on
  // them stops early rather than after the twisted rows.
  behemothBlades();
  twistedRows();
  totems(3);

  // Open the quest before the plan validates it: the six permanent requirements
  // were all acquired during this run, and the client's requirement list is the
  // snapshot it loaded, which may predate them. The accept is what reloads it.
  // The totems are held by `totems(3)`; only the temp rune has a farm to write.
  const demanding = bot.quest(DEMANDING);
  if (demanding.active() !== true) demanding.accept();
  bot.questPlan(
    DEMANDING,
    {
      "15390": [{ farm: { item: FENRIR_RUNE, monster: FENRIR, map: UNDERWORLD, source: "temp" } }],
    },
    { choice: BLADE }
  );

  if (!owned(BLADE)) {
    stopRun("dragonblade: quest " + DEMANDING + " turned in and " + BLADE_NAME + " is not in the bag");
  }
  bot.notify("dragonblade: " + BLADE_NAME + " obtained");
}
