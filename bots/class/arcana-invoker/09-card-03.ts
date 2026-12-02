/// name: Arcana Invoker - Card 3
/// desc: The Empress' Initiative (85455): Queen's Sage Scythe, ShadowFlame Empress, Fragment of the Queen 10, Empress' Finger's Ring 3, merged at 2434 in arcana.

const CARD = 85455;
const CARD_NAME = "3 - The Empress' Initiative";

// ShadowFlame Empress needs a Shadowed Empress, which is the same recipe again:
// 100 scraps and 8 vouchers each, so 200 scraps and 16 vouchers in total.
const BRIGHT_SHOP = 1911;
const SCRAP_QUEST = 7768;
const SCRAP = 57237;

function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, noProgressTimeout: 0, notify: name + " {held}/{qty}" });
}

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 3 already held");
} else {
  // 200 Cysero's Cookies, dropped by every monster in Cysero's Secret.
  drop("Cysero's Cookie", 200, "*", "goose");

  if (bag("ShadowFlame Empress") < 1) {
    farmQuestMaterial(SCRAP_QUEST, SCRAP, 200, 0, [
      { monster: "Shadowflame Scout", map: "brightforest", count: 30 },
      { monster: "ShadowFlame Dragon", map: "brightforest", count: 1 },
    ]);
    needGold("arcana invoker card 3", 16 * 25000);
    buyStock(BRIGHT_SHOP, "brightforest", "Gold Voucher 25k", "Gold Voucher 25k", 16);
    buyStock(BRIGHT_SHOP, "brightforest", "Shadowed Empress", "Shadowed Empress", 1);
    buyStock(BRIGHT_SHOP, "brightforest", "ShadowFlame Empress", "ShadowFlame Empress", 1);
    if (bag("ShadowFlame Empress") < 1) {
      stopRun("arcana invoker: ShadowFlame Empress did not merge at " + BRIGHT_SHOP);
    }
  }

  // Quest 8094 is what the transformation room reads before it drops this.
  openQuestSlot("arcana invoker card 3", 405, 12);
  drop("Fragment of the Queen", 10, "Queen of Monsters", "transformation");
  // Empress' Finger is a fixed spawn on the first observatory's own screen.
  if (bag("Empress' Finger's Ring") < 3) {
    bot.farm({
      itemName: "Empress' Finger's Ring",
      qty: 3,
      monster: "Empress' Finger",
      id: 13,
      map: "firstobservatory",
      noProgressTimeout: 0,
    });
  }

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 3 did not merge at 2434");
  bot.notify("Arcana Invoker: card 3 merged");
}
