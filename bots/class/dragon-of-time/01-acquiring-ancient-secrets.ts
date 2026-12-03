/// name: Dragon of Time - Acquiring Ancient Secrets
/// desc: Quest 7716: mummy glyphs, the librarium lore, historia pages, the Frost King's story and the bacon cat's memories.

const QUEST = 7716;
const HELM = 56726;
const PONYTAIL = 56727;

// 4614 Act 5 Complete closes the Sandsea chain, and slot 97 is the value
// /mummies reads on the entry frame. The reference raises it before the mummies
// kill; a value below it is what closes the room.
const SANDSEA_SLOT = 97;
const SANDSEA_VALUE = 15;

// librarium shop 651 sells the lore row for gold. A shop answers only in its own
// map, and the plan cannot buy for itself: it reads a requirement already held,
// so the lore goes in the bag before the plan is called.
const LIBRARIUM = 651;
const MYTHS = 56794;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

if (owned(HELM) || owned(PONYTAIL)) {
  bot.notify("Dragon of Time: quest 7716 already taken");
} else {
  if (heldQty(MYTHS) < 1) buyStock(LIBRARIUM, "librarium", MYTHS, "Myths of Lore", 1);

  openQuestSlot("dragon of time acquiring ancient secrets", SANDSEA_SLOT, SANDSEA_VALUE);

  // Histories and glyphs are temp-less backpack drops (bTemp 0), so every
  // handler counts the bag. Frost King and the bacon cat pay one each and their
  // rooms are the reference's own.
  bot.questPlan(
    QUEST,
    {
      "56793": [{ farm: { item: 56793, monster: "Mummy", map: "mummies", cell: "Enter", pad: "Spawn" } }],
      "56795": [
        { farm: { item: 56795, monster: "*", map: "timelibrary", cell: "FrameAQ", pad: "Left" } },
      ],
      "56796": [{ farm: { item: 56796, monster: "Frost King", map: "kingcoal" } }],
      "56829": [
        { farm: { item: 56829, monster: "*", map: "baconcatyou", cell: "Enter", pad: "Spawn" } },
      ],
    },
    // Two rewards, the helm and the ponytail; either closes the step for the
    // class chain, so the first row is taken.
    { choice: 0 }
  );

  if (!owned(HELM) && !owned(PONYTAIL)) {
    stopRun("dragon of time: 7716 Acquiring Ancient Secrets did not pay the helm or the ponytail");
  }
  bot.notify("Dragon of Time: 7716 done");
}
