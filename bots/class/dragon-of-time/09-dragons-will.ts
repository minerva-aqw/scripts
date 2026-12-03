/// name: Dragon of Time - Dragon's Will
/// desc: Quest 7722: slime, void dragon cells, ArchFiend plasma, kraken vertebrae, Dread Fang and the Ultra Chaos Dragon.

const QUEST = 7722;
const REAPER = 56739;
const WINGBLADE = 56740;

const SLIME = 56816;
const CELLS = 56817;
const PLASMA = 56818;
const INVERTEBRAE = 56819;
const ESSENCE = 56820;
const BIOMASS = 56821;

// towerofdoom9 sits behind slot 159, and the room reads it on the arrival frame.
const DOOM_SLOT = 159;
const DOOM_VALUE = 9;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

if (owned(REAPER) || owned(WINGBLADE)) {
  bot.notify("Dragon of Time: quest 7722 already taken");
} else {
  openQuestSlot("dragon of time dragons will", DOOM_SLOT, DOOM_VALUE);

  bot.questPlan(
    QUEST,
    {
      "56816": [
        { farm: { item: SLIME, monster: "Slime Mold", map: "moonlab", cell: "r1", pad: "Left" } },
      ],
      "56817": [
        { farm: { item: CELLS, monster: "Mutated Void Dragon", map: "bosschallenge", timeout: 1800 } },
      ],
      // ArchFiend DragonLord eats anything but a Chaos Slayer, a rank ten Yami no
      // Ronin or a dodge class; the fight is the reference's own ceiling.
      "56818": [
        {
          farm: {
            item: PLASMA,
            monster: "ArchFiend DragonLord",
            map: "underlair",
            timeout: 1800,
            noProgressTimeout: 0,
          },
        },
      ],
      "56819": [
        { farm: { item: INVERTEBRAE, monster: "Chaos Kraken", map: "chaoskraken", timeout: 1800 } },
      ],
      "56820": [{ farm: { item: ESSENCE, monster: "Dread Fang", map: "towerofdoom9", timeout: 1800 } }],
      "56821": [
        { farm: { item: BIOMASS, monster: "Ultra Chaos Dragon", map: "castleroof", timeout: 1800 } },
      ],
    },
    { choice: 0 }
  );

  if (!owned(REAPER) && !owned(WINGBLADE)) stopRun("dragon of time: 7722 Dragon's Will did not pay the reaper");
  bot.notify("Dragon of Time: 7722 done");
}
