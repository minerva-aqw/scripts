/// name: Verus DoomKnight - Refracted Light
/// desc: Quest 9413: two 150-drop farm maps, then three boss drops.

const QUEST = 9413;

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 60);

  bot.questPlan(QUEST, {
    "80484": [{ farm: { item: 80484, monster: "Shadowflame Paladin", map: "brightshadow" } }],
    "80485": [{ farm: { item: 80485, monster: "Paladin Fiend", map: "fiendshard" } }],
    "80486": [{ farm: { item: 80486, monster: "Dark Legion Paladin", map: "legionarena" } }],
    "80487": [
      { farm: { item: 80487, monster: "General Goldhammer", map: "noxustower", timeout: 600 } },
    ],
    "80488": [{ farm: { item: 80488, monster: "Chaos Artix", map: "chaoslab" } }],
  });

  bot.notify("Verus DoomKnight: Refracted Light done");
}
