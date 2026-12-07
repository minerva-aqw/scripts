/// name: Elegy of Madness - 05 Eridani Past
/// desc: Complete the Eridani Past chapter of the Elegy of Madness saga.

const LAST = 8530;

// Each chapter opens on the room the previous one unlocks, so a run
// started out of order stops naming the file it needs.
if (!bot.quest(8395).done()) {
  stopRun("elegy of madness: run bots/story/elegy-of-madness/04-astravia-judgement.ts first");
}

if (!bot.quest(LAST).done()) {
  if (!bot.quest(8521).done()) bot.questPlan(8521, {
    "68187": [
      { gather: { id: 9681, map: "eridanipast", qty: 1 } },
    ],
  });

  if (!bot.quest(8522).done()) bot.questPlan(8522, {
    "68188": [
      { farm: { item: 68188, monster: "Bandit", map: "eridanipast", source: "temp" } },
    ],
    "68189": [
      { farm: { item: 68189, monster: "Dog", map: "eridanipast", source: "temp" } },
    ],
  });

  if (!bot.quest(8523).done()) bot.questPlan(8523, {
    "68190": [
      { gather: { id: 9676, map: "eridanipast", qty: 8 } },
    ],
  });

  if (!bot.quest(8524).done()) bot.questPlan(8524, {
    "68191": [
      { farm: { item: 68191, monster: "Bandit", map: "eridanipast", source: "temp" } },
    ],
  });

  if (!bot.quest(8525).done()) bot.questPlan(8525, {
    "68192": [
      { farm: { item: 68192, monster: "Bat", map: "eridanipast", source: "temp" } },
    ],
    "68193": [
      { gather: { id: 9677, map: "eridanipast", qty: 1 } },
    ],
  });

  if (!bot.quest(8526).done()) bot.questPlan(8526, {
    "68194": [
      { gather: { id: 9678, map: "eridanipast", qty: 1 } },
    ],
    "68195": [
      { gather: { id: 9679, map: "eridanipast", qty: 1 } },
    ],
  });

  if (!bot.quest(8527).done()) bot.questPlan(8527, {
    "68196": [
      { farm: { item: 68196, monster: "Bat", map: "eridanipast", source: "temp" } },
    ],
    "68197": [
      { farm: { item: 68197, monster: "Dog", map: "eridanipast", source: "temp" } },
    ],
  });

  if (!bot.quest(8528).done()) bot.questPlan(8528, {
    "68198": [
      { farm: { item: 68198, monster: "Bandit", map: "eridanipast", source: "temp" } },
    ],
  });

  if (!bot.quest(8529).done()) bot.questPlan(8529, {
    "68199": [
      // One fixed spawn: the id pins it and `*` stands in for a
      // monster name that exists nowhere in the data.
      { farm: { item: 68199, monster: "*", id: 18, map: "eridanipast", source: "temp" } },
    ],
  });

  if (!bot.quest(8530).done()) bot.questPlan(8530, {
    "68200": [
      { gather: { id: 9680, map: "eridanipast", qty: 1 } },
    ],
    "68201": [
      { farm: { item: 68201, monster: "Bandit", map: "eridanipast", source: "temp" } },
    ],
  });
}
