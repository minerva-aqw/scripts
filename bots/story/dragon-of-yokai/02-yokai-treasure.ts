/// name: Yokai Treasure
/// desc: Complete the Yokai Treasure chapter of the Dragons of Yokai saga.

const MAP = "yokaitreasure";
const NEEDLE = "Needle Mouth";
const QUICKSILVER = "Quicksilver";
const WARRIOR = "Imperial Warrior";
const ZHENG = "Admiral Zheng";

if (!bot.quest(9405).done()) {

  if (!bot.quest(9396).done()) bot.questPlan(9396, {
    "80274": [{ gather: { id: 12162, map: MAP } }],
    "80275": [{ gather: { id: 12163, map: MAP } }],
    "80276": [{ gather: { id: 12164, map: MAP } }],
  });

  if (!bot.quest(9397).done()) bot.questPlan(9397, {
    "80277": [{ farm: { item: 80277, monster: NEEDLE, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9398).done()) bot.questPlan(9398, {
    "80278": [{ farm: { item: 80278, monster: QUICKSILVER, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9399).done()) bot.questPlan(9399, {
    "80280": [{ gather: { id: 12166, map: MAP } }],
    "80279": [{ gather: { id: 12165, map: MAP } }],
  });

  if (!bot.quest(9400).done()) bot.questPlan(9400, {
    "80281": [{ farm: { item: 80281, monster: WARRIOR, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9401).done()) bot.questPlan(9401, {
    "80282": [{ farm: { item: 80282, monster: NEEDLE, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9402).done()) bot.questPlan(9402, {
    "80283": [{ farm: { item: 80283, monster: WARRIOR, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9403).done()) bot.questPlan(9403, {
    "80284": [{ gather: { id: 12167, map: MAP, qty: 4 } }],
  });

  if (!bot.quest(9404).done()) bot.questPlan(9404, {
    "80285": [{ farm: { item: 80285, monster: NEEDLE, map: MAP, source: "temp" } }],
    "80286": [{ farm: { item: 80286, monster: WARRIOR, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9405).done()) bot.questPlan(9405, {
    "80287": [{ farm: { item: 80287, monster: ZHENG, map: MAP, source: "temp" } }],
  });
}
