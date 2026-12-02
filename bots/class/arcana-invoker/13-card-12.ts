/// name: Arcana Invoker - Card 12
/// desc: The Hanged Man's Discernment (85473): Chained Rune Bonebreakers, Noble Sacrifice, The Answer, Astero's Insight 12, merged at 2434 in arcana.

const CARD = 85473;
const CARD_NAME = "12 - The Hanged Man's Discernment";

function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, noProgressTimeout: 0, notify: name + " {held}/{qty}" });
}

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 12 already held");
} else {
  drop("Chained Rune Bonebreakers", 1, "High Legion Inquisitor", "archportal");
  drop("Noble Sacrifice", 1, "Dracolich Head 5", "necrodungeon");
  drop("The Answer", 1, "Zeuster Projection", "battlefowl");
  drop("Astero's Insight", 12, "Astero", "fortressdelve");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 12 did not merge at 2434");
  bot.notify("Arcana Invoker: card 12 merged");
}
