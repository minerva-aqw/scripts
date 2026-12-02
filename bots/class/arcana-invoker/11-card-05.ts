/// name: Arcana Invoker - Card 5
/// desc: The Hierophant's Servitude (85459): Divine Elixir 55, Blessed Abezeth, Inquisitor of the Light, Chaos Weaver Cleric's Doctrine 5, merged at 2434 in arcana.

const CARD = 85459;
const CARD_NAME = "5 - The Hierophant's Servitude";

// Inquisitor of the Light is the fourth rung of one ladder in lightguardwar at
// 1643: Apprentice of the Light plus 50 Medal of Light, then 50 Medal of Honor,
// then 50 Medal of Justice. All four medals are LightGuard War quest rewards,
// and the Citadel Crusader on the r2 screen drops every sub-item they want.
const WAR = "lightguardwar";
const WAR_SHOP = 1643;
const LIGHT_QUEST = 6560;
const HONOR_QUEST = 6563;
const JUSTICE_QUEST = 6566;
const APPRENTICE = 45391;
const LIGHT = 45417;
const HONOR = 45418;
const JUSTICE = 45419;

const LUMIN_QUEST_MONSTER = "Queen of Hope";

function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, noProgressTimeout: 0, notify: name + " {held}/{qty}" });
}

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 5 already held");
} else {
  drop("Divine Elixir", 55, "Xavier Lionfang", "poisonforest");

  if (bag("Blessed Abezeth") < 1) {
    drop("Lumin Badge", 100, LUMIN_QUEST_MONSTER, "celestialarenad");
    buyStock(1473, "celestialarena", "Blessed Abezeth", "Blessed Abezeth", 1);
    if (bag("Blessed Abezeth") < 1) stopRun("arcana invoker: Blessed Abezeth did not merge at 1473");
  }

  if (bag("Inquisitor of the Light") < 1) {
    const crusader = [{ monster: "Citadel Crusader", map: WAR, count: 5, cell: "r2" }];
    farmQuestMaterial(LIGHT_QUEST, LIGHT, 50, 5, crusader);
    farmQuestMaterial(LIGHT_QUEST, APPRENTICE, 1, 0, crusader);
    buyStock(WAR_SHOP, WAR, "Crusader of the Light", "Crusader of the Light", 1);

    farmQuestMaterial(HONOR_QUEST, HONOR, 50, 5, crusader);
    buyStock(WAR_SHOP, WAR, "High Crusader", "High Crusader", 1);

    farmQuestMaterial(JUSTICE_QUEST, JUSTICE, 50, 5, crusader);
    buyStock(WAR_SHOP, WAR, "Inquisitor of the Light", "Inquisitor of the Light", 1);
    if (bag("Inquisitor of the Light") < 1) {
      stopRun("arcana invoker: Inquisitor of the Light did not merge at " + WAR_SHOP);
    }
  }

  drop("Chaos Weaver Cleric's Doctrine", 5, "ChaosWeaver Cleric", "chaosweb");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 5 did not merge at 2434");
  bot.notify("Arcana Invoker: card 5 merged");
}
