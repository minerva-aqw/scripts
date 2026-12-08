/// name: ArchMage
/// desc: Unlock the ArchMage class: the 8909-8911 setup chains, five Unbound Tomes, the five Books, 250 Elemental Bindings and the Ascension turn-in. Needs level 80, five rank-10 factions and about 20M gold across runestones, quills and insignia merges; boss-rate singletons make this a long run.

// Skua's chain (`Other/Classes/ArchMage/CoreArchMage.cs`): rep gates, then
// 8918 with one tome per book, scrolls through the ink shop, boss drops for
// the singletons, Prismatas for bindings. The quest records carry every id
// below; the maps and cells are Skua's rooms.

const CLASS_NAME = "ArchMage";

const LEVEL = 80;

// 9123-9126 need a dodge class, so they are done by hand before this starts;
// 9126's own done() is the marker.
const MANUAL_STORY = 9126;

// Faction ids verified against quest-data, not the guide: 30 gates a quest
// named Loremaster University, 38 gates Drakath's Armor and Path of Chaos, 22
// opens on Something Smells Rotten in EtherStorm, 43 is the fire line, 23 is
// SpellCrafting from archpaladin's own record. The bot reads names, so a
// renamed faction stops on found:false instead of gating the wrong grind.
const RANKS: Array<[string, number]> = [
  ["SpellCrafting", 10],
  ["Chaos", 10],
  ["Embersea", 10],
  ["Etherstorm", 10],
  ["Loremaster", 10],
];

// Setup chain: 8909 tapping, 8910 ethers, 8911 loci, 8912 tomes.
const FEATHER_QUEST = 6286;
const FEATHER_FLAG = 43469;
const FEATHER = 56812;
const QUILLS = 15973;
const QUILLS_NEED = 49;
const SHARDS = 15975;
const SHARDS_NEED = 49;
const MYSTIC_INK = 73326;
const CORES_QUEST = 3050;
const CORES = [18906, 18907, 18908, 18909, 18910];
const CORE_MONSTERS = ["Water Elemental", "Fire Elemental", "Air Elemental", "Earth Elemental", "Mana Elemental"];
const HALL = "gilead";
const SPEAK_QUEST = 3052;
const SPEAK_REQS = [18873, 18874, 18875, 18876];
const SPEAK_ITEMS = [1921, 1922, 1923, 1924];
const DRAGONRUNE = "dragonrune";
const KATHOOL_MAP = "deepchaos";

const KIT = 8909;
const ETHER = 8910;
const ETHER_MAPS = [
  { item: 73328, monster: "Aranx", map: "celestialarenad" },
  { item: 73329, monster: "Eternal Drakath", map: "eternalchaos" },
  { item: 73330, monster: "Death", map: "shadowattack", cell: "Boss", pad: "Left" },
  { item: 73331, monster: "Gaiazor", map: "gaiazor" },
  { item: 73332, monster: "*", map: "fiendshard", cell: "r9", pad: "Left" },
];
const LOCUS = 8911;
const LOCUS_MAPS = [
  { item: 73335, monster: "Anglerfish", map: "natatorium" },
  { item: 73334, monster: "*", map: "skytower", cell: "r13", pad: "Bottom" },
  { item: 73338, monster: "Mana Golem", map: "elemental" },
  { item: 73336, monster: "Ektorax", map: "ectocave" },
  { item: 73337, monster: "Drakonnan", map: "drakonnan" },
];

const TOME = 8912;
const TOMES_WANT = 5;
const RUNE_NEED = 30;
const RUNE_GOLD_EACH = 100000;
const ALCHEMY = "alchemyacademy";
const ALCHEMY_VOUCHER_SHOP = 2036;
const VOUCHER_100K = 62749;
const RUNE_SHOP = 395;
const SEAL_SHOP = 1308;
const SEAL_MAP = "darkthronehub";
const SEAL = 37037;
const DOOM_SEAL = 73340;
const DOOM_SHOP = 89;
const DOOM_MAP = "shadowfall";

// Ink economy (`Farm/BuyScrolls.cs`): the quill unlocks the 622 rows, one
// voucher per quill, five inks a buy. The shard merge at 549 is ArchMage-ink
// only, so every ink goes through this one path.
const SPELLCRAFT = "spellcraft";
const QUILL_SHOP = 693;
const QUILL = 17391;
const INK_SHOP = 622;
const INK_BATCH = 5;

const SCROLLS: Array<{ quest: number; ink: number; scroll: number; name: string }> = [
  { quest: 2344, ink: 13289, scroll: 12931, name: "Scroll of Mystify" },
  { quest: 2343, ink: 13289, scroll: 12930, name: "Scroll of Fire Storm" },
  { quest: 2318, ink: 13284, scroll: 12905, name: "Scroll of Frostbite" },
  { quest: 2312, ink: 13283, scroll: 12899, name: "Scroll of Eclipse" },
  { quest: 2348, ink: 13289, scroll: 12935, name: "Scroll of Ethereal Curse" },
];
const SCROLL_WANT = 50;

const SEAMS = 71952;
const SEAMS_NEED = 250;
const SEAM_QUESTS = [8814, 8815];
const STREAMWAR = "streamwar";
const STREAM_CELL = "r3a";

// Magus legs.
const AURA_QUEST = 2176;
const AURA_FRAG = 12704;
const AURA = 6537;
const AURA_NEED = 200;
const AURA_CHOICE = 0;
const AURA_MAP = "battleunderb";
const MACE = 14470;
const ESSENCE = 73343;
const ORTHOGONAL = 73344;
const MAGIA = 73342;
const MAGUS = 8913;

// Fire legs.
const FIRE = 8914;
const WISPS = 73346;
const SPARK = 73347;
const BASALT = 73348;
const CRYSTAL = 73349;

// Ice legs.
const ICE = 8915;
const FROSTBITE = 12905;
const DIAMOND_QUEST = 7279;
const DIAMOND = 52568;
const DIAMOND_NEED = 100;
const COAL = 52570;
const COAL_NEED = 10;
const KINGCOAL = "kingcoal";
const FLOE = 73352;
const FROST = 73353;
const RIME = 73351;

// Aether singletons: every one is a boss-rate drop, so a dry streak never
// ends the run and each fight gets a raid ceiling.
const AETHER = 8916;
const EXANIMA = 73357;
const ESSENTIA = 73355;
const BEGINNING = 73356;
const EVERLIGHT = 73358;

// Arcana singletons.
const ARCANA = 8917;
const RUIN = 73360;
const HUNGER = 73361;
const RESOLVE = 73362;
const COIL = 72101;
const WILL = 72102;
const RESOLVE_QUEST = 8732;
const ASCEND = 8918;
const BINDING = 73364;
const BINDING_NEED = 250;
const BINDING_MAP = "archmage";
const BINDING_CELL = "r2";
const BINDING_PAD = "Left";
const ASCEND_CHOICE = 0;

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function ownedClass(): boolean {
  if ((bot.me() as { class: string }).class === CLASS_NAME) return true;
  return (bot.itemState(CLASS_NAME) as { presence: string }).presence === "present";
}

/// One shop row bought up to a floor. A refusal names the shop, the map and
/// the gate instead of stalling the run.
function stock(shop: number, map: string, item: number | string, name: string, qty: number): void {
  const short = qty - heldOf(item);
  if (short <= 0) return;
  bot.travel(map);
  const bought = bot.buyItemState(shop, item, short) as {
    ok: boolean;
    status: string;
    limit: number | null;
  };
  if (!bought.ok) {
    throw new Error("buy " + name + " at shop " + shop + " in " + map + ": " + bought.status);
  }
}

/// 6286: accept the hunt, kill Terrane for the flag, hand in. The flag is a
/// quest-kill counter, so it is farmed from temp like the Slain in roents.
function feather(): void {
  if (heldOf(FEATHER) > 0) return;
  bot.questPlan(FEATHER_QUEST, {
    [String(FEATHER_FLAG)]: [
      {
        farm: {
          item: FEATHER_FLAG,
          monster: "Terrane",
          map: "guardiantree",
          cell: "r12",
          pad: "Left",
          source: "temp",
        },
      },
    ],
  });
  bot.pickupNow(FEATHER);
  if (heldOf(FEATHER) < 1) {
    stopRun("archmage: quest " + FEATHER_QUEST + " turned in without a Semiramis Feather");
  }
}

/// 3050 pays quills and shards from the same five cores, so it runs twice:
/// once choosing quills, once choosing shards.
function cores(): void {
  if (heldOf(QUILLS) >= QUILLS_NEED && heldOf(SHARDS) >= SHARDS_NEED) return;
  if (!bot.quest(SPEAK_QUEST).done()) {
    const speak: Record<string, Array<{ gather: Record<string, unknown> }>> = {};
    for (let i = 0; i < SPEAK_REQS.length; i++) {
      speak[String(SPEAK_REQS[i])] = [{ gather: { id: SPEAK_ITEMS[i], map: DRAGONRUNE } }];
    }
    bot.questPlan(SPEAK_QUEST, speak);
  }
  const hands: Record<string, Array<{ farm: Record<string, unknown> }>> = {};
  for (let i = 0; i < CORES.length; i++) {
    hands[String(CORES[i])] = [
      { farm: { item: CORES[i], monster: CORE_MONSTERS[i], map: HALL, source: "temp" } },
    ];
  }
  while (!bot.ShouldExit && heldOf(QUILLS) < QUILLS_NEED) {
    const before = heldOf(QUILLS);
    bot.questPlan(CORES_QUEST, hands, { choice: QUILLS });
    if (heldOf(QUILLS) <= before) {
      stopRun("archmage: quest " + CORES_QUEST + " turned in at " + heldOf(QUILLS) + "/" + QUILLS_NEED + " Mystic Quills");
    }
  }
  while (!bot.ShouldExit && heldOf(SHARDS) < SHARDS_NEED) {
    const before = heldOf(SHARDS);
    bot.questPlan(CORES_QUEST, hands, { choice: SHARDS });
    if (heldOf(SHARDS) <= before) {
      stopRun("archmage: quest " + CORES_QUEST + " turned in at " + heldOf(SHARDS) + "/" + SHARDS_NEED + " Mystic Shards");
    }
  }
}

function scribingKit(): void {
  if (heldOf("Mystic Scribing Kit") > 0) return;
  feather();
  cores();
  if (heldOf(MYSTIC_INK) < 1) {
    bot.farm({ item: MYSTIC_INK, monster: "Kathool", map: KATHOOL_MAP, pickup: [MYSTIC_INK] });
  }
  bot.questPlan(KIT, {});
  if (heldOf("Mystic Scribing Kit") < 1) {
    stopRun("archmage: quest " + KIT + " turned in without a Mystic Scribing Kit");
  }
}

function ether(): void {
  if (heldOf("Prismatic Ether") > 0) return;
  const hands: Record<string, Array<{ farm: Record<string, unknown> }>> = {};
  for (const leg of ETHER_MAPS) {
    const spec: Record<string, unknown> = { item: leg.item, monster: leg.monster, map: leg.map };
    if (leg.cell) spec.cell = leg.cell;
    if (leg.pad) spec.pad = leg.pad;
    hands[String(leg.item)] = [{ farm: spec }];
  }
  bot.questPlan(ETHER, hands);
  if (heldOf("Prismatic Ether") < 1) {
    stopRun("archmage: quest " + ETHER + " turned in without Prismatic Ether");
  }
}

function locus(): void {
  if (heldOf("Arcane Locus") > 0) return;
  const hands: Record<string, Array<{ farm: Record<string, unknown> }>> = {};
  for (const leg of LOCUS_MAPS) {
    const spec: Record<string, unknown> = { item: leg.item, monster: leg.monster, map: leg.map };
    if (leg.cell) spec.cell = leg.cell;
    if (leg.pad) spec.pad = leg.pad;
    hands[String(leg.item)] = [{ farm: spec }];
  }
  bot.questPlan(LOCUS, hands);
  if (heldOf("Arcane Locus") < 1) {
    stopRun("archmage: quest " + LOCUS + " turned in without an Arcane Locus");
  }
}

function runestones(): void {
  if (heldOf("Dragon Runestone") >= RUNE_NEED) return;
  // One voucher per rune, bought where card-16 buys them; the rune row itself
  // eats the voucher, so a short voucher count is a gold count.
  const runes = RUNE_NEED - heldOf("Dragon Runestone");
  needGold("archmage", runes * RUNE_GOLD_EACH);
  stock(ALCHEMY_VOUCHER_SHOP, ALCHEMY, VOUCHER_100K, "Gold Voucher 100k", runes);
  stock(RUNE_SHOP, ALCHEMY, "Dragon Runestone", "Dragon Runestone", RUNE_NEED);
}

function tomes(): void {
  while (!bot.ShouldExit && heldOf("Unbound Tome") < TOMES_WANT) {
    const before = heldOf("Unbound Tome");
    scribingKit();
    ether();
    locus();
    runestones();
    stock(SEAL_SHOP, SEAL_MAP, SEAL, "Exalted Paladin Seal", 1);
    stock(DOOM_SHOP, DOOM_MAP, DOOM_SEAL, "Forsaken Doom Seal", 1);
    bot.questPlan(TOME, {});
    if (heldOf("Unbound Tome") <= before) {
      stopRun("archmage: quest " + TOME + " turned in at " + heldOf("Unbound Tome") + "/" + TOMES_WANT + " Unbound Tomes");
    }
  }
}

/// One scroll kind to 50. Inks come five a buy at the 622 rows; the quill
/// unlocks those rows, one voucher per quill, so the loop re-arms gold,
/// quill and ink in that order and never buys what it already holds.
function scrollQuest(entry: { quest: number; ink: number; scroll: number; name: string }): void {
  while (!bot.ShouldExit && heldOf(entry.scroll) < SCROLL_WANT) {
    if (heldOf(entry.ink) < 1) {
      if (heldOf(QUILL) < 1) {
        needGold("archmage", 100000);
        stock(ALCHEMY_VOUCHER_SHOP, ALCHEMY, VOUCHER_100K, "Gold Voucher 100k", 1);
        stock(QUILL_SHOP, SPELLCRAFT, QUILL, "Arcane Quill", 1);
      }
      const batch = Math.min(INK_BATCH, SCROLL_WANT - heldOf(entry.scroll));
      bot.travel(SPELLCRAFT);
      const bought = bot.buyItemState(INK_SHOP, entry.ink, batch) as {
        ok: boolean;
        status: string;
        limit: number | null;
      };
      if (!bought.ok) {
        throw new Error(
          "buy ink " + entry.ink + " at shop " + INK_SHOP + " in " + SPELLCRAFT + ": " + bought.status
        );
      }
    }
    const before = heldOf(entry.scroll);
    bot.questPlan(entry.quest, {});
    if (heldOf(entry.scroll) <= before) {
      stopRun(
        "archmage: quest " + entry.quest + " turned in at " + heldOf(entry.scroll) + "/" + SCROLL_WANT + " " + entry.name
      );
    }
  }
}

function seams(): void {
  if (heldOf(SEAMS) >= SEAMS_NEED) return;
  // The medals turn in under the farm: the sweep pays the seams while the
  // kills refill the medals, so the floor the farm counts is the seams.
  bot.quest.register(SEAM_QUESTS, { choice: 0 });
  bot.farm({ item: SEAMS, qty: SEAMS_NEED, monster: "*", map: STREAMWAR, cell: STREAM_CELL, pickup: [SEAMS] });
  bot.quest.unregister(SEAM_QUESTS);
  if (heldOf(SEAMS) < SEAMS_NEED) {
    stopRun("archmage: streamwar paid " + heldOf(SEAMS) + "/" + SEAMS_NEED + " Prismatic Seams");
  }
}

/// 2176: the mace opens the quest, ten fragments a turn-in, first row is the
/// Brilliant Aura. Two hundred turn-ins, each checked.
function auras(): void {
  if (heldOf(AURA) >= AURA_NEED) return;
  const ready = bot.ensureItemState(MACE, 1) as { ok: boolean };
  if (!ready.ok) {
    stopRun("archmage: Blinding Mace of Destiny is not in the bag — run bots/items/blinding-light-of-destiny.ts");
  }
  while (!bot.ShouldExit && heldOf(AURA) < AURA_NEED) {
    const before = heldOf(AURA);
    bot.questPlan(AURA_QUEST, {
      [String(AURA_FRAG)]: [
        { farm: { item: AURA_FRAG, monster: "*", map: AURA_MAP, pickup: [AURA_FRAG] } },
      ],
    }, { choice: AURA_CHOICE });
    if (heldOf(AURA) <= before) {
      stopRun(
        "archmage: quest " + AURA_QUEST + " turned in at " + heldOf(AURA) + "/" + AURA_NEED + " Brilliant Aura, so reward row " + AURA_CHOICE + " does not name it"
      );
    }
  }
}

function magus(): void {
  if (heldOf("Book of Magus") > 0) return;
  seams();
  scrollQuest(SCROLLS[0]);
  auras();
  bot.farm({ item: ESSENCE, qty: 100, monster: "Lightguard Caster", map: "noxustower", pickup: [ESSENCE] });
  bot.farm({ item: ORTHOGONAL, qty: 150, monster: "Pactagonal Knight", map: "portalmazec", pickup: [ORTHOGONAL] });
  bot.farm({ item: MAGIA, qty: 50, monster: "Ezrajal", map: "timeinn", timeout: 1200, pickup: [MAGIA] });
  bot.questPlan(MAGUS, {});
  bot.pickupNow("Book of Magus");
  if (heldOf("Book of Magus") < 1) {
    stopRun("archmage: quest " + MAGUS + " turned in without a Book of Magus");
  }
}

function fire(): void {
  if (heldOf("Book of Fire") > 0) return;
  scrollQuest(SCROLLS[1]);
  bot.farm({ item: WISPS, qty: 200, monster: "Shadefire Cavalry", map: "fireavatar", pickup: [WISPS] });
  bot.farm({ item: SPARK, qty: 200, monster: "Femme Cult Worshiper", map: "fotia", pickup: [SPARK] });
  bot.farm({ item: BASALT, qty: 200, monster: "Living Fire", map: "mafic", pickup: [BASALT] });
  bot.farm({
    item: CRYSTAL,
    qty: 200,
    monster: "Void Draconian",
    map: "underlair",
    cell: "r6",
    pad: "Left",
    pickup: [CRYSTAL],
  });
  bot.questPlan(FIRE, {});
  bot.pickupNow("Book of Fire");
  if (heldOf("Book of Fire") < 1) {
    stopRun("archmage: quest " + FIRE + " turned in without a Book of Fire");
  }
}

function diamonds(): void {
  while (!bot.ShouldExit && heldOf(DIAMOND) < DIAMOND_NEED) {
    const before = heldOf(DIAMOND);
    bot.questPlan(DIAMOND_QUEST, {
      [String(COAL)]: [
        { farm: { item: COAL, monster: "*", map: KINGCOAL, cell: "r1", pad: "Left", pickup: [COAL] } },
      ],
    });
    if (heldOf(DIAMOND) <= before) {
      stopRun("archmage: quest " + DIAMOND_QUEST + " turned in at " + heldOf(DIAMOND) + "/" + DIAMOND_NEED + " Ice Diamonds");
    }
  }
}

function ice(): void {
  if (heldOf("Book of Ice") > 0) return;
  scrollQuest(SCROLLS[2]);
  diamonds();
  bot.farm({ item: RIME, qty: 100, monster: "Chained Kezeroth", map: "icepike", timeout: 1200, pickup: [RIME] });
  bot.farm({ item: FROST, qty: 100, monster: "Karok The Fallen", map: "icepike", timeout: 1200, pickup: [FROST] });
  bot.farm({ item: FLOE, qty: 100, monster: "Shade of Kyanos", map: "icedungeon", timeout: 1200, pickup: [FLOE] });
  bot.questPlan(ICE, {});
  bot.pickupNow("Book of Ice");
  if (heldOf("Book of Ice") < 1) {
    stopRun("archmage: quest " + ICE + " turned in without a Book of Ice");
  }
}

/// One boss-rate singleton: a dry streak is normal, so it never ends the run,
/// and a raid fight gets a raid ceiling.
function singleton(item: number, name: string, monster: string, map: string, cell?: string, pad?: string): void {
  if (heldOf(item) > 0) return;
  const spec: {
    item: number;
    monster: string;
    map: string;
    qty: number;
    timeout: number;
    noProgressTimeout: number;
    pickup: number[];
    notify: string;
    cell?: string;
    pad?: string;
  } = {
    item,
    monster,
    map,
    qty: 1,
    timeout: 1800,
    noProgressTimeout: 0,
    pickup: [item],
    notify: "ArchMage: " + name + " {held}/{qty}",
  };
  if (cell) spec.cell = cell;
  if (pad) spec.pad = pad;
  bot.farm(spec);
  if (heldOf(item) < 1) {
    stopRun("archmage: " + monster + " in " + map + " did not give " + name);
  }
}

function aether(): void {
  if (heldOf("Book of Aether") > 0) return;
  singleton(EXANIMA, "Vital Exanima", "Dage the Evil", "dage", "Boss", "Right");
  singleton(ESSENTIA, "Void Essentia", "Flibbitiestgibbet", "voidflibbi");
  singleton(BEGINNING, "A Fragment of the Beginning", "Second Speaker", "streamwar");
  singleton(EVERLIGHT, "Everlight Flame", "Avatar Tyndarius", "fireavatar", "r9", "Left");
  scrollQuest(SCROLLS[3]);
  bot.questPlan(AETHER, {});
  bot.pickupNow("Book of Aether");
  if (heldOf("Book of Aether") < 1) {
    stopRun("archmage: quest " + AETHER + " turned in without a Book of Aether");
  }
}

function arcana(): void {
  if (heldOf("Book of Arcana") > 0) return;
  singleton(RUIN, "Calamitous Ruin", "Nightmare Carnax", "darkcarnax", "Boss", "Right");
  singleton(HUNGER, "Insatiable Hunger", "Nightbane", "voidnightbane");
  bot.quest(RESOLVE_QUEST).accept();
  singleton(RESOLVE, "Undying Resolve", "Encore Darkon", "theworld");
  singleton(COIL, "The Mortal Coil", "Nulgath", "tercessuinotlim", "Boss2", "Right");
  singleton(WILL, "The Divine Will", "Azalith", "celestialpast");
  scrollQuest(SCROLLS[4]);
  bot.questPlan(ARCANA, {});
  bot.pickupNow("Book of Arcana");
  if (heldOf("Book of Arcana") < 1) {
    stopRun("archmage: quest " + ARCANA + " turned in without a Book of Arcana");
  }
}

if (ownedClass()) {
  bot.notify("ArchMage already owned");
} else {
  requireLevel("archmage", LEVEL);

  if (!bot.quest(MANUAL_STORY).done()) {
    stopRun("archmage: quest 9126 is not finished — quests 9123-9126 need a dodge class and are done by hand first");
  }
  for (const rank of RANKS) {
    requireRank("archmage", rank[0], rank[1]);
  }

  tomes();
  bot.notify("ArchMage: " + heldOf("Unbound Tome") + "/" + TOMES_WANT + " Unbound Tomes");
  magus();
  fire();
  ice();
  aether();
  arcana();

  if (heldOf(BINDING) < BINDING_NEED) {
    bot.farm({
      item: BINDING,
      qty: BINDING_NEED,
      monster: "Prismata",
      map: BINDING_MAP,
      cell: BINDING_CELL,
      pad: BINDING_PAD,
      noProgressTimeout: 0,
      notify: "ArchMage: Elemental Binding {held}/{qty}",
    });
  }

  bot.questPlan(ASCEND, {}, { choice: ASCEND_CHOICE });
  bot.pickupNow(CLASS_NAME);
  if (!ownedClass()) {
    stopRun("archmage: quest " + ASCEND + " turned in without the ArchMage class");
  }
  bot.notify("ArchMage unlocked");
}
