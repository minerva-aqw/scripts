/// name: Mad Scientists Lab
/// desc: Complete the Mad Scientist's Lab chapter, the last part of the Doomwood saga.

const LAB = "lab";
const MOUNTAIN = "mountain";
const LAST = 1169;

if (!bot.quest(LAST).done()) {

  bot.questPlan(1155, {
    "8615": [{ gather: { id: 488, map: LAB } }],
  });

  bot.questPlan(1156, {
    "8616": [{ farm: { item: 8616, monster: "Ant Giant", map: LAB, source: "temp", pickup: 8616 } }],
  });

  bot.questPlan(1157, {
    "8617": [{ farm: { item: 8617, monster: "Ant Giant", map: LAB, source: "temp", pickup: 8617 } }],
    "8618": [{ gather: { id: 489, map: LAB } }],
  });

  bot.questPlan(1158, {
    "8619": [{ farm: { item: 8619, monster: "Ant Giant", map: LAB, source: "temp", pickup: 8619 } }],
  });

  bot.questPlan(1159, {
    "8620": [{ farm: { item: 8620, monster: "Ant Giant", map: LAB, source: "temp", pickup: 8620 } }],
  });

  bot.questPlan(1160, {
    "8621": [{ gather: { id: 490, map: LAB } }],
  });

  bot.questPlan(1161, {
    "8622": [{ gather: { id: 491, map: LAB } }],
    "8623": [{ farm: { item: 8623, monster: "Giant Scorpion", map: LAB, source: "temp", pickup: 8623 } }],
  });

  bot.questPlan(1162, {
    "8624": [{ farm: { item: 8624, monster: "Ant Giant", map: LAB, source: "temp", pickup: 8624 } }],
  });

  bot.questPlan(1163, {
    "8625": [{ gather: { id: 492, map: LAB } }],
  });

  bot.questPlan(1164, {
    "8626": [{ gather: { id: 493, map: MOUNTAIN } }],
  });

  bot.questPlan(1169, {
    "8627": [{ gather: { id: 494, map: MOUNTAIN } }],
  });

  bot.notify("Mad Scientists Lab complete");
}
