/// name: Arcana Invoker - Card 5
/// desc: Hierophant's Servitude (85459): Divine Elixir 55, Blessed Abezeth, Inquisitor of the Light, Chaos Weaver Cleric's Doctrine 5, merged at 2434 in arcana.

const CARD = 85459;
const CARD_NAME = "5 - The Hierophant's Servitude";

// Inquisitor of the Light is the fourth rung of one ladder in lightguardwar at
// 1643: Apprentice of the Light plus 50 Medal of Light, then 50 Medal of Honor,
// then 50 Medal of Justice. All four medals are LightGuard War quest rewards and
// the Citadel Crusader on the r2 screen drops every sub-item they want.
const WAR = "lightguardwar";
const WAR_SHOP = 1643;
const LIGHT_QUEST = 6560;
const HONOR_QUEST = 6563;
const JUSTICE_QUEST = 6566;
const APPRENTICE = 45391;
const LIGHT = 45417;
const HONOR = 45418;
const JUSTICE = 45419;

/// Backpack count of a card, a material or a reward.
function bag(id: number | string): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

/// One monster drop, skipped once the character owns the floor. A banked stack
/// counts as owned, so a full bag does not send the bot back to the floor for
/// a material it already has.
function drop(name: string, qty: number, map: string, monster: string, cell?: string, timeout?: number): void {
  if (bag(name) >= qty) return;
  if ((bot.itemState(name) as { banked?: string }).banked === "present") {
    bot.ensureItemState(name, qty);
    if (bag(name) >= qty) return;
  }
  const spec: {
    itemName: string;
    qty: number;
    monster: string;
    map: string;
    cell?: string;
    timeout?: number;
    noProgressTimeout: number;
    notify: string;
  } = {
    itemName: name,
    qty: qty,
    monster: monster,
    map: map,
    noProgressTimeout: 0,
    notify: name + " {held}/{qty}",
  };
  if (cell) spec.cell = cell;
  if (timeout) spec.timeout = timeout;
  bot.farm(spec);
}

/// One shop row bought up to a floor. A stack already in the bag is not paid
/// for twice, so a re-run after a failed merge does not burn gold.
function stock(shop: number, map: string, item: string | number, qty: number): void {
  const short = qty - bag(item);
  if (short <= 0) return;
  merge(shop, map, item, short);
}

/// One merge row. A shop is only served in its own map, and the materials have
/// to be in the bag before the row is bought.
function merge(shop: number, map: string, item: string | number, qty?: number): void {
  buyStock(shop, map, item, String(item), qty === undefined ? 1 : qty);
}


if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 5 already held");
} else {
  drop("Divine Elixir", 55, "poisonforest", "Xavier Lionfang", "r15");

  if (bag("Blessed Abezeth") < 1) {
    drop("Lumin Badge", 100, "celestialarenad", "Queen of Hope", undefined, 1800);
    merge(1473, "celestialarena", "Blessed Abezeth");
    if (bag("Blessed Abezeth") < 1) stopRun("arcana invoker: Blessed Abezeth did not merge at 1473");
  }

  if (bag("Inquisitor of the Light") < 1) {
    const crusader = [{ monster: "Citadel Crusader", map: WAR, count: 5, cell: "r2" }];
    farmQuestMaterial(LIGHT_QUEST, LIGHT, 50, 5, crusader);
    farmQuestMaterial(LIGHT_QUEST, APPRENTICE, 1, 0, crusader);
    merge(WAR_SHOP, WAR, "Crusader of the Light");

    farmQuestMaterial(HONOR_QUEST, HONOR, 50, 5, crusader);
    merge(WAR_SHOP, WAR, "High Crusader");

    farmQuestMaterial(JUSTICE_QUEST, JUSTICE, 50, 5, crusader);
    merge(WAR_SHOP, WAR, "Inquisitor of the Light");
    if (bag("Inquisitor of the Light") < 1) {
      stopRun("arcana invoker: Inquisitor of the Light did not merge at " + WAR_SHOP);
    }
  }

  drop("Chaos Weaver Cleric's Doctrine", 5, "chaosweb", "ChaosWeaver Cleric");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 5 did not merge at 2434");
  bot.notify("Arcana Invoker: card 5 merged");
}
