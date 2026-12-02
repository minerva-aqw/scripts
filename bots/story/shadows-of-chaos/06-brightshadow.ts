/// name: Shadows of Chaos - Brightshadow
/// desc: Complete the Brightshadow chapter, up to Mirror Gravelyn.

const MAP = "brightshadow";
// The saga's own progression slot (368); LAST is the value this chapter ends on.
const LAST = 7738;

if (!bot.quest(LAST).done()) {
  // Protect the Light
  bot.questPlan(7733, {
    "57014": [{ farm: { item: 57014, monster: "BrightFall Light", map: MAP, source: "temp", pickup: 57014 } }],
  });

  // Fend them Off
  bot.questPlan(7734, {
    "57015": [{ farm: { item: 57015, monster: "Brightfall Guard", map: MAP, source: "temp", pickup: 57015 } }],
  });

  // Get the Keys
  bot.questPlan(7735, {
    "57016": [{ farm: { item: 57016, monster: "Brightfall Guard", map: MAP, source: "temp", pickup: 57016 } }],
  });

  // Unlock the Door
  bot.questPlan(7736, {
    "57017": [{ gather: { id: 7701, map: MAP } }],
  });

  // Defeat Gravelyn
  bot.questPlan(7737, {
    "57018": [{ farm: { item: 57018, monster: "Gravelyn the Good", map: MAP, source: "temp", pickup: 57018 } }],
  });

  // Restoring Order
  bot.questPlan(7738, {
    "57020": [{ farm: { item: 57020, monster: "Brightfall Guard", map: MAP, source: "temp", pickup: 57020 } }],
    "57019": [{ farm: { item: 57019, monster: "Brightfall Light", map: MAP, source: "temp", pickup: 57019 } }],
  }, { choice: 0 });

  bot.notify("Shadows of Chaos: Brightshadow complete");
}
