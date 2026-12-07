/// name: Yulgar Aria
/// desc: Complete the Yulgar Aria chapter of the Age of Ruin saga.

const MAP = "twilightzone";
const SUN = "sunlightzone";
const LAST = 9274;

if (!bot.quest(LAST).done()) {

  if (!bot.quest(9270).done()) bot.questPlan(
    9270,
    {
      "78261": [
        { farm: { item: 78261, monster: "Polymelia Lamprey", map: MAP, source: "temp" } },
      ],
    },
    { choice: 0 }
  );

  if (!bot.quest(9271).done()) bot.questPlan(
    9271,
    {
      "78262": [
        { farm: { item: 78262, monster: "Blighted Water", map: SUN, source: "temp" } },
      ],
    },
    { choice: 0 }
  );

  if (!bot.quest(9272).done()) bot.questPlan(
    9272,
    {
      "78264": [
        { farm: { item: 78264, monster: "Infernal Illusion", map: SUN, source: "temp" } },
      ],
      "78263": [
        { farm: { item: 78263, monster: "Astravian Illusion", map: SUN, source: "temp" } },
      ],
    },
    { choice: 0 }
  );

  if (!bot.quest(9273).done()) bot.questPlan(
    9273,
    {
      "78265": [
        { farm: { item: 78265, monster: "Marine Snow", map: SUN, source: "temp" } },
      ],
    },
    { choice: 0 }
  );

  if (!bot.quest(9274).done()) bot.questPlan(
    9274,
    {
      "78266": [
        { farm: { item: 78266, monster: "Leviathan", map: MAP, source: "temp" } },
      ],
    },
    { choice: 0 }
  );

  bot.notify("Yulgar Aria complete");
}
