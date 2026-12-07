/// name: Elegy of Madness - 02 Astravia
/// desc: Complete the Astravia chapter of the Elegy of Madness saga.

const LAST = 8000;

// Each chapter opens on the room the previous one unlocks, so a run
// started out of order stops naming the file it needs.
if (!bot.quest(7779).done()) {
  stopRun("elegy of madness: run bots/story/elegy-of-madness/01-eridani.ts first");
}

if (!bot.quest(LAST).done()) {
  if (!bot.quest(7993).done()) bot.questPlan(7993, {
    "60187": [
      { farm: { item: 60187, monster: "Monstrous Dove", map: "astravia", source: "temp" } },
    ],
  });

  if (!bot.quest(7994).done()) bot.questPlan(7994, {
    "60188": [
      { farm: { item: 60188, monster: "Drago's Spy", map: "astravia", source: "temp" } },
    ],
  });

  // The three whispers are one map item each, and which item grants which is
  // not the order the reference lists them in: read live, 8264 grants 60189,
  // 8265 grants 60199 and 8266 grants 60200.
  if (!bot.quest(7995).done()) bot.questPlan(7995, {
    "60189": [
      { gather: { id: 8264, map: "astravia", qty: 1 } },
    ],
    "60199": [
      { gather: { id: 8265, map: "astravia", qty: 1 } },
    ],
    "60200": [
      { gather: { id: 8266, map: "astravia", qty: 1 } },
    ],
    "60190": [
      { farm: { item: 60190, monster: "Astravian Mercenary", map: "astravia", source: "temp" } },
    ],
  });

  if (!bot.quest(7996).done()) bot.questPlan(7996, {
    "60191": [
      { farm: { item: 60191, monster: "Creature 27", map: "astravia", cell: "r6", source: "temp" } },
    ],
  });

  if (!bot.quest(7997).done()) bot.questPlan(7997, {
    "60192": [
      { farm: { item: 60192, monster: "Creature 28", map: "astravia", source: "temp" } },
    ],
  });

  if (!bot.quest(7998).done()) bot.questPlan(7998, {
    "60193": [
      { farm: { item: 60193, monster: "Ti", map: "astravia", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(7999).done()) bot.questPlan(7999, {
    "60194": [
      { farm: { item: 60194, monster: "Creature 27", map: "astravia", source: "temp" } },
    ],
  });

  if (!bot.quest(8000).done()) bot.questPlan(8000, {
    "60195": [
      { farm: { item: 60195, monster: "The Moon", map: "astravia", timeout: 1800, source: "temp" } },
    ],
  });
}
