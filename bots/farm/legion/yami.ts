/// name: Yami
/// desc: Turn Embracing Darkness (7409) in for Yami: 444 Dark Wisps off the r2 monsters in darkally a Yami, three Yami for Praxis.

const QUEST = 7409;
const YAMI = 53846;
// Quest 9171 Praxis wants three of these.
const WANT = 3;
const CHOICE = 0;

const WISP = 53845;
const WISP_NEED = 444;
const MAP = "darkally";
const CELL = "r2";

// darkally stays shut until the DarkAlly chain is walked, and that chain is not
// this quest: 7419 Shadows Encroach through 7428 Underfiend.
const UNLOCK = 7428;
const UNLOCK_ROUTE =
  "run the Shadows of War DarkAlly chapter (7419 through 7428), which refs/skua-scripts/Story/ShadowsOfWar/CoreSoW.cs walks — this tree's chapter bots 01 through 07 stop at 6974, so 08 DarkAlly is still unwritten";

if (heldQty(YAMI) >= WANT) {
  bot.notify("Yami x" + WANT + " already held");
} else {
  if (!bot.quest(UNLOCK).done()) {
    stopRun("yami: quest " + UNLOCK + " is not done — " + UNLOCK_ROUTE);
  }

  // One turn-in is 444 wisps and the reward is a single row, so the plan targets
  // the requirement's own count and the floor is read back as the Yami itself.
  // MergeLeg carries only monster/map/count/cell/timeout/item: there is no
  // dry-spell flag on this form, so if the engine reads the wisp leg as "made no
  // progress" it wants a direct farm step with noProgressTimeout 0 instead.
  farmQuestMaterial(QUEST, YAMI, WANT, CHOICE, [
    {
      monster: "*",
      map: MAP,
      cell: CELL,
      count: WISP_NEED,
      item: WISP,
      timeout: 1800,
    },
  ]);

  if (heldQty(YAMI) < WANT) {
    stopRun("yami: " + heldQty(YAMI) + "/" + WANT + " after the wisps read as full");
  }
  bot.notify("Yami: " + heldQty(YAMI) + "/" + WANT + " held");
}
