/// name: Embersea
/// desc: The Embersea chapter of the Fire Island saga: Heat of Battle and Light the Flame, plus the member-only Kill It With Fire.

const MAP = "embersea";
const SLOT = 190;

// Slot 190 rungs 1 and 2 are the chapter's two open links; the member chapter
// sits outside the slot (slot -1), so it is read by whether it is still offered.
const HEAT = 4054;
const LIGHT = 4055;
const MEMBER = 4056;

const HEAT_FILL: QuestPlanHandlers = {
  // Both counters are temp, and the monsters are the ones the reference names.
  "28464": [{ farm: { item: 28464, monster: "Flame Soldier", map: MAP, source: "temp" } }],
  "28465": [{ farm: { item: 28465, monster: "Storm Scout", map: MAP, source: "temp" } }],
};

const LIGHT_FILL: QuestPlanHandlers = {
  // Twenty-two torches off the map itself, then the lava that has to die for
  // the last few.
  "28446": [{ gather: { id: 3153, map: MAP, qty: 22 } }],
  "28466": [{ farm: { item: 28466, monster: "Living Lava", map: MAP, source: "temp" } }],
};

const MEMBER_FILL: QuestPlanHandlers = {
  "28467": [{ farm: { item: 28467, monster: "Coal Creeper", map: MAP, source: "temp" } }],
  "28468": [{ farm: { item: 28468, monster: "Pyradon", map: MAP, source: "temp" } }],
  "28469": [{ farm: { item: 28469, monster: "Fyresyn", map: MAP, source: "temp" } }],
};

if (!bot.quest(LIGHT).done()) {
  if (!bot.quest(HEAT).done()) bot.questPlan(HEAT, HEAT_FILL);
  bot.questPlan(LIGHT, LIGHT_FILL);

  // A member chapter: the quest is only offered to an upgraded account, so it is
  // read rather than assumed. It carries no slot value to resume from.
  const member = bot.me() as { upgraded: boolean };
  if (member.upgraded === true && bot.quest(MEMBER).available() === true) {
    bot.questPlan(MEMBER, MEMBER_FILL);
  }

  if (!bot.quest(LIGHT).done()) {
    stopRun(
      "Embersea: the chapter walked and quest " + LIGHT + " is not done — slot " + SLOT + " is at " + (bot.questValue(SLOT) as number)
    );
  }
  bot.notify("Embersea: chapter complete (slot " + SLOT + " = " + (bot.questValue(SLOT) as number) + ")");
} else {
  bot.notify("Embersea: already done (slot " + SLOT + " = " + (bot.questValue(SLOT) as number) + ")");
}
