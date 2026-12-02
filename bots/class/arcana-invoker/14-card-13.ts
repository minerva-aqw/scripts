/// name: Arcana Invoker - Card 13
/// desc: Death's Mortality (85475): Death's Oversight 10, Death Pit Arena Medal 250, Enchanted DeathKnight, Super Death's Scythe Fragment 13, merged at 2434 in arcana.

const CARD = 85475;
const CARD_NAME = "13 - Death's Mortality";

// Enchanted DeathKnight is 60 Bonecastle Tokens at 1242 in bonecastle.
const BONE_SHOP = 1242;

function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string, cell?: string): void {
  if (bag(name) >= qty) return;
  const spec: {
    itemName: string;
    qty: number;
    monster: string;
    map: string;
    cell?: string;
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
  bot.farm(spec);
}

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 13 already held");
} else {
  drop("Death's Oversight", 10, "Death", "shadowattack", "Boss");
  drop("Death Pit Arena Medal", 250, "Training Dummy", "deathpit");

  if (bag("Enchanted DeathKnight") < 1) {
    drop("Bonecastle Token", 60, "Undead Golden Knight", "bonecastlec");
    buyStock(BONE_SHOP, "bonecastle", "Enchanted DeathKnight", "Enchanted DeathKnight", 1);
    if (bag("Enchanted DeathKnight") < 1) stopRun("arcana invoker: Enchanted DeathKnight did not merge at " + BONE_SHOP);
  }

  drop("Super Death's Scythe Fragment", 13, "Super Death", "superdeath");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 13 did not merge at 2434");
  bot.notify("Arcana Invoker: card 13 merged");
}
