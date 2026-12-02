/// name: Arcana Invoker - Card 8
/// desc: Justice's Righteousness (85465): Ouroboros Scale 88, Libran Scales 1, Akriloth's Scale 888, ArchFiend DragonKnight's Scale 8, merged at 2434 in arcana.

const CARD = 85465;
const CARD_NAME = "8 - Justice's Righteousness";

// Quest 9443 Cocooned Gold pays one scale per turn-in, and its three pieces are
// a different monster each; the two camlan bosses share the r9 screen.
const SCALE_QUEST = 9443;
const SCALE = 81030;

/// `bag(name)`: the backpack count of one material, zero when absent.
function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({
    itemName: name,
    qty: qty,
    monster: monster,
    map: map,
    noProgressTimeout: 0,
    notify: name + " {held}/{qty}",
  });
}

if (heldQty(CARD) > 0) {
  bot.notify("Arcana Invoker: card 8 already held");
} else {
  farmQuestMaterial(SCALE_QUEST, SCALE, 88, 0, [
    { monster: "Bellona", map: "camlan", count: 1, cell: "r9" },
    { monster: "Sleih", map: "camlan", count: 1, cell: "r9" },
    { monster: "Metamorphosis Maw", map: "camlan", count: 1 },
  ]);

  drop("Libran Scales", 1, "Imbalanced Mage", "lightoviacave");
  drop("Akriloth's Scale", 888, "Sepulchuroth", "shadowstrike");
  drop("ArchFiend DragonKnight's Scale", 8, "ArchFiend DragonKnight", "underlair");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (heldQty(CARD) < 1) stopRun("arcana invoker: card 8 did not merge at 2434");
  bot.notify("Arcana Invoker: card 8 merged");
}
