/// name: Shadows of Chaos - Brightforest Extra
/// desc: Complete the ShadowFlame Dragon and the scrap the merge farms.

const MAP = "brightforest";
// The saga's own progression slot (368); LAST is the value this chapter ends on.
const LAST = 7768;

if (!bot.quest(LAST).done()) {
  // The Dragon
  bot.questPlan(7767, {
    "57234": [{ farm: { item: 57234, monster: "ShadowFlame Dragon", map: MAP, source: "temp", pickup: 57234 } }],
  });

  // The Shadows Recede
  bot.questPlan(7768, {
    "57236": [{ farm: { item: 57236, monster: "ShadowFlame Dragon", map: MAP, source: "temp", pickup: 57236 } }],
    "57235": [{ farm: { item: 57235, monster: "Shadowflame Scout", map: MAP, source: "temp", pickup: 57235 } }],
  }, { choice: 0 });

  bot.notify("Shadows of Chaos: Brightforest Extra complete");
}
