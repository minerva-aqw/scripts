/// name: Chaos Saga - Alteon
/// desc: Complete the Alteon chapter of the Chaos Saga.

const LAST = 3160;

if (!bot.quest(LAST).done()) {
  bot.questPlan(3077, {
    "19185": [{ farm: { item: 19185, monster: "Chaos Bandit", map: "archives", source: "temp" } }],
  });
  bot.questPlan(3078, {
    "19186": [{ farm: { item: 19186, monster: "Camouflaged Sp-eye", map: "archives", source: "temp" } }],
  });
  bot.questPlan(3079, {
    "19190": [{ farm: { item: 19190, monster: "Chaos Bandit", map: "archives", source: "temp" } }],
    "19187": [{ farm: { item: 19187, monster: "Camouflaged Sp-eye", map: "archives", source: "temp" } }],
  });
  bot.questPlan(3080, {
    "19192": [{ gather: { id: 1937, map: "archives" } }],
    "19191": [{ farm: { item: 19191, monster: "Chaos Bandit", map: "archives", source: "temp" } }],
  });
  bot.questPlan(3081, {
    "19193": [{ farm: { item: 19193, monster: "Chaos Rat", map: "archives", source: "temp" } }],
  });
  bot.questPlan(3082, {
    "19194": [{ farm: { item: 19194, monster: "Chaos Spider", map: "archives", source: "temp" } }],
  });
  bot.questPlan(3083, {
    "19196": [{ farm: { item: 19196, monster: "Chaos Rat", map: "archives", source: "temp" } }],
    "19195": [{ farm: { item: 19195, monster: "Chaos Spider", map: "archives", source: "temp" } }],
  });
  bot.questPlan(3084, {
    "19197": [{ farm: { item: 19197, monster: "Sludgelord", map: "archives", source: "temp" } }],
  });
  bot.questPlan(3094, {
    "19536": [{ farm: { item: 19536, monster: "Chaorrupted Prisoner", map: "armory", source: "temp" } }],
  });
  bot.questPlan(3095, {
    "19537": [{ farm: { item: 19537, monster: "Chaorrupted Prisoner", map: "armory", source: "temp" } }],
    "19538": [{ gather: { id: 1956, map: "armory" } }],
  });
  bot.questPlan(3096, {
    "19539": [{ farm: { item: 19539, monster: "Chaos Drifter", map: "armory", source: "temp" } }],
  });
  bot.questPlan(3089, {
    "19418": [{ farm: { item: 19418, monster: "Chaorrupted Prisoner", map: "armory", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(3090, {
    "19419": [{ farm: { item: 19419, monster: "Chaos Mage", map: "armory", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(3091, {
    "19420": [{ farm: { item: 19420, monster: "Chaos Mage", map: "armory", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(3092, {
    "19421": [{ gather: { id: 1957, map: "armory" } }],
  });
  bot.questPlan(3093, {
    "19422": [{ farm: { item: 19422, monster: "Chaos General", map: "armory", source: "temp" } }],
  });
  bot.questPlan(3120, {
    "20026": [{ farm: { item: 20026, monster: "Chaos Invader", map: "ceremony", source: "temp" } }],
  });
  // Eight invitations across three maps: gather each against the live quest.
  // Only while the quest is still open — a finished one refuses the accept and
  // eight map clicks then sit out their timeouts on a resumed run.
  if (!bot.quest(3121).done()) {
    bot.quest(3121).accept();
    bot.gatherState(2108, "yulgar", 1, 3121);
    bot.gatherState(2109, "yulgar", 1, 3121);
    bot.gatherState(2110, "yulgar", 1, 3121);
    bot.gatherState(2111, "archives", 1, 3121);
    bot.gatherState(2112, "swordhaven", 1, 3121);
    bot.gatherState(2113, "swordhaven", 1, 3121);
    bot.gatherState(2114, "swordhaven", 1, 3121);
    bot.gatherState(2115, "swordhaven", 1, 3121);
    bot.questPlan(3121, {});
  }
  bot.questPlan(3122, {
    "20035": [{ gather: { id: 2116, map: "swordhaven" } }],
  });
  bot.questPlan(3123, {
    "20037": [{ farm: { item: 20037, monster: "Living Fire", map: "mafic", source: "temp" } }],
  });
  bot.questPlan(3124, {
    "20038": [{ farm: { item: 20038, monster: "Chaos Invader", map: "ceremony", source: "temp" } }],
  });
  bot.questPlan(3125, {
    "20039": [{ gather: { id: 2118, map: "ceremony" } }],
  });
  bot.questPlan(3126, {
    "20040": [{ gather: { id: 2119, map: "ceremony" } }],
    "20041": [{ farm: { item: 20041, monster: "Chaos Invader", map: "ceremony", source: "temp" } }],
  });
  bot.questPlan(3127, {
    "20042": [{ farm: { item: 20042, monster: "Chaos Justicar", map: "ceremony", source: "temp" } }],
  });
  bot.questPlan(3133, {
    "20303": [{ gather: { id: 2127, map: "chaosaltar" } }],
  });
  bot.questPlan(3134, {
    "20304": [{ farm: { item: 20304, monster: "Princess Thrall", map: "chaosaltar", source: "temp" } }],
  });
  bot.questPlan(3158, {
    "20659": [{ farm: { item: 20659, monster: "Chaos Dragon", map: "castleroof", source: "temp" } }],
  });
  bot.questPlan(3159, {
    "20660": [{ gather: { id: 2158, map: "swordhavenfalls" } }],
  });
  bot.questPlan(3160, {
    "20661": [{ farm: { item: 20661, monster: "Chaos Lord Alteon", map: "swordhavenfalls", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Alteon complete");
} else {
  bot.notify("Chaos Saga - Alteon already complete");
}
