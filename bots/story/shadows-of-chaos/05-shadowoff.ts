/// name: Shadows of Chaos - Shadowoff
/// desc: Complete the Shadowoff chapter, where the Shadowflame invasion lands.

const MAP = "shadowoff";
// The saga's own progression slot (368); LAST is the value this chapter ends on.
const LAST = 7732;

if (!bot.quest(LAST).done()) {
  // Invasion!
  if (!bot.quest(7728).done()) bot.questPlan(7728, {
    "57006": [{ farm: { item: 57006, monster: "Shadowflame Militia", map: MAP, source: "temp", pickup: 57006 } }],
  });

  // Rescue Needed
  if (!bot.quest(7729).done()) bot.questPlan(7729, {
    "57008": [{ gather: { id: 7699, map: MAP } }],
    "57007": [{ farm: { item: 57007, monster: "Shadowflame Sorcerer", map: MAP, source: "temp", pickup: 57007 } }],
  });

  // Get their Intel
  if (!bot.quest(7730).done()) bot.questPlan(7730, {
    "57009": [{ farm: { item: 57009, monster: "Shadowflame Militia", map: MAP, source: "temp", pickup: 57009 } }],
  });

  // Clue me in
  if (!bot.quest(7731).done()) bot.questPlan(7731, {
    "57010": [{ farm: { item: 57010, monster: "Shadowflame Militia", map: MAP, source: "temp", pickup: 57010 } }],
    "57011": [{ farm: { item: 57011, monster: "Shadowflame Scout", map: MAP, source: "temp", pickup: 57011 } }],
    "57012": [{ farm: { item: 57012, monster: "Shadowflame Sorcerer", map: MAP, source: "temp", pickup: 57012 } }],
  });

  // So Familiar
  if (!bot.quest(7732).done()) bot.questPlan(7732, {
    "57013": [{ farm: { item: 57013, monster: "Shadowflame Paladin", map: MAP, source: "temp", pickup: 57013 } }],
  });

  bot.notify("Shadows of Chaos: Shadowoff complete");
}
