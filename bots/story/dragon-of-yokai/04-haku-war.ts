/// name: Haku War
/// desc: Complete the Haku War chapter of the Dragons of Yokai saga.

const MAP = "hakuwar";
const DARK_ZMEY = "Dark Zmey";
const KITSUNE = "Kitsune Spy";
const ONI = "Mountain Oni";
const WARRIOR = "Zmey Warrior";
const ZAKH = "Zakhvatchik";

if (!bot.quest(9607).done()) {

  if (!bot.quest(9601).done()) bot.questPlan(9601,
    {
      "84069": [{ farm: { item: 84069, monster: DARK_ZMEY, map: MAP, source: "temp" } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(9603).done()) bot.questPlan(9603, {
    "84071": [{ farm: { item: 84071, monster: KITSUNE, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9604).done()) bot.questPlan(9604, {
    "84072": [{ farm: { item: 84072, monster: DARK_ZMEY, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9605).done()) bot.questPlan(9605, {
    "84073": [{ farm: { item: 84073, monster: ONI, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9606).done()) bot.questPlan(9606, {
    "84074": [{ farm: { item: 84074, monster: WARRIOR, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9607).done()) bot.questPlan(9607, {
    "84075": [{ farm: { item: 84075, monster: ZAKH, map: MAP, source: "temp" } }],
  });
}
