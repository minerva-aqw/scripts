/// name: Arcana Invoker - Card 19
/// desc: The Sun's Optimism (85487): Golden Sun Seal 190, Sun Zone Chit 190, Armor of the Sun, The Sun's Enlightenment 19, merged at 2434 in arcana.

const CARD = 85487;
const CARD_NAME = "19 - The Sun's Optimism";

// Quest 9252 offers one, three, five or seven chits a turn-in; the seventh row
// is the only one worth 190 of them.
const CHIT_QUEST = 9252;
const CHIT = 77988;
const CHIT_ROW = 3;
const SUN_ZONE = "sunlightzone";

// Armor of the Sun is 60 tokens at 892 in thirdspell; every monster there drops
// them.
const SPELL_SHOP = 892;

function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, noProgressTimeout: 0, notify: name + " {held}/{qty}" });
}

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 19 already held");
} else {
  drop("Golden Sun Seal", 190, "Titanic Paladin", "titanattack");

  farmQuestMaterial(CHIT_QUEST, CHIT, 190, CHIT_ROW, [
    { monster: "Marine Snow", map: SUN_ZONE, count: 1 },
    { monster: "Infernal Illusion", map: SUN_ZONE, count: 10 },
    { monster: "Seraphic Illusion", map: SUN_ZONE, count: 10 },
  ]);

  if (bag("Armor of the Sun") < 1) {
    drop("Thirdspell Token", 60, "*", "thirdspell");
    buyStock(SPELL_SHOP, "thirdspell", "Armor of the Sun", "Armor of the Sun", 1);
    if (bag("Armor of the Sun") < 1) stopRun("arcana invoker: Armor of the Sun did not merge at " + SPELL_SHOP);
  }

  // Quest 8256 (slot 376, value 29) is what opens the castle room's own spawn.
  openQuestSlot("arcana invoker card 19", 376, 29);
  drop("The Sun's Enlightenment", 19, "The Sun", "astraviacastle");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 19 did not merge at 2434");
  bot.notify("Arcana Invoker: card 19 merged");
}
