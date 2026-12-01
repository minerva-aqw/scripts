/// name: Verus DoomKnight - Unleash Doom
/// desc: Quest 9419: the million-drop rooms, then a hundred thousand skulls from Chaos Vordred.

const QUEST = 9419;

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 75);

  bot.questPlan(QUEST, {
    "80509": [
      {
        farm: {
          item: 80509,
          monster: "Inquisitor Hobo",
          map: "citadelruins",
          notify: "Inquisitor Bones {held}/{qty}",
        },
      },
    ],
    "80510": [
      {
        farm: {
          item: 80510,
          monster: "Pistol Guard",
          map: "deltavcore",
          notify: "Refined Metal {held}/{qty}",
        },
      },
    ],
    "80511": [
      {
        farm: {
          item: 80511,
          monster: "Earth Dragon Warrior",
          map: "etherwardes",
          notify: "Dragon Skin {held}/{qty}",
        },
      },
    ],
    "80512": [
      {
        farm: {
          item: 80512,
          monster: "Chaos Vordred",
          map: "necrocavern",
          timeout: 900,
          notify: "PaladinSlayer's Skull {held}/{qty}",
        },
      },
    ],
  });

  bot.notify("Verus DoomKnight: Unleash Doom done");
}
