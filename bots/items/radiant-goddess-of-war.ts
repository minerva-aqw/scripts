/// name: Radiant Goddess of War
/// desc: Quest 9184 at the Ultra Speaker: five war blades and a cloak into the Goddess Of War merge, fifty Malgor Insignia, and the six armors the quest accepts, for the Radiant Goddess of War armor.

const QUEST = 9184;
const RGOW = 73883;

// The Ultra Speaker merge: the blades and the cloak make the prestige cloak, and
// the prestige cloak is one of the Goddess Of War's five rows.
const SHOP = 2248;
const ULTRA = "ultraspeaker";
const GOW = 72917;
const PRESTIGE_NAME = "Goddess Of War Prestige Cloak";

// Fifty: thirty-five across five blades at seven each, ten for the cloak, and
// the five the quest itself spends. All of it off the ultra boss, so it is read
// first.
const MALGOR = 77089;
const MALGOR_NEED = 50;

// Accepted only when owned, none of them spent.
const ACCEPTS = [
  { item: 75658, name: "Void Beetle Warlord", route: "the Beetle quests in the Nulgath birthday map" },
  { item: 64151, name: "Empowered Drakath Armor", route: "five Champion Drakath Insignia at shop 2055 in championdrakath" },
  { item: 55161, name: "Classic Hollowborn Paladin Armor", route: "the Hollowborn Paladin chain in hollowdeep" },
  { item: 62570, name: "Fire Champion's Armor", route: "the Fire Champion chain into the war training merge" },
  { item: 58189, name: "Awescended", route: "the Ascended gear merge" },
  { item: 76559, name: "Malgor the ShadowLord", route: "bots/items/malgors-armor-set.ts builds it with the helm" },
];

// Goddess Of War's own rows.
const ESSENCE = "Purified Undead Dragon Essence";
const ESSENCE_NEED = 3;
const DOOMBLADE = "Hollowborn DoomBlade (Sword)";
const TEAR = 76482;
const ICE_SHARD = 43712;
const ICE_NEED = 50;
const ICE_QUEST = 6311;
const NORTH = "northmountain";

// Blade rows.
const BLADES = [
  "War Blade of Courage",
  "War Blade of Power",
  "War Blade of Speed",
  "War Blade of Strength",
  "War Blade of Wisdom",
];
const CLOAK = "Goddess of War Cloak";

const AURA_BRILLIANT = "Brilliant Aura";
const AURA_BRILLIANT_NEED = 50;
const AURA_BLINDING = "Blinding Aura";
const DRAGON_SCALE = 11475;
const SCALE_NEED = 30;
const LAIR = "lair";
const ENCHANTED = "Enchanted Scale and Claw";
const ENCHANTED_NEED = 250;
const GEM = "Ultimate Darkness Gem";
const GEM_NEED = 75;
const GEM_MAP = "shadowfallwar";
const OVERSIGHT = "Death's Oversight";
const OVERSIGHT_NEED = 5;
const ATTACK = "shadowattack";
const FAVOR = 62876;
const FAVOR_NEED = 25;
const FAVOR_QUEST = 8244;
const AVATAR = "fireavatar";
const FRAGMENT = "Fragment of the Queen";
const FRAGMENT_NEED = 13;
const TRANSFORM = "transformation";
const MOTE = "ShadowChaos Mote";
const MOTE_NEED = 250;
const MOTE_QUEST = 7700;
const BEACH = "lagunabeach";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

/// `have(name, need, route)`: read one non-quest item and end the run naming it.
/// These are the rows whose source is a saga, not a farm this bot walks.
function have(name: string, need: number, route: string): void {
  const ready = bot.ensureItemState(name, need) as { ok: boolean; item?: { qty: number } };
  if (ready.ok) return;
  stopRun(
    "radiant goddess of war: need " +
      name +
      " x" +
      need +
      ", held " +
      (ready.item?.qty ?? 0) +
      " — " +
      route
  );
}

/// `mergeNamed(name)`: one merge row by name. The map is joined first, and the
/// row is read back, because a merge spends its materials whether it pays or not.
function mergeNamed(name: string): void {
  if (heldOf(name) > 0) return;
  bot.travel(ULTRA);
  const bought = bot.buyItemState(SHOP, name, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    stopRun("radiant goddess of war: merge " + name + " at shop " + SHOP + " in " + ULTRA + ": " + bought.status);
  }
  if (heldOf(name) < 1) {
    stopRun(
      "radiant goddess of war: shop " +
        SHOP +
        " did not hand over " +
        name +
        " — its materials were spent either way"
    );
  }
}

// Ice Shards: quest 6311 is registered and Izotz in r7 pays the row.
function iceShards(): void {
  if (heldOf(ICE_SHARD) >= ICE_NEED) return;
  farmQuestMaterial(ICE_QUEST, ICE_SHARD, ICE_NEED, 0, [
    { monster: "Izotz", map: NORTH, cell: "r7", count: 1, timeout: 900, source: "temp" },
  ]);
}

// The strength blade's favour, off the same two fire avatar rooms the forge bots
// use.
function favors(): void {
  if (heldOf(FAVOR) >= FAVOR_NEED) return;
  farmQuestMaterial(FAVOR_QUEST, FAVOR, FAVOR_NEED, 0, [
    { monster: "*", map: AVATAR, cell: "r4", count: 6, item: 62877, source: "temp" },
    { monster: "*", map: AVATAR, cell: "r6", count: 6, item: 62878, source: "temp" },
  ]);
}

if (heldOf(RGOW) > 0) {
  bot.notify("Radiant Goddess of War already held");
} else {
  // The armor is the last row of the saga, so the six it accepts are read first:
  // fifty ultra kills into a merge that cannot take the quest is the expensive
  // way to find out a saga piece is missing.
  for (const piece of ACCEPTS) have(piece.name, 1, piece.route);
  have(MALGOR, MALGOR_NEED, "the ultra boss drops it, and no bot here kills that boss yet");

  have(TEAR, 1, "bots/items/malgors-armor-set.ts farms the same five materials for it");
  have(ESSENCE, ESSENCE_NEED, "the Purified Undead Dragon Essence chain in doomwood");
  have(DOOMBLADE, 1, "A Dark Knight Falls in hollowdeep");

  iceShards();
  favors();

  if (heldOf(DRAGON_SCALE) < SCALE_NEED) {
    bot.farm({
      item: DRAGON_SCALE,
      qty: SCALE_NEED,
      monster: "*",
      map: LAIR,
      cell: "Hole",
      source: "inventory",
      timeout: 900,
    });
  }
  have(ENCHANTED, ENCHANTED_NEED, "the Dragon Scale and Claw quest in dragontown");

  if (heldOf(GEM) < GEM_NEED) {
    bot.farm({ itemName: GEM, qty: GEM_NEED, monster: "Skeletal Fire Mage", map: GEM_MAP, timeout: 900 });
  }
  if (heldOf(OVERSIGHT) < OVERSIGHT_NEED) {
    bot.farm({
      itemName: OVERSIGHT,
      qty: OVERSIGHT_NEED,
      monster: "Death",
      map: ATTACK,
      cell: "Boss",
      timeout: 1800,
    });
  }

  have(AURA_BRILLIANT, AURA_BRILLIANT_NEED, "Artix's quest in necropolis");
  have(AURA_BLINDING, 1, "Artix's quest in necropolis");

  if (heldOf(FRAGMENT) < FRAGMENT_NEED) {
    bot.farm({ itemName: FRAGMENT, qty: FRAGMENT_NEED, monster: "Queen of Monsters", map: TRANSFORM, timeout: 1800 });
  }
  if (heldOf(MOTE) < MOTE_NEED) {
    bot.quest.register(MOTE_QUEST, { choice: 0 });
    try {
      bot.farm({
        itemName: MOTE,
        qty: MOTE_NEED,
        monster: "Flying Fisheye",
        map: BEACH,
        noProgressTimeout: 0,
        notify: "shadowchaos mote {held}/{qty}",
      });
    } finally {
      bot.quest.unregister(MOTE_QUEST);
    }
  }

  // Five blades, then the cloak they and the prestige row need.
  for (const blade of BLADES) mergeNamed(blade);
  mergeNamed(CLOAK);
  mergeNamed(PRESTIGE_NAME);
  mergeNamed("Goddess Of War");

  bot.questPlan(QUEST, {}, { choice: 0 });
  if (heldOf(RGOW) < 1) {
    stopRun(
      "radiant goddess of war: quest " +
        QUEST +
        " turned in without the armor — Goddess Of War held " +
        heldOf(GOW) +
        "/1, Malgor Insignia " +
        heldOf(MALGOR) +
        "/5"
    );
  }
  bot.notify("Radiant Goddess of War: armor held");
}
