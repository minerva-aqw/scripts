/// name: Elegy of Madness - 04 Astravia Judgement
/// desc: Complete the Astravia Judgement chapter of the Elegy of Madness saga.

const LAST = 8395;

// Each chapter opens on the room the previous one unlocks, so a run
// started out of order stops naming the file it needs.
if (!bot.quest(8256).done()) {
  stopRun("elegy of madness: run bots/story/elegy-of-madness/03-astravia-castle.ts first");
}

if (!bot.quest(LAST).done()) {
  if (!bot.quest(8386).done()) bot.questPlan(8386, {
    "65357": [
      { gather: { id: 9275, map: "astraviajudge", qty: 6 } },
    ],
  });

  if (!bot.quest(8387).done()) bot.questPlan(8387, {
    "65358": [
      { farm: { item: 65358, monster: "Hand", map: "astraviajudge", source: "temp" } },
    ],
  });

  if (!bot.quest(8388).done()) bot.questPlan(8388, {
    "65359": [
      { farm: { item: 65359, monster: "Trumpeter", map: "astraviajudge", source: "temp" } },
    ],
  });

  if (!bot.quest(8389).done()) bot.questPlan(8389, {
    "65360": [
      { farm: { item: 65360, monster: "Juror", map: "astraviajudge", cell: "r4", source: "temp" } },
    ],
  });

  if (!bot.quest(8390).done()) bot.questPlan(8390, {
    "65362": [
      { gather: { id: 9276, map: "astraviajudge", qty: 1 } },
    ],
    "65361": [
      { farm: { item: 65361, monster: "Trumpeter", map: "astraviajudge", source: "temp" } },
    ],
  });

  if (!bot.quest(8391).done()) bot.questPlan(8391, {
    "65363": [
      { gather: { id: 9277, map: "astraviajudge", qty: 8 } },
    ],
    "65364": [
      { farm: { item: 65364, monster: "Hand", map: "astraviajudge", source: "temp" } },
    ],
  });

  if (!bot.quest(8392).done()) bot.questPlan(8392, {
    "65365": [
      { farm: { item: 65365, monster: "Trumpeter", map: "astraviajudge", source: "temp" } },
    ],
  });

  if (!bot.quest(8393).done()) bot.questPlan(8393, {
    "65366": [
      { farm: { item: 65366, monster: "Juror", map: "astraviajudge", cell: "r4", source: "temp" } },
    ],
  });

  if (!bot.quest(8394).done()) bot.questPlan(8394, {
    "65368": [
      { gather: { id: 9278, map: "astraviajudge", qty: 1 } },
    ],
    "65367": [
      { farm: { item: 65367, monster: "Shades", map: "astraviajudge", source: "temp" } },
    ],
  });

  if (!bot.quest(8395).done()) bot.questPlan(8395, {
    "65369": [
      { farm: { item: 65369, monster: "La", map: "astraviajudge", timeout: 1800, source: "temp" } },
    ],
  });
}
