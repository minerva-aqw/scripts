/// name: Elegy of Madness - 03 Astravia Castle
/// desc: Complete the Astravia Castle chapter of the Elegy of Madness saga.

const LAST = 8256;

// Each chapter opens on the room the previous one unlocks, so a run
// started out of order stops naming the file it needs.
if (!bot.quest(8000).done()) {
  stopRun("elegy of madness: run bots/story/elegy-of-madness/02-astravia.ts first");
}

if (!bot.quest(LAST).done()) {
  if (!bot.quest(8247).done()) bot.questPlan(8247, {
    "63014": [
      { farm: { item: 63014, monster: "*", map: "astraviacastle", cell: "r3", source: "temp" } },
    ],
  });

  if (!bot.quest(8248).done()) bot.questPlan(8248, {
    "63016": [
      { farm: { item: 63016, monster: "*", map: "astraviacastle", cell: "r3", source: "temp" } },
    ],
    "63015": [
      { gather: { id: 8891, map: "astraviacastle", qty: 6 } },
    ],
  });

  if (!bot.quest(8249).done()) bot.questPlan(8249, {
    "63017": [
      { gather: { id: 8892, map: "astraviacastle", qty: 6 } },
    ],
    "63018": [
      { farm: { item: 63018, monster: "Creature 20", map: "astraviacastle", source: "temp" } },
    ],
  });

  if (!bot.quest(8250).done()) bot.questPlan(8250, {
    "63020": [
      { farm: { item: 63020, monster: "*", map: "astraviacastle", cell: "r3", source: "temp" } },
    ],
    "63019": [
      { gather: { id: 8893, map: "astraviacastle", qty: 1 } },
    ],
  });

  if (!bot.quest(8251).done()) bot.questPlan(8251, {
    "63021": [
      { farm: { item: 63021, monster: "*", map: "astraviacastle", cell: "r3", source: "temp" } },
    ],
    "63022": [
      { gather: { id: 8894, map: "astraviacastle", qty: 1 } },
    ],
  });

  if (!bot.quest(8252).done()) bot.questPlan(8252, {
    "63023": [
      { farm: { item: 63023, monster: "Creature 20", map: "astraviacastle", source: "temp" } },
    ],
  });

  if (!bot.quest(8253).done()) bot.questPlan(8253, {
    "63024": [
      { farm: { item: 63024, monster: "Astravian Royal Guard", map: "astraviacastle", source: "temp" } },
    ],
  });

  if (!bot.quest(8254).done()) bot.questPlan(8254, {
    "63025": [
      { gather: { id: 8895, map: "astraviacastle", qty: 3 } },
    ],
    "63026": [
      { farm: { item: 63026, monster: "Storage Spider", map: "astraviacastle", source: "temp" } },
    ],
  });

  if (!bot.quest(8255).done()) bot.questPlan(8255, {
    "63027": [
      { gather: { id: 8896, map: "astraviacastle", qty: 1 } },
    ],
  });

  if (!bot.quest(8256).done()) bot.questPlan(8256, {
    "63028": [
      { farm: { item: 63028, monster: "The Sun", map: "astraviacastle", timeout: 1800, source: "temp" } },
    ],
  });
}
