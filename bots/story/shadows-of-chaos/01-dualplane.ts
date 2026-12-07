/// name: Shadows of Chaos - Dualplane
/// desc: Complete the Dualplane chapter that opens the Shadows of Chaos saga.

const MAP = "dualplane";
// The saga's own progression slot (357); LAST is the value this chapter ends on.
const LAST = 7571;

if (!bot.quest(LAST).done()) {
  // Check their Teeth
  if (!bot.quest(7561).done()) bot.questPlan(7561, {
    "55300": [{ farm: { item: 55300, monster: "Terrarsite", map: MAP, source: "temp", pickup: 55300 } }],
  });

  // More Investigation Needed
  if (!bot.quest(7562).done()) bot.questPlan(7562, {
    "55301": [{ farm: { item: 55301, monster: "Droognax", map: MAP, source: "temp", pickup: 55301 } }],
  });

  // Find Xiang
  if (!bot.quest(7563).done()) bot.questPlan(7563, {
    "55302": [{ gather: { id: 7459, map: MAP } }],
  });

  // Destroy her Creatures
  if (!bot.quest(7564).done()) bot.questPlan(7564, {
    "55303": [{ farm: { item: 55303, monster: "Terrarsite", map: MAP, source: "temp", pickup: 55303 } }],
  });

  // Time to un-decorate
  if (!bot.quest(7565).done()) bot.questPlan(7565, {
    "55304": [{ farm: { item: 55304, monster: "SpiderWing", map: MAP, source: "temp", pickup: 55304 } }],
    "55305": [{ farm: { item: 55305, monster: "Terrarsite", map: MAP, source: "temp", pickup: 55305 } }],
  });

  // Interrogation Time
  if (!bot.quest(7566).done()) bot.questPlan(7566, {
    "55306": [{ farm: { item: 55306, monster: "Droognax", map: MAP, source: "temp", pickup: 55306 } }],
  });

  // Get rid of it!
  if (!bot.quest(7567).done()) bot.questPlan(7567, {
    "55307": [{ farm: { item: 55307, monster: "Netherpit Lackey", map: MAP, source: "temp", pickup: 55307 } }],
  });

  // "Convince" the Bruiser
  if (!bot.quest(7568).done()) bot.questPlan(7568, {
    "55308": [{ farm: { item: 55308, monster: "Netherpit Bruiser", map: MAP, source: "temp", pickup: 55308 } }],
  });

  // They Never Learn
  if (!bot.quest(7569).done()) bot.questPlan(7569, {
    "55309": [{ farm: { item: 55309, monster: "Terrarsite", map: MAP, source: "temp", pickup: 55309 } }],
    "55310": [{ farm: { item: 55310, monster: "Netherpit Lackey", map: MAP, source: "temp", pickup: 55310 } }],
  });

  // Get the Mirror!
  if (!bot.quest(7570).done()) bot.questPlan(7570, {
    "55311": [{ gather: { id: 7460, map: MAP } }],
  });

  // Get Her!
  if (!bot.quest(7571).done()) bot.questPlan(7571, {
    "55312": [{ farm: { item: 55312, monster: "Xiang", map: MAP, source: "temp", pickup: 55312 } }],
  });

  bot.notify("Shadows of Chaos: Dualplane complete");
}
