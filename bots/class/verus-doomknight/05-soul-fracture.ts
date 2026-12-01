/// name: Verus DoomKnight - Soul Fracture
/// desc: Quest 9416: forty souls from each of the six chaos bosses, five of them ultras.

const QUEST = 9416;

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 75);

  bot.questPlan(QUEST, {
    "80489": [
      {
        farm: {
          item: 80489,
          monster: "Ultra Chaos Alteon",
          map: "ultraalteon",
          timeout: 1800,
        },
      },
    ],
    "80490": [{ farm: { item: 80490, monster: "Dethrix", map: "ebondungeon", timeout: 1200 } }],
    "80491": [
      { farm: { item: 80491, monster: "Sepulchuroth", map: "shadowstrike", timeout: 1200 } },
    ],
    "80492": [
      {
        farm: {
          item: 80492,
          monster: "Champion of Chaos",
          map: "ultradrakath",
          timeout: 1800,
        },
      },
    ],
    "80493": [{ farm: { item: 80493, monster: "Gravelyn", map: "ebilcorphq", timeout: 600 } }],
    "80494": [{ farm: { item: 80494, monster: "Fragment of Doom", map: "shadowvoid" } }],
  });

  bot.notify("Verus DoomKnight: Soul Fracture done");
}
