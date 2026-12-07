/// name: Chaos Saga - Tibicenas
/// desc: Complete the Tibicenas chapter of the Chaos Saga.

const LAST = 1005;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(930).done()) bot.questPlan(930, {
    "6674": [{ gather: { id: 251, map: "sandport" } }],
  });
  if (!bot.quest(931).done()) bot.questPlan(931, {
    "6683": [{ farm: { item: 6683, monster: "Sandshark", map: "sandport", source: "temp" } }],
  });
  if (!bot.quest(932).done()) bot.questPlan(932, {
    "6684": [{ farm: { item: 6684, monster: "Tomb Robber", map: "sandport", source: "temp" } }],
  });
  if (!bot.quest(933).done()) bot.questPlan(933, {
    "6685": [{ farm: { item: 6685, monster: "Tomb Robber", map: "sandport", source: "temp" } }],
  });
  if (!bot.quest(934).done()) bot.questPlan(934, {
    "29373": [{ farm: { item: 29373, monster: "Sell-Sword Leader", map: "sandport", cell: "r6", source: "temp" } }],
    "6686": [{ farm: { item: 6686, monster: "Horc Sell-Sword", map: "sandport", cell: "r5", source: "temp" } }],
  });
  if (!bot.quest(967).done()) bot.questPlan(967, {
    "6923": [{ farm: { item: 6923, monster: "Golden Scarab", map: "pyramid", source: "temp" } }],
  });
  if (!bot.quest(968).done()) bot.questPlan(968, {
    "6924": [{ farm: { item: 6924, monster: "Anubis Deathguard", map: "pyramid", source: "temp" } }],
  });
  if (!bot.quest(969).done()) bot.questPlan(969, {
    "6925": [{ farm: { item: 6925, monster: "Mummy", map: "pyramid", source: "temp" } }],
  });
  if (!bot.quest(970).done()) bot.questPlan(970, {
    "6926": [{ farm: { item: 6926, monster: "Golden Scarab", map: "pyramid", source: "temp" } }],
  });
  if (!bot.quest(971).done()) bot.questPlan(971, {
    "6927": [{ gather: { id: 304, map: "pyramid" } }],
  });
  if (!bot.quest(972).done()) bot.questPlan(972, {
    "6965": [{ farm: { item: 6965, monster: "Kalestri Worshiper", map: "wanders", source: "temp" } }],
  });
  if (!bot.quest(973).done()) bot.questPlan(973, {
    "6967": [{ farm: { item: 6967, monster: "Kalestri Hound", map: "wanders", source: "temp" } }],
  });
  if (!bot.quest(974).done()) bot.questPlan(974, {
    "6966": [{ farm: { item: 6966, monster: "Kalestri Hound", map: "wanders", source: "temp" } }],
  });
  if (!bot.quest(975).done()) bot.questPlan(975, {
    "6968": [{ farm: { item: 6968, monster: "Lotus Spider", map: "wanders", source: "temp" } }],
  });
  if (!bot.quest(976).done()) bot.questPlan(976, {
    "6970": [{ gather: { id: 306, map: "wanders" } }],
  });
  if (!bot.quest(977).done()) bot.questPlan(977, {
    "6969": [{ farm: { item: 6969, monster: "Lotus Spider", map: "wanders", source: "temp" } }],
  });
  if (!bot.quest(978).done()) bot.questPlan(978, {
    "6971": [{ farm: { item: 6971, monster: "Sek-Duat", map: "wanders", source: "temp" } }],
  });
  if (!bot.quest(995).done()) bot.questPlan(995, {
    "7142": [{ gather: { id: 361, map: "sandcastle" } }],
  });
  if (!bot.quest(996).done()) bot.questPlan(996, {
    "7143": [{ farm: { item: 7143, monster: "War Hyena", map: "sandcastle", source: "temp" } }],
  });
  if (!bot.quest(997).done()) bot.questPlan(997, {
    "7144": [{ farm: { item: 7144, monster: "War Mummy", map: "sandcastle", source: "temp" } }],
  });
  if (!bot.quest(998).done()) bot.questPlan(998, {
    "7145": [{ farm: { item: 7145, monster: "War Hyena", map: "sandcastle", source: "temp" } }],
  });
  if (!bot.quest(999).done()) bot.questPlan(999, {
    "7146": [{ farm: { item: 7146, monster: "Chaos Sphinx", map: "sandcastle", source: "temp" } }],
  });
  if (!bot.quest(1000).done()) bot.questPlan(1000, {
    "7177": [{ farm: { item: 7177, monster: "Lamia", map: "djinn", source: "temp" } }],
  });
  if (!bot.quest(1001).done()) bot.questPlan(1001, {
    "7178": [{ farm: { item: 7178, monster: "Desert Vase", map: "sandsea", source: "temp" } }],
  });
  if (!bot.quest(1002).done()) bot.questPlan(1002, {
    "7179": [{ farm: { item: 7179, monster: "Bupers Camel", map: "sandsea", source: "temp" } }],
  });
  if (!bot.quest(1003).done()) bot.questPlan(1003, {
    "7180": [{ farm: { item: 7180, monster: "Harpy", map: "djinn", source: "temp" } }],
  });
  if (!bot.quest(1004).done()) bot.questPlan(1004, {
    "7181": [{ gather: { id: 370, map: "djinn" } }],
  });
  if (!bot.quest(1005).done()) bot.questPlan(1005, {
    "7182": [{ farm: { item: 7182, monster: "Tibicenas", map: "djinn", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Tibicenas complete");
} else {
  bot.notify("Chaos Saga - Tibicenas already complete");
}
