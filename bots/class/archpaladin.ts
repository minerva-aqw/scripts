/// name: ArchPaladin
/// desc: Unlock the ArchPaladin class: the eight class quests with the two unlocks they hide, and the class itself.

// Skua's chain (`Good/ArchPaladin.cs`): level-free, but the class shop sits on
// Good rank 10, quest 5464 wants 1000 Undead Energy and quest 5469 wants a
// crafted scroll. The five quests that gate the drop and the craft are in here
// rather than in a prerequisite bot, so one entry gets the class.

const CLASS = "ArchPaladin";
const CLASS_ITEM = 36920;
const CLASS_SHOP = 1303;
const HUB = "darkthronehub";

const SEAL = 37037;
const SEAL_SHOP = 1308;
const SEAL_COST = 500000;

const SLOT_LAST = 5470;

/// `held(id)`: the item is in the backpack (or bank) right now.
function held(id: number): boolean {
  return (bot.itemState(id) as { presence: string }).presence === "present";
}

/// `count(id)`: the backpack stack, for floors that need a number.
function count(id: number): number {
  return (bot.itemState(id) as { qty: number }).qty;
}

/// `ownedClass(name)`: the class is equipped or in the bag.
function ownedClass(name: string): boolean {
  if ((bot.me() as { class: string }).class === name) return true;
  return (bot.itemState(name) as { presence: string }).presence === "present";
}

/// `buyItem(shop, map, item, name, qty)`: a shop answers only in its own map.
/// A held item is not bought again, and a refusal names the buy limit and the
/// gold, the two reads that tell a full stack from an empty purse.
function buyItem(shop: number, map: string, item: number, name: string, qty: number): void {
  if (held(item)) return;
  bot.travel(map);
  const bought = bot.buyItemState(shop, item, qty) as { ok: boolean; status: string; limit: number | null };
  if (!bought.ok) {
    const gold = (bot.me() as { gold: number }).gold;
    throw new Error(
      "buy " + name + " at shop " + shop + " in " + map + ": " + bought.status +
        " (limit " + bought.limit + ", gold " + gold + ")"
    );
  }
}

/// `ensureSeal()`: the Exalted Paladin Seal is a 500k gold shop item, and
/// the quests that want it consume it, so it is bought per quest instead of
/// ahead of the run.
function ensureSeal(): void {
  if (held(SEAL)) return;
  const gold = (bot.me() as { gold: number }).gold;
  if (gold < SEAL_COST) {
    stopRun("archpaladin: the Exalted Paladin Seal costs " + SEAL_COST + " gold, this character has " + gold);
  }
  buyItem(SEAL_SHOP, HUB, SEAL, "Exalted Paladin Seal", 1);
}

const SPIRIT = 12184;
const ESSENCE = 6697;
const BONE_DUST = 598;
const ORBS = 100;

/// Undead Energy only drops once the Blinding Light of Destiny chain has opened
/// it (quest 2084). 2066 and 2067 are shop hand-ins; 2082/2083 are repeatable
/// and share slot 78 with the rest of that chain, so their own `done()` reads
/// the chain instead of the quest and only the sweep can run them. Spirit Orbs
/// are their turn-in reward, not a drop: the farm fills Undead Essence (Bone
/// Dust rides along in the pickup scope) and the sweep pays the orbs.
function unlockUndeadEnergy(): void {
  if (!bot.quest(2066).done()) {
    buyItem(276, "doomwood", 8687, "Blinding Light of Destiny Handle", 1);
    bot.questPlan(2066, {});
  }
  if (!bot.quest(2067).done()) {
    buyItem(276, "doomwood", 7691, "Bonegrinder Medal", 1);
    bot.questPlan(2067, {});
  }
  if (bot.quest(2084).done()) return;

  bot.quest.register([2082, 2083], { choice: 0, interval: 0 });
  let rounds = 0;
  while (count(SPIRIT) < ORBS) {
    if (rounds >= ORBS) {
      stopRun("archpaladin: Spirit Orbs stalled at " + count(SPIRIT) + "/" + ORBS);
    }
    bot.farm({
      item: ESSENCE,
      qty: 25,
      monster: "*",
      cell: "Enter",
      map: "battleunderb",
      pickup: [BONE_DUST],
    });
    rounds += 1;
  }
  bot.quest.unregister([2082, 2083]);

  bot.questPlan(2084, {
    "18350": [{ farm: { item: 18350, monster: "Ephemerite", map: "timevoid", source: "temp" } }],
  });
}

const INK = 13289;
const INK_SHOP = 549;
const INK_MAP = "spellcraft";
const SHARDS = 15975;

/// `trade` is the `buyItemState` answer, cut to the fields a refusal reports.
type Trade = {
  ok: boolean;
  status: string;
  limit: number | null;
  before: number;
  after: number;
};

/// `shardsHeld()`: Mystic Shards in the bag — the merge pays from there, and a
/// banked stack does not count.
function shardsHeld(): number {
  const stack = bot.itemState(SHARDS) as { qty?: number };
  return stack.qty || 0;
}

/// `buyInk()`: one merge row. The ink is not sold singly — shop 549 merges two
/// Mystic Shards into a bundle of five, and the row's own `qty` is that bundle,
/// which is also what the client's gate counts up to. Asking for a single ink
/// leaves the server with nothing to merge, so the ask is the row's count. A
/// refusal names the gate, the movement seen and the shards on hand, because a
/// silent no-grant is otherwise indistinguishable from a slow one.
function buyInk(): void {
  bot.travel(INK_MAP);
  const shop = bot.shopState(INK_SHOP, INK) as {
    stock: string;
    item: { qty?: number } | null;
  };
  if (shop.stock !== "present" || shop.item === null) {
    throw new Error(
      "archpaladin: ArchMage Ink at shop " + INK_SHOP + " in " + INK_MAP +
        " reads stock " + shop.stock + ", Mystic Shards " + shardsHeld() + " in the bag"
    );
  }
  const bundle = shop.item.qty || 1;
  let trade = bot.buyItemState(INK_SHOP, INK, bundle) as Trade;
  if (!trade.ok && typeof trade.limit === "number" && trade.limit > bundle) {
    trade = bot.buyItemState(INK_SHOP, INK, trade.limit) as Trade;
  }
  if (!trade.ok) {
    throw new Error(
      "archpaladin: ArchMage Ink at shop " + INK_SHOP + " in " + INK_MAP + ": " + trade.status +
        " (asked " + bundle + ", limit " + trade.limit + ", bag " + trade.before + "->" + trade.after +
        ", Mystic Shards " + shardsHeld() + "/2)"
    );
  }
}

/// The Scroll of Ethereal Slumber is the reward of repeatable craft quest 2347,
/// which eats an ArchMage Ink: a SpellCrafting rank 8 merge paid with two Mystic
/// Shards.
function craftScroll(): void {
  const SCROLL = 12934;
  if (held(SCROLL)) return;

  // Faction 23 is SpellCrafting, from quest 2347's own record.
  const rank = (bot.rep(23) as { rank: number }).rank;
  if (rank < 8) {
    stopRun("archpaladin: ArchMage Ink needs SpellCrafting rank 8, this character is rank " + rank);
  }
  if (!held(INK)) {
    if (shardsHeld() < 2) {
      bot.farm({ item: SHARDS, qty: 2, monster: "Skull Warrior", map: "underworld" });
    }
    buyInk();
  }
  bot.questPlan(2347, {}, { choice: 0 });

  // The turn-in answer can beat the reward into the bag, a full bag leaves it
  // on the drop floor, and the bank is a third place it can land. Settle the
  // floor first, then let ensureItemState settle the bank and the bag.
  const picked = bot.pickupNow(SCROLL) as { ok: boolean; reason: string };
  const scroll = bot.ensureItemState(SCROLL, 1) as {
    ok: boolean;
    item: { presence: string; qty: number; banked: string };
  };
  if (!scroll.ok) {
    throw new Error(
      "archpaladin: quest 2347 finished without a Scroll of Ethereal Slumber (" +
        scroll.item.presence + ", banked " + scroll.item.banked + ", qty " + scroll.item.qty +
        ", floor " + picked.reason + ")"
    );
  }
}

// A Strong Base..For Those Who Have Fallen share slot 219 values 1-4 with the
// Paladin class quests, so a character that owns the class runs the other set
// and both read the same chain. The client's own gate is the class.
const PALADIN = 319;
const SILVER_PALADIN = 8522;

function paladinPath(): number[] {
  if (ownedClass("Silver Paladin") || held(SILVER_PALADIN)) return [5475, 5476, 5477, 5478];
  if (ownedClass("Paladin") || held(PALADIN)) return [5471, 5472, 5473, 5474];
  return [];
}

function classicPath(): void {
  if (!bot.quest(5463).done()) {
    buyItem(288, "temple", 8491, "Stone Paladin Armor", 1);
    ensureSeal();
    bot.questPlan(5463, {});
  }

  bot.questPlan(5464, {
    "37121": [{ farm: { item: 37121, monster: "Vordred", map: "vordredboss" } }],
    // dreadfight has no numbered cells: the room is the map's own `Enter`
    // frame off the `Spawn` pad, so an auto cell never lands there.
    "37124": [
      { farm: { item: 37124, monster: "*", map: "dreadfight", cell: "Enter", pad: "Spawn", source: "temp" } },
    ],
    "22341": [{ farm: { item: 22341, monster: "Desterrat Moya", map: "banished", source: "temp" } }],
    "11285": [{ farm: { item: 11285, monster: "*", map: "battleunderb", noProgressTimeout: 0 } }],
    "25144": [
      { farm: { item: 25144, monster: "DoomKitten", map: "doomkitten", source: "temp", timeout: 900 } },
    ],
    // r5 holds Binky; the other rooms of doomvault are the walk in.
    "18093": [
      { farm: { item: 18093, monster: "Binky", map: "doomvault", cell: "r5", pad: "Left" } },
    ],
  });

  bot.questPlan(5465, {
    "23823": [{ farm: { item: 23823, monster: "Proto-Air Dracolich", map: "dragonheart" } }],
    "37045": [{ farm: { item: 37045, monster: "Lightning Ball", map: "thunderfang" } }],
    "37046": [
      { farm: { item: 37046, monster: "Crystal Mana Construct", map: "downward", cell: "r11", pad: "Right" } },
    ],
    "27719": [{ farm: { item: 27719, monster: "Karok The Fallen", map: "northstar" } }],
    "37047": [{ farm: { item: 37047, monster: "Treeant", map: "farm" } }],
    "32286": [{ farm: { item: 32286, monster: "Mana Phoenix", map: "thirdspell" } }],
    // xantown is aggro wall to wall, so the one room Xan stands in is pinned.
    "11343": [{ farm: { item: 11343, monster: "Xan", map: "xantown", cell: "r8", pad: "Left" } }],
  });

  if (!bot.quest(5466).done()) buyItem(88, "castle", 1843, "Holy Hand Grenade", 1);
  bot.questPlan(5466, {
    "37048": [{ farm: { item: 37048, monster: "Bird of Paradise", map: "manor" } }],
    // Any doomwood monster drops the shoelace; r6 is the room that has them.
    "37049": [
      { farm: { item: 37049, monster: "*", map: "doomwood", cell: "r6", pad: "Right" } },
    ],
    "37050": [{ farm: { item: 37050, monster: "Amia the Cult Leader", map: "fotia" } }],
  });
}

function classQuestPath(): void {
  const path = paladinPath();
  if (path.length === 0) {
    // Slot 219 above zero means the chain is already under way, and an opening
    // quest of a started chain reads unavailable.
    const started = (bot.questValue(219) as number) > 0;
    if (!started && !bot.quest(5463).available()) {
      stopRun("archpaladin: neither A Strong Base nor the Paladin class quests are open to this character");
    }
    classicPath();
    return;
  }

  bot.questPlan(path[0], {});
  bot.questPlan(path[1], {});
  bot.questPlan(path[2], {});
  if (!bot.quest(path[3]).done()) ensureSeal();
  bot.questPlan(path[3], {
    "30616": [{ farm: { item: 30616, monster: "Colossal Primarch", map: "bosschallenge", timeout: 900 } }],
    "37068": [{ farm: { item: 37068, monster: "Unending Avatar", map: "timevoid" } }],
  });
}

/// `openShurpu()`: Xan's Lair cave chapter (Skua's `Xan.DoAll`, 2151-2156) off
/// chain slot 53, which reaches 34 on 2156. The chain gates each quest on the
/// one before it (`QFrameMC.as:203`): 2151 opens at 28 and every next quest at
/// the previous one's value, so a quest the chain has not unlocked is never
/// taken. The guardian's own cell in xancave stays shut until Crossing Over
/// (2155) is done - the server refuses that move however often it is sent -
/// and 5469 wants its drop.
function openShurpu(): void {
  const slot = (): number => bot.questValue(53) as number;
  if (slot() >= 34) return;
  if (slot() < 28) {
    stopRun(
      "archpaladin: the Shurpu cave chapter opens after The Xan With The Plan (1740): chain 53 is at " + slot()
    );
  }
  if (slot() < 29) bot.questPlan(2151, { "12568": [{ gather: { id: 1220, map: "xancave" } }] });
  if (slot() < 30) bot.questPlan(2152, { "12569": [{ farm: { item: 12569, monster: "Lava Goblin", map: "xancave" } }] });
  if (slot() < 31) bot.questPlan(2153, { "12570": [{ gather: { id: 1221, map: "xancave" } }] });
  if (slot() < 32) bot.questPlan(2154, { "12571": [{ farm: { item: 12571, monster: "Lava Goblin", map: "xancave" } }] });
  if (slot() < 33) {
    bot.questPlan(2155, {
      "12572": [{ farm: { item: 12572, monster: "Lava Goblin", map: "xancave" } }],
      "12573": [{ farm: { item: 12573, monster: "Lava Goblin", map: "xancave" } }],
      "12574": [{ gather: { id: 1223, map: "xancave", qty: 8 } }],
    });
  }
  bot.questPlan(2156, { "12575": [{ farm: { item: 12575, monster: "Shurpu Ring Guardian", map: "xancave" } }] });
}

/// Commandment, Hymn of Light, Righteous Seal, Sacred Magic: Eden. The scroll
/// is already held by this point, so 5469 has no handler for it.
function lastQuests(): void {
  bot.questPlan(5467, {
    "37051": [{ farm: { item: 37051, monster: "Painadin Overlord", map: "brightfall" } }],
    "37052": [{ farm: { item: 37052, monster: "Grand Inquisitor", map: "citadel" } }],
    "37053": [{ farm: { item: 37053, monster: "Good Lieutenant", map: "alliance" } }],
  });

  bot.questPlan(5468, {
    "37056": [{ farm: { item: 37056, monster: "Alliance Healer", map: "newfinale" } }],
    "37057": [{ farm: { item: 37057, monster: "Dove", map: "skytower" } }],
    "11770": [{ farm: { item: 11770, monster: "Xavier Lionfang", map: "poisonforest" } }],
    // Ultra Chaos Alteon is a raid boss: a longer fight ceiling, and it wants a
    // room of its own rather than a solo attempt.
    "37055": [{ farm: { item: 37055, monster: "Ultra Chaos Alteon", map: "ultraalteon", timeout: 1800 } }],
  });

  if (!bot.quest(5469).done()) openShurpu();
  bot.questPlan(5469, {
    "12583": [{ farm: { item: 12583, monster: "Shurpu Ring Guardian", map: "xancave" } }],
    "37058": [{ farm: { item: 37058, monster: "Golden Caster", map: "onslaughttower" } }],
    "37059": [{ farm: { item: 37059, monster: "Pettivox", map: "palace" } }],
  });

  bot.questPlan(5470, {
    "37060": [{ farm: { item: 37060, monster: "Adventus", map: "seraph" } }],
    "37061": [{ farm: { item: 37061, monster: "Marsh Tree", map: "marsh" } }],
    "37062": [
      { farm: { item: 37062, monster: "Lotus Spider", map: "wanders", cell: "r5", pad: "Left" } },
    ],
    "37063": [{ farm: { item: 37063, monster: "Wisterrora", map: "gaiazor" } }],
    "37064": [{ farm: { item: 37064, monster: "Trollola Plant", map: "bloodtusk" } }],
    "37065": [{ farm: { item: 37065, monster: "Nevanna", map: "gaiazor" } }],
    "37066": [{ farm: { item: 37066, monster: "Malxas", map: "infernalspire" } }],
  });
}

if (held(CLASS_ITEM) || ownedClass(CLASS)) {
  bot.notify("ArchPaladin already owned");
} else {
  // The shop's own gate: everything below is an hour of work a rank it cannot
  // open would throw away. Read by name, the way the client resolves a faction
  // (`sName` exactly) and `bots/rep/good.ts` reads it too; a record this run
  // cannot read is no verdict at all, so the shop buy at the end stays the
  // authority.
  const good = bot.rep("Good") as { found: boolean; rank: number };
  if (good.found && good.rank < 10) {
    stopRun("archpaladin: the class shop needs Good rank 10, this character is rank " + good.rank);
  }
  if (!bot.quest(SLOT_LAST).done()) {
    if (!bot.quest(5464).done()) unlockUndeadEnergy();
    if (!bot.quest(5469).done()) craftScroll();

    classQuestPath();
    lastQuests();
    bot.notify("ArchPaladin: the eight class quests are done, the shop is open");
  }

  if (!bot.quest(SLOT_LAST).done()) {
    stopRun("archpaladin: Sacred Magic: Eden is not finished, the shop has nothing to sell");
  }

  bot.travel(HUB);
  const bought = bot.buyItemState(CLASS_SHOP, CLASS_ITEM, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    throw new Error("buy ArchPaladin at shop " + CLASS_SHOP + " in " + HUB + ": " + bought.status);
  }
  bot.notify("ArchPaladin unlocked");
}
