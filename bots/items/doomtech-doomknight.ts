/// name: DoomTech DoomKnight
/// desc: Merge 79599 at 2330 in doompirate from eight Gallaeon's Pieces of Eight.

const ITEM = 79599;
const SHOP = 2330;
const MAP = "doompirate";

const PIECE = 79413;
const QUEST = 9355;
const GALLAEON = 79412;
const CREW = 79411;

if (heldQty(ITEM) > 0) {
  bot.notify("DoomTech DoomKnight already held");
} else {
  // The map is the Talk Like a Pirate Day event: a run outside it fails on the
  // join, which is what this travel reports.
  bot.travel(MAP);

  if (heldQty(PIECE) < 8) {
    bot.quest.register(QUEST);
    try {
      while (heldQty(PIECE) < 8) {
        bot.cell(findMonsterCell("Commander Gallaeon", MAP));
        bot.kill({ monster: "Commander Gallaeon", count: 1, timeout: 900 });
        bot.kill({ monster: "Hydra Crew", count: 8 });
      }
    } finally {
      bot.quest.unregister(QUEST);
    }
  }

  buyStock(SHOP, MAP, ITEM, "DoomTech DoomKnight", 1);
  if (heldQty(ITEM) < 1) stopRun("doomtech doomknight: the merge at 2330 did not land");
  bot.notify("DoomTech DoomKnight obtained");
}
