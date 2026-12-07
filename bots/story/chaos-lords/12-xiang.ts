/// name: Chaos Saga - Xiang
/// desc: Complete the Xiang chapter of the Chaos Saga.

const LAST = 3189;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(2909).done()) bot.questPlan(2909, {
    "17375": [{ gather: { id: 1779, map: "battleoff" } }],
  });
  if (!bot.quest(2910).done()) bot.questPlan(2910, {
    "17376": [{ gather: { id: 1780, map: "battleoff" } }],
  });
  if (!bot.quest(2911).done()) bot.questPlan(2911, {
    "17377": [{ farm: { item: 17377, monster: "Evil Moglin", map: "battleoff", source: "temp" } }],
  });
  if (!bot.quest(2912).done()) bot.questPlan(2912, {
    "17378": [{ farm: { item: 17378, monster: "Evil Moglin", map: "battleoff", source: "temp" } }],
  });
  if (!bot.quest(2913).done()) bot.questPlan(2913, {
    "17379": [{ farm: { item: 17379, monster: "Undead Minion", map: "brightfall", source: "temp" } }],
  });
  if (!bot.quest(2914).done()) bot.questPlan(2914, {
    "17380": [{ farm: { item: 17380, monster: "Undead Mage", map: "brightfall", source: "temp" } }],
  });
  if (!bot.quest(2915).done()) bot.questPlan(2915, {
    "17381": [{ gather: { id: 1781, map: "brightfall" } }],
  });
  if (!bot.quest(2916).done()) bot.questPlan(2916, {
    "17382": [{ gather: { id: 1782, map: "brightfall" } }],
  });
  if (!bot.quest(2917).done()) bot.questPlan(2917, {
    "17383": [{ farm: { item: 17383, monster: "Painadin Overlord", map: "brightfall", source: "temp" } }],
  });
  bot.travel("overworld");
  bot.quest(2918).accept();
  bot.quest(2918).turnIn();
  if (!bot.quest(2919).done()) bot.questPlan(2919, {
    "17459": [{ farm: { item: 17459, monster: "Undead Minion", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(2920).done()) bot.questPlan(2920, {
    "17460": [{ farm: { item: 17460, monster: "Undead Minion", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(2921).done()) bot.questPlan(2921, {
    "17461": [{ farm: { item: 17461, monster: "Undead Minion", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(2922).done()) bot.questPlan(2922, {
    "17462": [{ farm: { item: 17462, monster: "Undead Mage", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(2923).done()) bot.questPlan(2923, {
    "17463": [{ gather: { id: 1800, map: "overworld" } }],
  });
  if (!bot.quest(2924).done()) bot.questPlan(2924, {
    "17464": [{ farm: { item: 17464, monster: "Undead Bruiser", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(2925).done()) bot.questPlan(2925, {
    "17465": [{ farm: { item: 17465, monster: "Undead Bruiser", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(2926).done()) bot.questPlan(2926, {
    "17466": [{ farm: { item: 17466, monster: "Undead Minion", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(2927).done()) bot.questPlan(2927, {
    "17467": [{ gather: { id: 1801, map: "overworld" } }],
  });
  if (!bot.quest(2928).done()) bot.questPlan(2928, {
    "17468": [{ farm: { item: 17468, monster: "Undead Minion", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(2929).done()) bot.questPlan(2929, {
    "17469": [{ farm: { item: 17469, monster: "Undead Minion", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(2930).done()) bot.questPlan(2930, {
    "17470": [{ farm: { item: 17470, monster: "Undead Minion", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(2931).done()) bot.questPlan(2931, {
    "17471": [{ gather: { id: 1802, map: "overworld" } }],
  });
  if (!bot.quest(2932).done()) bot.questPlan(2932, {
    "17472": [{ farm: { item: 17472, monster: "Undead Artix", map: "overworld", source: "temp" } }],
  });
  if (!bot.quest(3166).done()) bot.questPlan(3166, {
    "20800": [{ farm: { item: 20800, monster: "Fire Leech", map: "reddeath", source: "temp" } }],
  });
  if (!bot.quest(3167).done()) bot.questPlan(3167, {
    "20801": [{ farm: { item: 20801, monster: "RedDeath Moglin", map: "reddeath", source: "temp" } }],
    "20802": [{ gather: { id: 2178, map: "reddeath" } }],
    "20803": [{ gather: { id: 2179, map: "reddeath" } }],
  });
  if (!bot.quest(3168).done()) bot.questPlan(3168, {
    "20804": [{ gather: { id: 2180, map: "reddeath" } }],
  });
  if (!bot.quest(3169).done()) bot.questPlan(3169, {
    "20805": [{ farm: { item: 20805, monster: "Fire Leech", map: "reddeath", source: "temp" } }],
  });
  if (!bot.quest(3170).done()) bot.questPlan(3170, {
    "20806": [{ farm: { item: 20806, monster: "Grim Widow", map: "reddeath", source: "temp" } }],
  });
  if (!bot.quest(3171).done()) bot.questPlan(3171, {
    "20807": [{ farm: { item: 20807, monster: "Swamp Wraith", map: "reddeath", source: "temp" } }],
  });
  if (!bot.quest(3172).done()) bot.questPlan(3172, {
    "20808": [{ farm: { item: 20808, monster: "Swamp Wraith", map: "reddeath", source: "temp" } }],
  });
  if (!bot.quest(3183).done()) bot.questPlan(3183, {
    "20886": [{ gather: { id: 2203, map: "battleontown" } }],
  });
  if (!bot.quest(3184).done()) bot.questPlan(3184, {
    "20887": [{ farm: { item: 20887, monster: "Shard Spinner", map: "earthstorm", source: "temp" } }],
  }, { choice: 0 });
  if (!bot.quest(3185).done()) bot.questPlan(3185, {
    "20888": [{ farm: { item: 20888, monster: "Chaotic Horcboar", map: "bloodtuskwar", source: "temp" } }],
  }, { choice: 0 });
  if (!bot.quest(3186).done()) bot.questPlan(3186, {
    "20889": [{ farm: { item: 20889, monster: "Chaos Tigriff", map: "bloodtuskwar", source: "temp" } }],
  }, { choice: 0 });
  if (!bot.quest(3187).done()) bot.questPlan(3187, {}, { choice: 0 });
  bot.sellItemState("Shriekward Potion");
  bot.quest(3188).accept();
  bot.travel("mirrorportal");
  bot.buyItemState(774, "Shriekward Potion", 99);
  if (!bot.quest(3188).done()) bot.questPlan(3188, {
    "20893": [{ farm: { item: 20893, monster: "Chaos Harpy", map: "mirrorportal", cell: "r3", source: "temp" } }],
  });
  bot.sellItemState("Shriekward Potion");
  if (!bot.quest(3189).done()) bot.questPlan(3189, {
    "20894": [{ farm: { item: 20894, monster: "Chaos Lord Xiang", map: "mirrorportal", cell: "r4", pad: "Right", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Xiang complete");
} else {
  bot.notify("Chaos Saga - Xiang already complete");
}
