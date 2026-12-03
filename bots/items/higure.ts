/// name: Higure
/// desc: Merge 79817 at the Deep Trobble Shop (2338) in /pirates from 66 of each Elegy of Madness material and 222 Bounty Hunter Dubloons.

const ITEM = 79817;
const SHOP = 2338;
const MAP = "pirates";

// Every material sits behind a map the saga opens, so its finale is the gate.
const SAGA_LAST = 8733;
const EACH = 66;
const DUBLOONS = 222;

const RECEIPT = 52927;
const RECEIPT_QUEST = 7324;
const BANANA = 52924;
const ARCANGROVE = "arcangrove";
// The quest's bananas come off the room's back ledge, off any monster there.
const BANANA_CELL = "LeftBack";

const GRATITUDE = 60198;
const GRATITUDE_QUEST = 8001;
const BROKEN_TAG = 60196;
const INTACT_TAG = 60197;

const MEDAL = 63032;
const MEDAL_QUEST = 8257;
const PORTRAIT = 63029;
const SCULPTURE = 63030;
const BURNED_BANANA = 63031;

const MELODY = 65373;
const MELODY_QUEST = 8396;
const BRASS = 65370;
const SINEW = 65371;
const FAVOR = 65372;

const PRESTIGE = 69244;
const PRESTIGE_QUEST = 8602;
const REGULUS = 69240;
const TITANIA = 69241;
const AUROLA = 69242;
const SOLDIERS = 69243;

const REMNANT = 69754;
const REMNANT_QUEST = 8641;
const TURRET_PIECES = 69752;
const ALPRECHA = 69753;
const CREATURE_SAMPLES = 69751;

const FLOWER = 70412;
const FLOWER_QUEST = 8688;
const BEAST = 70409;
const HUMANOID = 70410;
const PARTS = 70411;

const DUBLOON = 80272;
const DUBLOON_QUEST = 9394;

// The score is a plain drop that no quest turns in, and the offline quest
// cache never carries its id, so this one names it: the farm learns the id
// from the drop floor.
const SCORE = "Unfinished Musical Score";
const SCORE_MAP = "theworld";
const SCORE_MONSTER = "Encore Darkon";

function scoreHeld(): number {
  return (bot.itemState(SCORE) as { qty?: number }).qty || 0;
}

function farmScore(): void {
  if (scoreHeld() >= EACH) return;
  bot.farm({
    itemName: SCORE,
    qty: EACH,
    monster: SCORE_MONSTER,
    map: SCORE_MAP,
    pickup: [SCORE],
    timeout: 900,
    noProgressTimeout: 0,
    notify: "unfinished musical score {held}/{qty}",
  });
}

// The dubloons are a 3-per-turn-in reward, so the kill itself pays nothing and
// the held count only moves when the sweep hands the quest in: a dry streak is
// this farm's normal state.
function farmDubloons(): void {
  if (heldQty(DUBLOON) >= DUBLOONS) return;
  bot.quest.register(DUBLOON_QUEST, { choice: 0 });
  try {
    bot.farm({
      item: DUBLOON,
      qty: DUBLOONS,
      monster: "Trobble",
      map: "dreadspace",
      noProgressTimeout: 0,
      notify: "bounty hunter dubloon {held}/{qty}",
    });
  } finally {
    bot.quest.unregister(DUBLOON_QUEST);
  }
}

function farmMaterials(): void {
  // Darkon's First Errand pays the receipt second, after a mace.
  farmQuestMaterial(RECEIPT_QUEST, RECEIPT, EACH, 1, [
    { monster: "*", map: ARCANGROVE, cell: BANANA_CELL, count: 22, item: BANANA },
  ]);

  farmQuestMaterial(GRATITUDE_QUEST, GRATITUDE, EACH, 0, [
    { monster: "Creature 27", map: "astravia", count: 20, item: BROKEN_TAG },
    { monster: "Creature 27", map: "astravia", count: 5, item: INTACT_TAG },
  ]);

  farmQuestMaterial(MEDAL_QUEST, MEDAL, EACH, 0, [
    { monster: "Creature 27", map: "astraviacastle", count: 10, item: PORTRAIT },
    { monster: "Creature 20", map: "astraviacastle", count: 4, item: SCULPTURE },
    { monster: "The Sun", map: "astraviacastle", count: 1, item: BURNED_BANANA, timeout: 900 },
  ]);

  farmQuestMaterial(MELODY_QUEST, MELODY, EACH, 0, [
    { monster: "*", map: "astraviajudge", cell: "r3", count: 10, item: BRASS },
    { monster: "*", map: "astraviajudge", cell: "r2", count: 10, item: SINEW },
    { monster: "La", map: "astraviajudge", count: 1, item: FAVOR, timeout: 900 },
  ]);

  farmQuestMaterial(PRESTIGE_QUEST, PRESTIGE, EACH, 0, [
    { monster: "Regulus", map: "astraviapast", count: 1, item: REGULUS, timeout: 900 },
    { monster: "Titania", map: "astraviapast", count: 1, item: TITANIA, timeout: 900 },
    { monster: "Aurola", map: "astraviapast", count: 1, item: AUROLA, timeout: 900 },
    { monster: "Astravian Soldier", map: "astraviapast", count: 8, item: SOLDIERS },
  ]);

  farmQuestMaterial(REMNANT_QUEST, REMNANT, EACH, 0, [
    { monster: "Ancient Turret", map: "firstobservatory", count: 12, item: TURRET_PIECES },
    { monster: "Empress’ Finger", map: "firstobservatory", count: 1, item: ALPRECHA, timeout: 900 },
    { monster: "Ancient Creature", map: "firstobservatory", count: 6, item: CREATURE_SAMPLES },
  ]);

  // Wheel of Fortune pays the flower first, the scale second.
  farmQuestMaterial(FLOWER_QUEST, FLOWER, EACH, 0, [
    { monster: "Long-eared Beast", map: "genesisgarden", count: 7, item: BEAST },
    { monster: "Undead Humanoid", map: "genesisgarden", count: 7, item: HUMANOID },
    { monster: "Ancient Mecha", map: "genesisgarden", count: 7, item: PARTS, timeout: 900 },
  ]);
}

if (heldQty(ITEM) > 0) {
  bot.notify("Higure already held");
} else {
  if (!bot.quest(SAGA_LAST).done()) {
    stopRun("higure: run bots/story/elegy-of-madness/01-eridani.ts through 09-the-world.ts first, every material comes from that saga");
  }

  farmMaterials();
  farmScore();
  farmDubloons();

  // A shop answers only in its own map.
  buyStock(SHOP, MAP, ITEM, "Higure", 1);
  if (heldQty(ITEM) < 1) stopRun("higure: the merge at 2338 did not land");
  bot.notify("Higure obtained");
}
