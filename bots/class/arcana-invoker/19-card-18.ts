/// name: Arcana Invoker - Card 18
/// desc: The Moon's Illusion (85485): Moon Rock Fragments 300, Blood Moon Warrior, Celestial Khopesh, The Moon's Reflection 18, merged at 2434 in arcana.
///
/// The Celestial Khopesh half is Mogloween content: its shop is the Book of
/// Lore's Moonlight Khopesh merge, and off-season the run stops naming it.

const CARD = 85485;
const CARD_NAME = "18 - The Moon's Illusion";

const KHOPESH_SHOP = 1175;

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
  bot.notify("Arcana Invoker: card 18 already held");
} else {
  drop("Moon Rock Fragments", 300, "*", "lunacove", "r2");
  drop("Blood Moon Warrior", 1, "Marchosias", "marchosiasfight");

  if (bag("Celestial Khopesh") < 1) {
    drop("Khonsu Seal", 1, "Apephryx", "cruxship");
    // Book of Lore stock: the shop is only served during Mogloween.
    bot.travel("bookoflore");
    const bought = bot.buyItemState(KHOPESH_SHOP, "Celestial Khopesh", 1) as { ok: boolean; status: string };
    if (!bought.ok) {
      stopRun("arcana invoker: Celestial Khopesh needs the Mogloween Moonlight Khopesh merge (" + bought.status + ")");
    }
  }

  drop("The Moon's Reflection", 18, "The Moon", "astravia");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 18 did not merge at 2434");
  bot.notify("Arcana Invoker: card 18 merged");
}
