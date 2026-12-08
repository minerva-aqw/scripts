/// name: Soul Searching
/// desc: Turn Soul Searching (939) in for Undead Essence and spin Essential Essences (2082) and Bust some Dust (2083) until the Spirit Orb stack is full.

const ORB = 12184;
// 65,000 is the orb's own cap, not a target picked here: aqwwiki's Spirit Orb
// (Misc) page says "Stacks up to 65,000", and the item record carries the same
// number in `iStk`. Past that the stack cannot hold what the turn-ins pay, so
// this is the most one run can bank.
const WANT = 65000;

// 939 pays 75 Undead Essence and 10 Cavern Celestite a turn-in; 2082 eats 25
// essence and 2083 eats 40 Bone Dust, each for the first Spirit Orb row.
const SOUL = 939;
const ESSENCES = 2082;
const DUST_QUEST = 2083;
const ESSENCE = 6697;
const ESSENCE_NEED = 25;
const DUST = 598;
const DUST_NEED = 40;
const ROW = 0;

function held(id: number): number {
  return (bot.itemState(id) as { qty: number }).qty;
}

// One turn-in per orb is what this used to do, which spends a round trip on a
// bag that is holding a hundred orbs' worth of materials. `qty` is the client's
// own quantity argument on `tryQuestComplete`, so a pass hands in as many as the
// materials cover - 25 essence or 40 dust an orb, capped at what is left to bank.
function turnInMax(quest: number, item: number, perTurnIn: number): void {
  const qty = Math.floor(held(item) / perTurnIn);
  if (qty < 1) return;
  bot.questPlan(quest, {}, { choice: ROW, qty });
}

if (held(ORB) >= WANT) {
  bot.notify("Soul Searching: already " + held(ORB) + "/" + WANT + " Spirit Orbs");
} else {
  // Skua opens 939 through the Battle Under saga; an unavailable 939 is an
  // unfinished story, not a farm to start.
  if (!bot.quest(SOUL).available() && !bot.quest(SOUL).active()) {
    stopRun("soul searching: quest " + SOUL + " is not open, run bots/story/battle-under.ts first");
  }

  while (held(ORB) < WANT) {
    const before = held(ORB);

    // The souls are quest-kill counters, farmed from temp like the Slain in
    // roents. Bone Dust rides along in the pickup scope wherever it drops.
    bot.questPlan(SOUL, {
      "6704": [
        {
          farm: {
            item: 6704,
            monster: "Bone Terror",
            map: "battleundera",
            cell: "r7",
            pad: "Left",
            source: "temp",
            pickup: [6704, DUST],
          },
        },
      ],
      "6705": [
        {
          farm: {
            item: 6705,
            monster: "Undead Champion",
            map: "battleunderb",
            cell: "r3",
            pad: "Right",
            source: "temp",
            pickup: [6705, DUST],
          },
        },
      ],
      "6706": [
        {
          farm: {
            item: 6706,
            monster: "Crystalized Jellyfish",
            map: "battleunderc",
            cell: "r5",
            pad: "Left",
            source: "temp",
            pickup: [6706, DUST],
          },
        },
      ],
    }, { choice: ROW });

    // As many turn-ins as the bag covers, not one: 939 pays 75 essence, which is
    // three orbs' worth, and bone dust piles up from the same kills.
    turnInMax(ESSENCES, ESSENCE, ESSENCE_NEED);
    turnInMax(DUST_QUEST, DUST, DUST_NEED);

    // One 939 pays three 2082s' worth of essence, so a cycle that grows no
    // orb is a wrong reward row and not a farm to keep running.
    if (held(ORB) <= before) {
      stopRun("soul searching: a full 939 cycle paid no Spirit Orb at " + held(ORB) + "/" + WANT);
    }
  }

  bot.notify("Soul Searching: " + held(ORB) + "/" + WANT + " Spirit Orbs");
}
