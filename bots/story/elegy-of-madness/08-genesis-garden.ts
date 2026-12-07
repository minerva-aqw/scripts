/// name: Elegy of Madness - 08 Genesis Garden
/// desc: Complete the Genesis Garden chapter of the Elegy of Madness saga.

const LAST = 8687;

// Each chapter opens on the room the previous one unlocks, so a run
// started out of order stops naming the file it needs.
if (!bot.quest(8640).done()) {
  stopRun("elegy of madness: run bots/story/elegy-of-madness/07-first-observatory.ts first");
}

if (!bot.quest(LAST).done()) {
  if (!bot.quest(8678).done()) bot.questPlan(8678, {
    "70394": [
      { gather: { id: 10196, map: "genesisgarden", qty: 6 } },
    ],
  });

  if (!bot.quest(8679).done()) bot.questPlan(8679, {
    "70395": [
      { farm: { item: 70395, monster: "Drago's Soldier", map: "genesisgarden", source: "temp" } },
    ],
  });

  if (!bot.quest(8680).done()) bot.questPlan(8680, {
    "70396": [
      { gather: { id: 10197, map: "genesisgarden", qty: 1 } },
    ],
    "70397": [
      { gather: { id: 10198, map: "genesisgarden", qty: 1 } },
    ],
    "70398": [
      { gather: { id: 10199, map: "genesisgarden", qty: 1 } },
    ],
  });

  if (!bot.quest(8681).done()) bot.questPlan(8681, {
    "70399": [
      { farm: { item: 70399, monster: "Drago's Soldier", map: "genesisgarden", source: "temp" } },
    ],
  });

  if (!bot.quest(8682).done()) bot.questPlan(8682, {
    "70400": [
      { gather: { id: 10200, map: "genesisgarden", qty: 1 } },
    ],
    "70401": [
      { gather: { id: 10201, map: "genesisgarden", qty: 1 } },
    ],
  });

  if (!bot.quest(8683).done()) bot.questPlan(8683, {
    "70402": [
      { gather: { id: 10202, map: "genesisgarden", qty: 5 } },
    ],
  });

  if (!bot.quest(8684).done()) bot.questPlan(8684, {
    "70404": [
      { farm: { item: 70404, monster: "Ancient Creature", map: "genesisgarden", source: "temp" } },
    ],
    "70403": [
      { farm: { item: 70403, monster: "Plant Beast", map: "genesisgarden", source: "temp" } },
    ],
  });

  if (!bot.quest(8685).done()) bot.questPlan(8685, {
    "70405": [
      { farm: { item: 70405, monster: "Ancient Turret", map: "genesisgarden", source: "temp" } },
    ],
    "70406": [
      { gather: { id: 10203, map: "genesisgarden", qty: 1 } },
    ],
  });

  if (!bot.quest(8686).done()) bot.questPlan(8686, {
    "70407": [
      { farm: { item: 70407, monster: "Undead Humanoid", map: "genesisgarden", source: "temp" } },
    ],
  });

  if (!bot.quest(8687).done()) bot.questPlan(8687, {
    "70408": [
      { farm: { item: 70408, monster: "Ancient Mecha", map: "genesisgarden", timeout: 1800, source: "temp" } },
    ],
  });
}
