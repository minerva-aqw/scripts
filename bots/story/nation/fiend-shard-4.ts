/// name: Fiend Shard 4 - The Fiend Shard's Demand
/// desc: Finishes quest 9558 in one run: the Dilligas Crypt tiers into the Ancient Shogun Armor, the Wrath of Nulgath off its own shop, the Void Avenger Scythe with its 150 void auras, and then the two fronts the library already has bots for.
///
/// 9558 is the fourth rung of the Fiend Shard chain (slot 544), level 90, and it
/// eats five permanent items at once. The imported gbot walked it as one long
/// label ladder — accept 9558, then "Is not in inventory X → goto X" per material,
/// with every sub-material inlined — so this is the same ladder as a table, taken
/// in the order that banks the shared reagents once:
///
///   Shogun  ->  Wrath  ->  Void Avenger Scythe  ->  DeathLord  ->  Doomblade
///
/// The first three are here. The last two need Unidentified 34 by the handful and
/// the Doomblade's own Golden Hanzo Void, so they name the bots that already farm
/// them instead of growing a fourth copy of those chains.
///
/// The rest of the chain stays in bots/story/nation/fiend-shard.ts; rung three is
/// bots/story/nation/fiend-shard-3.ts.

const QUEST = 9558;
const LEVEL = 90;

const WRATH = 69698;
const AVENGER = 33547;
const SHOGUN = 69940;
const DEATHLORD = 54366;
const DOOMBLADE = 35398;

// The nation reagent rows the wheel (2857) pays.
const TAINTED = 4769;
const DARK_CRYSTAL = 4770;
const DIAMOND = 4771;
const GEM = 6136;
const UNI13 = 4762;
const BLOOD_GEM = 22332;
const TOTEM = 5357;
const VOUCHER_NM = 4862;
const UNI34 = 35769;
const APPROVAL = 13205;

// Dilligas' shop in evilwarnul holds the whole Crypt tier and the Shogun armor.
const SHOGUN_SHOP = 465;
const EVILWARNUL = "evilwarnul";

// The Wrath of Nulgath is a shop row in the Dark War nation, not a drop.
const WRATH_SHOP = 2123;
const WRATH_MAP = "darkwarnation";
const OVERFIEND = 6138;

// Juggernaut Items of Nulgath pays both the Overfiend Blade and the Reavers, one
// row per turn-in: the two are separate runs of the same quest.
const JUGG = 837;
const REAVERS = 4939;
const JUGG_NEEDS: NationNeed[] = [
  { item: TAINTED, name: "Tainted Gem", qty: 50 },
  { item: DARK_CRYSTAL, name: "Dark Crystal Shard", qty: 50 },
  { item: DIAMOND, name: "Diamond of Nulgath", qty: 13 },
  { item: GEM, name: "Gem of Nulgath", qty: 20 },
  { item: TOTEM, name: "Totem of Nulgath", qty: 3 },
  { item: VOUCHER_NM, name: "Voucher of Nulgath (non-mem)", qty: 1 },
];
// The Juggernaut rune is a temp grant off the Undead Bruisers in the underworld,
// the same room the Empowering sigil comes from.
const RUNE = 15389;
const SIGIL = 15392;
const UNDEAD_BRUISER = "underworld";
const UNDEAD_BRUISER_NAME = "Undead Bruiser";

// Empowering Items: the Death Scythe of Nulgath, and the Secret Item inside it.
const EMPOWER = 558;
const DEATH_SCYTHE = 4868;
const SECRET_ITEM = 623;
const SECRET = 4866;
const UNI_ITEM = 4867;

// Eternal Rest, the Void Avenger Scythe itself.
const ETERNAL_REST = 5025;
const BATWING = 2816;
const BATWING_QUEST = 498;
const SKULL = 2815;
const SISYPHEAN = 5749;
const HEART_OF_VOID = 6441;
const ETERNAL_SCYTHE = 12495;
const DRACOLICH_SCYTHE = 23714;
const VOID_AURA = 30613;
const VOID_AURA_WANT = 150;
const LETTER = 33368;
const AVENGER_APPROVAL = 1000;

// Retrieve Void Auras, 4432: ten essences, twenty each, one aura row a turn-in.
const AURA_QUEST = 4432;
const ESSENCES: { item: number; name: string; map: string }[] = [
  { item: 30602, name: "Astral Ephemerite Essence", map: "timespace" },
  { item: 30603, name: "Belrot the Fiend Essence", map: "citadel" },
  { item: 30604, name: "Black Knight Essence", map: "greenguardwest" },
  { item: 30605, name: "Tiger Leech Essence", map: "mudluk" },
  { item: 30606, name: "Carnax Essence", map: "aqlesson" },
  { item: 30607, name: "Chaos Vordred Essence", map: "necrocavern" },
  { item: 30608, name: "Dai Tengu Essence", map: "hachiko" },
  { item: 30609, name: "Unending Avatar Essence", map: "timevoid" },
  { item: 30610, name: "Void Dragon Essence", map: "dragonchallenge" },
  { item: 30611, name: "Creature Creation Essence", map: "maul" },
];

function bag(id: number): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

function owns(id: number): boolean {
  const record = bot.itemState(id) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

/// The wheel pays whatever of the list is short, in one shared loop.
function wheel(needs: NationNeed[], who: string): void {
  const short = nationShort(needs);
  if (short.length === 0) return;
  bot.notify("Fiend Shard 4: " + who + " — " + nationNames(short));
  nationSpin(short, who);
  const still = nationShort(needs);
  if (still.length > 0) {
    stopRun("fiend shard 4: " + who + " materials short after the wheel — " + nationNames(still));
  }
}

/// A permanent drop off one named monster, for the scythe pieces and the letters.
function drop(item: number, monster: string, map: string, who: string): void {
  if (owns(item)) return;
  bot.notify("Fiend Shard 4: " + who);
  bot.farm({
    item: item,
    qty: 1,
    monster: monster,
    map: map,
    noProgressTimeout: 0,
    timeout: 600,
  });
  if (!owns(item)) {
    stopRun("fiend shard 4: " + who + " did not drop off " + monster + " in " + map);
  }
}

/// A temp grant off one named monster: the two Undead Bruiser rows.
function grant(item: number, monster: string, map: string, who: string): void {
  bot.notify("Fiend Shard 4: " + who);
  bot.farm({
    item: item,
    qty: 1,
    monster: monster,
    map: map,
    source: "temp",
    pickup: [item],
    noProgressTimeout: 0,
    timeout: 600,
  });
}

/// `bot.buyItemState` by name, which is how the Dilligas and Dark War rows are
/// stocked: the shop answers "not_stocked" if the name is wrong, so a wrong name
/// is a thrown error and not a silent no-op.
function buyName(shop: number, map: string, name: string): void {
  bot.travel(map);
  const bought = bot.buyItemState(shop, name, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    throw new Error("buy " + name + " at shop " + shop + " in " + map + ": " + bought.status);
  }
}

/// One quest turned in for one named row. `choice` is the reward item's id.
function forRow(quest: number, choice: number, item: number, who: string, reps: number): void {
  let laps = 0;
  while (bot.ShouldExit !== true && bag(item) < reps && laps < reps * 2 + 4) {
    laps += 1;
    bot.questPlan(quest, {}, { choice: choice });
  }
  if (bag(item) < reps) {
    stopRun("fiend shard 4: quest " + quest + " paid " + bag(item) + "/" + reps + " " + who);
  }
}

/// Totem of Nulgath, quest 726: twenty-five essence and Taro's Manslayer a totem.
const TOTEM_QUEST = 726;
const ESSENCE = 5356;
const MAN_SLAYER = 538;
const TARO = "Taro Blademaster";

function totems(want: number): void {
  while (bot.ShouldExit !== true && bag(TOTEM) < want) {
    bot.farm({
      item: ESSENCE,
      qty: 25,
      monster: "Dark Makai",
      map: "tercessuinotlim",
      pickup: [ESSENCE],
    });
    if (!owns(MAN_SLAYER)) {
      drop(MAN_SLAYER, TARO, "tercessuinotlim", "Taro's Manslayer");
    }
    const before = bag(TOTEM);
    bot.questPlan(TOTEM_QUEST, {}, { choice: TOTEM });
    if (bag(TOTEM) <= before) {
      stopRun("fiend shard 4: quest " + TOTEM_QUEST + " turned in at " + bag(TOTEM) + "/" + want + " totems");
    }
  }
}

// ---------------------------------------------------------------------- Shogun
// Dilligas' whole Crypt tier is three shop rows and then the armor, and the
// reagent rows overlap, so each tier tops up what the next one still needs.
function shogun(): void {
  if (owns(SHOGUN)) return;

  wheel(
    [
      { item: DIAMOND, name: "Diamond of Nulgath", qty: 310 },
      { item: TAINTED, name: "Tainted Gem", qty: 200 },
      { item: DARK_CRYSTAL, name: "Dark Crystal Shard", qty: 100 },
      { item: GEM, name: "Gem of Nulgath", qty: 60 },
      { item: BLOOD_GEM, name: "Blood Gem of the Archfiend", qty: 35 },
    ],
    "ancient shogun armor"
  );
  totems(10);

  // Crypt Soldier is a bare diamond row; the two above it are its own price plus
  // gems, and the armor is the three tiers plus the totems.
  bot.notify("Fiend Shard 4: Ancient Shogun Armor");
  buyName(SHOGUN_SHOP, EVILWARNUL, "Crypt Soldier");
  buyName(SHOGUN_SHOP, EVILWARNUL, "Crypt Knight");
  buyName(SHOGUN_SHOP, EVILWARNUL, "Crypt Samurai");
  buyName(SHOGUN_SHOP, EVILWARNUL, "Ancient Shogun Armor");
  if (!owns(SHOGUN)) {
    stopRun("fiend shard 4: shop " + SHOGUN_SHOP + " took the Crypt tiers and paid no Ancient Shogun Armor");
  }
}

// ----------------------------------------------------------------------- Wrath
// The Wrath of Nulgath is bought in the Dark War nation for the Overfiend Blade
// and a stack of nation rows, so the blade comes first.
function wrath(): void {
  if (owns(WRATH)) return;

  if (!owns(OVERFIEND)) {
    bot.notify("Fiend Shard 4: Overfiend Blade of Nulgath");
    wheel(JUGG_NEEDS, "overfiend blade");
    totems(3);
    grant(RUNE, UNDEAD_BRUISER_NAME, UNDEAD_BRUISER, "Undead Bruiser Rune");
    forRow(JUGG, OVERFIEND, OVERFIEND, "Overfiend Blade of Nulgath", 1);
  }

  wheel(
    [
      { item: TAINTED, name: "Tainted Gem", qty: 80 },
      { item: DARK_CRYSTAL, name: "Dark Crystal Shard", qty: 60 },
      { item: DIAMOND, name: "Diamond of Nulgath", qty: 100 },
      { item: UNI13, name: "Unidentified 13", qty: 1 },
      { item: VOUCHER_NM, name: "Voucher of Nulgath (non-mem)", qty: 1 },
    ],
    "wrath of nulgath"
  );

  bot.notify("Fiend Shard 4: Wrath of Nulgath");
  buyName(WRATH_SHOP, WRATH_MAP, "Wrath of Nulgath");
  if (!owns(WRATH)) {
    stopRun(
      "fiend shard 4: shop " +
        WRATH_SHOP +
        " in " +
        WRATH_MAP +
        " did not stock the Wrath of Nulgath — that row also asks the member Voucher of Nulgath, which is the one row the wheel pays as the non-member voucher"
    );
  }
}

// --------------------------------------------------------- Void Avenger Scythe
// Eleven rows, and the reference's own routes for every one of them: the
// Blightfang skull chain, the Empowering scythe, the Juggernaut reavers, four
// one-monster drops, a thousand approvals, the two hundred dark crystals the
// wheel pays, and the hundred and fifty void auras off Retrieve Void Auras.
function voidAura(): void {
  if (bag(VOID_AURA) >= VOID_AURA_WANT) return;
  bot.notify("Fiend Shard 4: void auras " + bag(VOID_AURA) + "/" + VOID_AURA_WANT);
  let laps = 0;
  while (bot.ShouldExit !== true && bag(VOID_AURA) < VOID_AURA_WANT) {
    laps += 1;
    if (laps > 60) {
      stopRun(
        "fiend shard 4: " + laps + " void aura turn-ins and still " + bag(VOID_AURA) + "/" + VOID_AURA_WANT
      );
    }
    for (const essence of ESSENCES) {
      bot.farm({
        item: essence.item,
        qty: 20,
        monster: "*",
        map: essence.map,
        source: "temp",
        pickup: [essence.item],
      });
    }
    const before = bag(VOID_AURA);
    bot.questPlan(AURA_QUEST, {}, { choice: VOID_AURA });
    if (bag(VOID_AURA) <= before) {
      bot.notify("Fiend Shard 4: " + AURA_QUEST + " paid no aura row, re-reading the essences");
    }
  }
}

function approval(want: number): void {
  if (bag(APPROVAL) >= want) return;
  bot.notify("Fiend Shard 4: Nulgath's Approval " + bag(APPROVAL) + "/" + want);
  // The nation's own room: r9 is where the reference grinds them, and the drop
  // is a bag row, so the pickup names it.
  bot.farm({
    item: APPROVAL,
    qty: want,
    monster: "*",
    map: EVILWARNUL,
    cell: "r9",
    pickup: [APPROVAL],
    notify: "approval {held}/{qty}",
  });
}

function voidAvenger(): void {
  if (owns(AVENGER)) return;

  // Batwing Scythe: the Blightfang skull is the temp row, and quest 498 pays the
  // scythe for it. The scythe is not a drop of its own, so this is the loop the
  // reference runs — skull, turn-in, check.
  if (!owns(BATWING)) {
    let laps = 0;
    while (!owns(BATWING) && bot.ShouldExit !== true && laps < 6) {
      laps += 1;
      bot.farm({
        item: SKULL,
        qty: 1,
        monster: "Blightfang",
        map: "darkoviagrave",
        source: "temp",
        pickup: [SKULL],
        noProgressTimeout: 0,
        timeout: 600,
      });
      bot.questPlan(BATWING_QUEST, {}, { choice: BATWING });
    }
    if (!owns(BATWING)) {
      stopRun("fiend shard 4: quest " + BATWING_QUEST + " paid no Batwing Scythe after " + laps + " skulls");
    }
  }

  // Death Scythe of Nulgath, and the Secret Item inside it.
  if (!owns(DEATH_SCYTHE)) {
    if (!owns(UNI_ITEM)) {
      drop(SECRET, "Hidden Spy", "willowcreek", "The Secret 1");
      bot.questPlan(SECRET_ITEM, {});
      if (!owns(UNI_ITEM)) {
        stopRun("fiend shard 4: quest " + SECRET_ITEM + " paid no Unidentified Item of Nulgath");
      }
    }
    wheel(
      [
        { item: UNI13, name: "Unidentified 13", qty: 2 },
        { item: DIAMOND, name: "Diamond of Nulgath", qty: 10 },
      ],
      "death scythe of nulgath"
    );
    grant(SIGIL, UNDEAD_BRUISER_NAME, UNDEAD_BRUISER, "Undead Bruiser Sigil");
    forRow(EMPOWER, DEATH_SCYTHE, DEATH_SCYTHE, "Death Scythe of Nulgath", 1);
  }

  // Ungodly Reavers, the Juggernaut quest's other row.
  if (!owns(REAVERS)) {
    wheel(JUGG_NEEDS, "ungodly reavers");
    totems(3);
    grant(RUNE, UNDEAD_BRUISER_NAME, UNDEAD_BRUISER, "Undead Bruiser Rune");
    forRow(JUGG, REAVERS, REAVERS, "Ungodly Reavers of Nulgath", 1);
  }

  wheel(
    [{ item: DARK_CRYSTAL, name: "Dark Crystal Shard", qty: 200 }],
    "void avenger scythe"
  );

  drop(SISYPHEAN, "Wind Elemental", "dragonplane", "Scythe of Sisyphean");
  drop(HEART_OF_VOID, "Void Dragon", "void", "Heart of the Void");
  drop(ETERNAL_SCYTHE, "Dark Sepulchure", "sepulchure", "The Scythe of Eternal Rest");
  drop(DRACOLICH_SCYTHE, "Avatar of Desolich", "dragonheart", "Dracolich Destroyer Scythe");
  drop(LETTER, "Burning Witch", "citadel", "Letter from Asuka and Tendou");
  approval(AVENGER_APPROVAL);
  voidAura();

  bot.notify("Fiend Shard 4: Void Avenger Scythe");
  bot.questPlan(ETERNAL_REST, {}, { choice: AVENGER });
  if (!owns(AVENGER)) {
    bot.pickupNow(AVENGER);
    if (!owns(AVENGER)) {
      stopRun("fiend shard 4: quest " + ETERNAL_REST + " turned in without the Void Avenger Scythe");
    }
  }
}

// ------------------------------------------------------------------ DeathLord
// Quest 7900 IT Calls to You, with its row of the same name.
const DEATHLORD_QUEST = 7900;

function deathlord(): void {
  if (owns(DEATHLORD)) return;
  // 7900 wants ten Unidentified 34, and that is Willpower Extraction's ladder
  // (5258) — named rather than grown here, so the rest of this bot's work is
  // still banked when it stops.
  if (bag(UNI34) < 10) {
    stopRun(
      "fiend shard 4: the Archfiend DeathLord wants 10 Unidentified 34 (held " +
        bag(UNI34) +
        ") — run bots/farm/nation/uni-34.ts, then this bot resumes on what is left"
    );
  }
  wheel(
    [
      { item: DIAMOND, name: "Diamond of Nulgath", qty: 150 },
      { item: GEM, name: "Gem of Nulgath", qty: 50 },
      { item: UNI13, name: "Unidentified 13", qty: 5 },
      { item: BLOOD_GEM, name: "Blood Gem of the Archfiend", qty: 20 },
      { item: VOUCHER_NM, name: "Voucher of Nulgath (non-mem)", qty: 1 },
    ],
    "archfiend deathlord"
  );
  totems(3);
  bot.notify("Fiend Shard 4: Archfiend DeathLord");
  forRow(DEATHLORD_QUEST, DEATHLORD, DEATHLORD, "Archfiend DeathLord", 1);
}

// ------------------------------------------------------------------- the walk
if (bot.quest(QUEST).completed() === true || bot.quest(QUEST).done()) {
  bot.notify("Fiend Shard 4: 9558 already done");
} else {
  requireLevel("fiend shard 4", LEVEL);

  // Step one of the gbot's ladder is the accept itself: every material below can
  // be held while the quest is open, and the counters only read while it is.
  const quest = bot.quest(QUEST);
  if (quest.active() !== true) quest.accept();
  if (quest.active() !== true) {
    stopRun("fiend shard 4: quest " + QUEST + " would not open on this character");
  }

  const STEPS = [
    { name: "Ancient Shogun Armor", held: () => owns(SHOGUN), take: shogun },
    { name: "Wrath of Nulgath", held: () => owns(WRATH), take: wrath },
    { name: "Void Avenger Scythe", held: () => owns(AVENGER), take: voidAvenger },
    { name: "Archfiend DeathLord", held: () => owns(DEATHLORD), take: deathlord },
  ];

  let passes = 0;
  for (let next = firstMissing(); next !== null; next = firstMissing()) {
    passes += 1;
    if (passes > STEPS.length * 3) {
      stopRun("fiend shard 4: " + passes + " ladder passes and 9558 still has rows short");
    }
    bot.notify("Fiend Shard 4: step " + passes + " — " + next.name);
    next.take();
  }

  function firstMissing() {
    for (const step of STEPS) {
      if (!step.held()) return step;
    }
    return null;
  }

  // The fifth front is the one this bot does not own: 5259 Nulgath Demands Work
  // already has a bot, and its Golden Hanzo Void is a front of its own. The four
  // pieces above are banked, so this is a stop that costs nothing to resume.
  if (!owns(DOOMBLADE)) {
    stopRun(
      "fiend shard 4: the other four are held; run bots/farm/nation/nulgath-demands-work.ts for the Doomblade of Destruction (" +
        DOOMBLADE +
        "), then this bot is the hand-in"
    );
  }

  bot.questPlan(QUEST, {});
  if (bot.quest(QUEST).done() !== true) {
    stopRun("fiend shard 4: every piece is held and 9558 did not move the chain slot");
  }
  bot.notify("Fiend Shard 4: 9558 done");
}
