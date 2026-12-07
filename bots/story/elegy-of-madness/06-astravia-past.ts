/// name: Elegy of Madness - 06 Astravia Past
/// desc: Complete the Astravia Past chapter of the Elegy of Madness saga.

const LAST = 8601;

// Each chapter opens on the room the previous one unlocks, so a run
// started out of order stops naming the file it needs.
if (!bot.quest(8530).done()) {
  stopRun("elegy of madness: run bots/story/elegy-of-madness/05-eridani-past.ts first");
}

if (!bot.quest(LAST).done()) {
  if (!bot.quest(8592).done()) bot.questPlan(8592, {
    "69228": [
      { gather: { id: 10017, map: "astraviapast", qty: 1 } },
    ],
    "69229": [
      { gather: { id: 10018, map: "astraviapast", qty: 1 } },
    ],
  });

  if (!bot.quest(8593).done()) bot.questPlan(8593, {
    "69230": [
      { farm: { item: 69230, monster: "Astravian Soldier", map: "astraviapast", source: "temp" } },
    ],
  });

  if (!bot.quest(8594).done()) bot.questPlan(8594, {
    "69231": [
      { gather: { id: 10019, map: "astraviapast", qty: 7 } },
    ],
  });

  if (!bot.quest(8595).done()) bot.questPlan(8595, {
    "69232": [
      { farm: { item: 69232, monster: "Panicked Citizen", map: "astraviapast", source: "temp" } },
    ],
  });

  if (!bot.quest(8596).done()) bot.questPlan(8596, {
    "69233": [
      { gather: { id: 10020, map: "astraviapast", qty: 1 } },
    ],
    "69234": [
      { farm: { item: 69234, monster: "Astravian Soldier", map: "astraviapast", source: "temp" } },
    ],
  });

  if (!bot.quest(8597).done()) bot.questPlan(8597, {
    "69235": [
      { farm: { item: 69235, monster: "Regulus", map: "astraviapast", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(8598).done()) bot.questPlan(8598, {
    "69236": [
      { farm: { item: 69236, monster: "Titania", map: "astraviapast", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(8599).done()) bot.questPlan(8599, {
    "69237": [
      { farm: { item: 69237, monster: "Aurola", map: "astraviapast", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(8600).done()) bot.questPlan(8600, {
    "69238": [
      { gather: { id: 10021, map: "astraviapast", qty: 1 } },
    ],
  });

  if (!bot.quest(8601).done()) bot.questPlan(8601, {
    "69239": [
      { farm: { item: 69239, monster: "Forsaken Husk", map: "astraviapast", timeout: 1800, source: "temp" } },
    ],
  });
}
