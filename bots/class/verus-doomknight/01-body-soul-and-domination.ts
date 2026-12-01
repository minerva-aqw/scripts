/// name: Verus DoomKnight - Body, Soul and Domination
/// desc: Quest 9411: thirteen plating pieces from four maps, the first of the eight class quests.

const QUEST = 9411;

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 40);
  // titanattack is jailed below quest 8777's own slot value.
  openQuestSlot("verus doomknight", 470, 19);

  bot.questPlan(QUEST, {
    "80480": [{ farm: { item: 80480, monster: "Fear", map: "underrealm" } }],
    "80481": [{ farm: { item: 80481, monster: "Brain Matter", map: "brainmeat" } }],
    "80482": [{ farm: { item: 80482, monster: "Titanic DoomKnight", map: "titanattack" } }],
    // One fixed plating spawn, so the MonMapID is pinned instead of the name.
    "80483": [{ farm: { item: 80483, id: 25, monster: "Doom Knight Armor", map: "valleyofdoom" } }],
  });

  bot.notify("Verus DoomKnight: Body, Soul and Domination done");
}
