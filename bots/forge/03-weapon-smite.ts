/// name: Smite
/// desc: Unlock the Smite Forge weapon enhancement (quest 8740): Escherion's Chaotic Power, the Ultra Battle Gem's Gem Power, the Pure Shadowscythes' Empowered Essence, Death's Power and ten Power Tonics.

const QUEST = 8740;
const LEVEL = 60;
const REP_RANK = 6;
// The quest's own record gates on Evil rank 10 as well.
const FACTION_RANK = 10;
// Shadowfall's Rise opens the two shadow maps the quest fights in.
const STORY_LAST = 6592;

const CHAOTIC = 47832;
const CHAOTIC_NEED = 7;
const ESCHERION = "escherion";
const ESCHERION_CELL = "Boss";

const GEM_POWER = 55883;
const GEM_NEED = 25;
const LAB = "undergroundlabb";
const GEM_MONSTER = "Ultra Battle Gem";

const ESSENCE = 30668;
const ESSENCE_NEED = 50;
const SHADOW_PAST = "shadowrealmpast";
// The Enter monsters drop three a kill, so this floor moves in threes.
const SHADOW_CELL = "Enter";

const DEATH_POWER = 47830;
const DEATH_NEED = 3;
const SHADOW_ATTACK = "shadowattack";
const DEATH_CELL = "Boss";

const TONIC = 11620;
const TONIC_NAME = "Power Tonic";
const TONIC_NEED = 10;
const TONIC_SHOP = 2116;
const TONIC_MAP = "alchemyacademy";

const STORY_ROUTE = "run bots/story/shadowfalls-rise.ts first, it opens both shadow maps";
const REP_ROUTE =
  "run bots/rep/blacksmithing.ts — it targets rank 10, past the 6 this quest wants";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function farmDrop(item: number, qty: number, monster: string, map: string, cell?: string): void {
  if (heldOf(item) >= qty) return;
  bot.farm({
    item: item,
    qty: qty,
    pickup: [item],
    monster: monster,
    map: map,
    cell: cell,
  });
}

if (bot.quest(QUEST).done()) {
  bot.notify("Smite is already unlocked");
} else {
  requireLevel("smite", LEVEL);
  requireRank("smite", "Evil", FACTION_RANK);

  if (!bot.quest(STORY_LAST).done()) stopRun("smite: Shadowfall's Rise is not done — " + STORY_ROUTE);
  requireRank("smite", "Blacksmithing", REP_RANK);

  // Escherion takes no damage until the staff is down, and the staff comes back
  // twelve seconds after it dies. That is exactly what `blockers` models: the
  // fighter aims at a live blocker before the mission's own target and a blocker
  // kill never counts, so the staff is put down, Escherion is hit in the window
  // it leaves, and the staff is put down again when it returns.
  bot.farm({
    item: CHAOTIC,
    qty: CHAOTIC_NEED,
    pickup: [CHAOTIC],
    monster: "Escherion",
    blockers: "Staff of Inversion",
    map: ESCHERION,
    cell: ESCHERION_CELL,
    timeout: 1800,
    notify: "chaotic power {held}/{qty}",
  });

  farmDrop(GEM_POWER, GEM_NEED, GEM_MONSTER, LAB);
  farmDrop(ESSENCE, ESSENCE_NEED, "*", SHADOW_PAST, SHADOW_CELL);
  farmDrop(DEATH_POWER, DEATH_NEED, "Death", SHADOW_ATTACK, DEATH_CELL);

  // A merge row is not the only place a shop is read: the tonic is a plain buy,
  // and a shop answers only in its own map.
  if (heldOf(TONIC) < TONIC_NEED) buyStock(TONIC_SHOP, TONIC_MAP, TONIC, TONIC_NAME, TONIC_NEED);
  if (heldOf(TONIC) < 1) {
    stopRun("smite: shop " + TONIC_SHOP + " in " + TONIC_MAP + " did not hand over " + TONIC_NAME);
  }

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Smite: forge weapon enhancement unlocked");
}
