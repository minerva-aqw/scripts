/// name: Elegy of Madness - 01 Eridani
/// desc: Complete the Eridani chapter of the Elegy of Madness saga.

const LAST = 7779;

if (!bot.quest(LAST).done()) {
  // Skua joins the Garden before the first quest: the giver is there, not in
  // Eridani.
  bot.travel("garden");
  if (!bot.quest(7769).done()) bot.questPlan(7769, {
    "57308": [
      { farm: { item: 57308, monster: "Maggot-Like Creature", map: "eridani", source: "temp" } },
    ],
    "57309": [
      { gather: { id: 7783, map: "eridani", qty: 1 } },
    ],
  });

  if (!bot.quest(7770).done()) bot.questPlan(7770, {
    "57310": [
      { farm: { item: 57310, monster: "Maggot-Like Creature", map: "eridani", cell: "Enter", source: "temp" } },
    ],
  });

  if (!bot.quest(7771).done()) bot.questPlan(7771, {
    "57311": [
      { farm: { item: 57311, monster: "Rat-Like Creature", map: "eridani", cell: "r10", source: "temp" } },
    ],
  });

  if (!bot.quest(7772).done()) bot.questPlan(7772, {
    "57312": [
      { farm: { item: 57312, monster: "Bat-Like Creature", map: "eridani", cell: "r10", source: "temp" } },
    ],
  });

  if (!bot.quest(7773).done()) bot.questPlan(7773, {
    "57313": [
      { farm: { item: 57313, monster: "Wolf-Like Creature", map: "eridani", source: "temp" } },
    ],
  });

  if (!bot.quest(7774).done()) bot.questPlan(7774, {
    "57314": [
      { farm: { item: 57314, monster: "Rat-Like Creature", map: "eridani", source: "temp" } },
    ],
    "57315": [
      { gather: { id: 7784, map: "eridani", qty: 1 } },
    ],
    "57326": [
      { farm: { item: 57326, monster: "Bat-Like Creature", map: "eridani", source: "temp" } },
    ],
    "57327": [
      { farm: { item: 57327, monster: "Maggot-Like Creature", map: "eridani", source: "temp" } },
    ],
  });

  if (!bot.quest(7775).done()) bot.questPlan(7775, {
    "57316": [
      { farm: { item: 57316, monster: "Wolf-Like Creature", map: "eridani", source: "temp" } },
    ],
    "57317": [
      { gather: { id: 7785, map: "eridani", qty: 1 } },
    ],
  });

  if (!bot.quest(7776).done()) bot.questPlan(7776, {
    "57318": [
      { farm: { item: 57318, monster: "Creature 15", map: "eridani", source: "temp" } },
    ],
    "57319": [
      { farm: { item: 57319, monster: "Creature 16", map: "eridani", source: "temp" } },
    ],
    "57320": [
      { farm: { item: 57320, monster: "Creature 34", map: "eridani", source: "temp" } },
    ],
  });

  if (!bot.quest(7777).done()) bot.questPlan(7777, {
    "57321": [
      { farm: { item: 57321, monster: "Creature 30", map: "eridani", source: "temp" } },
    ],
    "57322": [
      { farm: { item: 57322, monster: "Creature 31", map: "eridani", source: "temp" } },
    ],
  });

  if (!bot.quest(7778).done()) bot.questPlan(7778, {
    "57324": [
      { gather: { id: 7786, map: "eridani", qty: 1 } },
    ],
    "57323": [
      { farm: { item: 57323, monster: "Door", map: "eridani", source: "temp" } },
    ],
  });

  if (!bot.quest(7779).done()) bot.questPlan(7779, {
    "57325": [
      { farm: { item: 57325, monster: "Creature 6", map: "eridani", timeout: 1800, source: "temp" } },
    ],
  });
}
