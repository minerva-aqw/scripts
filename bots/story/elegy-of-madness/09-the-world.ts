/// name: Elegy of Madness - 09 The World
/// desc: Complete The World, the final chapter of the Elegy of Madness saga.

const LAST = 8733;

// Each chapter opens on the room the previous one unlocks, so a run
// started out of order stops naming the file it needs.
if (!bot.quest(8687).done()) {
  stopRun("elegy of madness: run bots/story/elegy-of-madness/08-genesis-garden.ts first");
}

if (!bot.quest(LAST).done()) {
  if (!bot.quest(8723).done()) bot.questPlan(8723, {
    "70946": [
      { gather: { id: 10289, map: "theworld", qty: 1 } },
    ],
  });

  if (!bot.quest(8724).done()) bot.questPlan(8724, {
    "70947": [
      { farm: { item: 70947, monster: "Nothingness", map: "theworld", source: "temp" } },
    ],
  });

  if (!bot.quest(8725).done()) bot.questPlan(8725, {
    "70948": [
      { farm: { item: 70948, monster: "Re", map: "theworld", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(8726).done()) bot.questPlan(8726, {
    "70949": [
      { farm: { item: 70949, monster: "Fa", map: "theworld", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(8727).done()) bot.questPlan(8727, {
    "70950": [
      { farm: { item: 70950, monster: "Ti", map: "theworld", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(8728).done()) bot.questPlan(8728, {
    "70951": [
      { farm: { item: 70951, monster: "So", map: "theworld", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(8729).done()) bot.questPlan(8729, {
    "70952": [
      { farm: { item: 70952, monster: "Nothingness", map: "theworld", source: "temp" } },
    ],
  });

  if (!bot.quest(8730).done()) bot.questPlan(8730, {
    "70953": [
      { farm: { item: 70953, monster: "So", map: "theworld", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(8731).done()) bot.questPlan(8731, {
    "70954": [
      { farm: { item: 70954, monster: "So", map: "theworld", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(8732).done()) bot.questPlan(8732, {
    "70955": [
      { farm: { item: 70955, monster: "Darkon", map: "theworld", timeout: 1800, source: "temp" } },
    ],
  });

  if (!bot.quest(8733).done()) bot.questPlan(8733, {
    "70956": [
      { farm: { item: 70956, monster: "Encore Darkon", map: "theworld", timeout: 1800, source: "temp" } },
    ],
  });
}
