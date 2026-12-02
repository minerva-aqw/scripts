/// name: Arcana Invoker - Card 1
/// desc: The Magician's Desire (85452): Staff of Inversion, BattleMage Armor, Nightlocke War Staff, Calamitous Warlic's Tome, merged at 2434 in arcana.

const CARD = 85452;
const CARD_NAME = "1 - The Magician's Desire";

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
  bot.notify("Arcana Invoker: card 1 already held");
} else {
  // Escherion is untargetable while his staff stands, so the room is cleared
  // whole rather than aimed at him: the staff falls first, then he does.
  if (bag("Staff of Inversion") < 1) {
    bot.farm({
      itemName: "Staff of Inversion",
      qty: 1,
      monster: "*",
      map: "escherion",
      timeout: 1800,
      noProgressTimeout: 0,
      notify: "Staff of Inversion {held}/{qty}",
    });
  }

  // BattleMage Armor is stock 12773 at 749 in castleroof, gated on Swordhaven 10.
  if (bag("BattleMage Armor") < 1) {
    buyStock(749, "castleroof", 12773, "BattleMage Armor", 1);
  }

  drop("Nightlocke War Staff", 1, "Nightlocke Staff", "aqw3d", "r13");
  drop("Calamitous Warlic's Tome", 1, "Calamitous Warlic", "ruinedcrown", "r10");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 1 did not merge at 2434");
  bot.notify("Arcana Invoker: card 1 merged");
}
