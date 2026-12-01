/// name: Seraphic War
/// desc: The eight World's Soul quests of the Seraphic War, which unlock Dark Token farming and the Legion Fealty 3 turn-in.

const MAP = "worldsoul";
const SLOT = 266;
const LAST = 8;

// The saga's chain slot holds the highest value turned in; two of these quests
// are once-only and the rest are repeatable, so the slot is the guard.
function chainQuest(value: number, quest: number, handlers: QuestPlanHandlers): void {
  if ((bot.questValue(SLOT) as number) >= value) return;
  bot.questPlan(quest, handlers);
}

chainQuest(1, 6238, {
  "43144": [{ farm: { item: 43144, monster: "Dwakel Infiltrator", map: MAP, source: "temp" } }],
  "43141": [{ farm: { item: 43141, monster: "Dwakel Infiltrator", map: MAP, source: "temp" } }],
  "43142": [{ farm: { item: 43142, monster: "Dwakel Infiltrator", map: MAP, source: "temp" } }],
  "43143": [{ farm: { item: 43143, monster: "Dwakel Infiltrator", map: MAP, source: "temp" } }],
});

chainQuest(2, 6239, {
  "43145": [{ farm: { item: 43145, monster: "Divine Water Elemental", map: MAP, source: "temp" } }],
});

chainQuest(3, 6240, {
  "43146": [{ farm: { item: 43146, monster: "Divine Fire Elemental", map: MAP, source: "temp" } }],
});

// 5681 is the map object's own id, not the requirement id 43148.
chainQuest(4, 6241, {
  "43148": [{ gather: { id: 5681, map: MAP } }],
  "43147": [{ farm: { item: 43147, monster: "Skeletal Squatter", map: MAP, source: "temp" } }],
});

chainQuest(5, 6242, {
  "43149": [{ farm: { item: 43149, monster: "Radioactive Hydra", map: MAP, source: "temp" } }],
});

chainQuest(6, 6243, {
  "43150": [{ gather: { id: 5680, map: MAP } }],
  "43151": [{ farm: { item: 43151, monster: "Legion Dreadmarch", map: MAP, source: "temp" } }],
});

chainQuest(7, 6244, {
  "43152": [{ farm: { item: 43152, monster: "Legion Dreadmarch", map: MAP, source: "temp" } }],
  "43153": [{ gather: { id: 5682, map: MAP } }],
});

chainQuest(8, 6245, {
  "43154": [{ farm: { item: 43154, monster: "Core Guardian", map: MAP, source: "temp" } }],
});

bot.notify("Seraphic War: chain at " + bot.questValue(SLOT) + "/" + LAST);
