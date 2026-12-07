/// name: Elegy of Madness - 07 First Observatory
/// desc: Complete the First Observatory chapter of the Elegy of Madness saga.

const LAST = 8640;

// Each chapter opens on the room the previous one unlocks, so a run
// started out of order stops naming the file it needs.
if (!bot.quest(8601).done()) {
  stopRun("elegy of madness: run bots/story/elegy-of-madness/06-astravia-past.ts first");
}

if (!bot.quest(LAST).done()) {
  if (!bot.quest(8630).done()) bot.questPlan(8630, {
    "69738": [
      { gather: { id: 10083, map: "firstobservatory", qty: 1 } },
    ],
  });

  if (!bot.quest(8631).done()) bot.questPlan(8631, {
    "69739": [
      { farm: { item: 69739, monster: "Astra Scorpio", map: "firstobservatory", source: "temp" } },
    ],
  });

  if (!bot.quest(8632).done()) bot.questPlan(8632, {
    "69740": [
      { farm: { item: 69740, monster: "Astra Leo", map: "firstobservatory", source: "temp" } },
    ],
  });

  if (!bot.quest(8633).done()) bot.questPlan(8633, {
    "69741": [
      { gather: { id: 10084, map: "firstobservatory", qty: 1 } },
    ],
    "69742": [
      { farm: { item: 69742, monster: "Ancient Turret", map: "firstobservatory", source: "temp" } },
    ],
  });

  if (!bot.quest(8634).done()) bot.questPlan(8634, {
    "69743": [
      { gather: { id: 10085, map: "firstobservatory", qty: 1 } },
    ],
  });

  if (!bot.quest(8635).done()) bot.questPlan(8635, {
    "69744": [
      { farm: { item: 69744, monster: "Ancient Creature", map: "firstobservatory", source: "temp" } },
    ],
  });

  if (!bot.quest(8636).done()) bot.questPlan(8636, {
    "69745": [
      { gather: { id: 10086, map: "firstobservatory", qty: 1 } },
    ],
    "69746": [
      { gather: { id: 10087, map: "firstobservatory", qty: 1 } },
    ],
  });

  if (!bot.quest(8637).done()) bot.questPlan(8637, {
    "69755": [
      { farm: { item: 69755, monster: "Ancient Turret", map: "firstobservatory", source: "temp" } },
    ],
    "69747": [
      { farm: { item: 69747, monster: "Ancient Creature", map: "firstobservatory", source: "temp" } },
    ],
  });

  if (!bot.quest(8638).done()) bot.questPlan(8638, {
    "69748": [
      { gather: { id: 10088, map: "firstobservatory", qty: 1 } },
    ],
    "69749": [
      { gather: { id: 10089, map: "firstobservatory", qty: 1 } },
    ],
  });

  if (!bot.quest(8639).done()) bot.questPlan(8639, {
    "69756": [
      { gather: { id: 10090, map: "firstobservatory", qty: 1 } },
    ],
  });

  if (!bot.quest(8640).done()) bot.questPlan(8640, {
    "69750": [
      { farm: { item: 69750, monster: "Empress' Finger", map: "firstobservatory", timeout: 1800, source: "temp" } },
    ],
  });
}
