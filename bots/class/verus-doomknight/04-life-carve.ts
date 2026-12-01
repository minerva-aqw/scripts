/// name: Verus DoomKnight - Life Carve
/// desc: Quest 9417: eight traces, one per element, and the bacon one. Needs Evil rank 10.

const QUEST = 9417;

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 70);
  requireRank("verus doomknight", "Evil", 10);
  // wander's own quest value; the room is broken without it.
  openQuestSlot("verus doomknight", 176, 6);

  bot.questPlan(QUEST, {
    "80495": [{ farm: { item: 80495, monster: "Sek-Duat", map: "wanders", timeout: 600 } }],
    "80496": [{ farm: { item: 80496, monster: "Extreme Noxus", map: "lightguardwar" } }],
    "80497": [{ farm: { item: 80497, monster: "Bandit Drakath", map: "eternalchaos" } }],
    "80498": [{ farm: { item: 80498, monster: "Entropy Dragon", map: "quibblehunt" } }],
    "80499": [{ farm: { item: 80499, monster: "ProtoSartorium", map: "crashsite" } }],
    "80500": [{ farm: { item: 80500, monster: "Aisha's Drake", map: "northlands" } }],
    "80501": [{ farm: { item: 80501, monster: "Kathool", map: "deepchaos", timeout: 600 } }],
    "80502": [{ farm: { item: 80502, monster: "Ultra Drakonnan", map: "drakonnan", timeout: 600 } }],
    "80503": [{ farm: { item: 80503, monster: "Zeuster Projection", map: "battlefowl" } }],
  });

  bot.notify("Verus DoomKnight: Life Carve done");
}
