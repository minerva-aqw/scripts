/// name: Dragon of Time - Pink Blade of Destruction
/// desc: Forging a Friendship (7650): the dyes, the badges, the lab bosses and 500 Spirit Orbs, 7718's second blade turn-in.

const QUEST = 7650;
const BLADE = 55884;

const DYE_QUEST = 1487;
const DYE = 10325;
const DYE_WANT = 50;
const AMARANTH = 10328;
const PINK_CORAL = 10327;

const BADGE_QUEST = 7616;
const BADGE = 55735;
const BADGE_WANT = 5;
const DEDICATION = 55733;
const SCRAPS = 55734;

const SOUL_QUEST = 939;
const ORB = 12184;
const ORB_WANT = 500;
const TERROR_SOUL = 6704;
const CHAMPION_SOUL = 6705;
const JELLY_SOUL = 6706;

const UNICORN = 55882;
const GEM = 55883;
const LAB = "undergroundlabb";

// Doomwood part three closes at 7646 The Thing (chain value 24); 7650 shares
// value 25 with 7653 The Final Form, so 7646 is the value that has to be held
// before 7650 is offered.
const DOOMWOOD_LAST = 7646;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

/// Spirit Orbs are the one piece of this blade that is not its own quest: 939
/// pays essences and dust, 2082 and 2083 spend them on orbs. The sweep is what
/// turns all three in, so the kills only have to keep the souls and dust coming.
function spiritOrbs(need: number): void {
  if (heldQty(ORB) >= need) return;
  if (!(bot.quest(SOUL_QUEST).available() as boolean) && !(bot.quest(SOUL_QUEST).done() as boolean)) {
    stopRun("dragon of time: quest 939 Soul Searching is closed, run bots/story/battle-under.ts first");
  }

  bot.quest.register([SOUL_QUEST, 2082, 2083], { choice: 0 });
  let rounds = 0;
  let flat = 0;
  try {
    while (!bot.ShouldExit && heldQty(ORB) < need) {
      const before = heldQty(ORB);
      bot.farm({ item: JELLY_SOUL, qty: 1, monster: "Crystalized Jellyfish", map: "battleunderc", cell: "r5", pad: "Left", source: "temp" });
      bot.farm({ item: TERROR_SOUL, qty: 1, monster: "Bone Terror", map: "battleundera", cell: "r7", pad: "Left", source: "temp" });
      bot.farm({ item: CHAMPION_SOUL, qty: 1, monster: "Undead Champion", map: "battleunderb", cell: "r3", pad: "Right", source: "temp" });
      rounds += 1;
      // 939 pays essences, 2082 and 2083 spend them on orbs, so a dry round is
      // three kills that paid nothing yet; 120 of those in a row is a stall.
      flat = heldQty(ORB) > before ? 0 : flat + 1;
      if (flat >= 120) {
        stopRun(
          "dragon of time: 939/2082/2083 read " + heldQty(ORB) + "/" + need + " orbs after " + rounds + " rounds and stopped moving"
        );
      }
    }
  } finally {
    bot.quest.unregister([SOUL_QUEST, 2082, 2083]);
  }
}

if (owned(BLADE)) {
  bot.notify("Dragon of Time: Pink Blade of Destruction already held");
} else {
  if (!(bot.quest(DOOMWOOD_LAST).done() as boolean)) {
    stopRun("dragon of time: 7650 Forging a Friendship opens at Doomwood part three value 25; run Thornsgarde, Stonewood, TechDungeon, StonewoodForest and TechFortress through 7646 The Thing first (no bot covers that saga yet)");
  }

  // Each dye row is five amaranth and three coral turn-ins; each badge row is
  // seven dedications and thirty scraps. The helper rereads the reward count, so
  // a run that stopped mid-way resumes instead of farming the floor again.
  farmQuestMaterial(DYE_QUEST, DYE, DYE_WANT, 0, [
    { monster: "Chaotic Vulture", map: "bloodtuskwar", count: 5, item: AMARANTH },
    { monster: "Anglerfish", map: "natatorium", count: 3, item: PINK_CORAL },
  ]);

  farmQuestMaterial(BADGE_QUEST, BADGE, BADGE_WANT, 0, [
    { monster: "Kalron the Cryptborg", map: "techdungeon", count: 7, item: DEDICATION, timeout: 1800 },
    { monster: "DoomBorg Guard", map: "techdungeon", count: 30, item: SCRAPS },
  ]);

  bot.farm({ item: UNICORN, qty: 5, monster: "Ultra BrutalCorn", map: LAB, timeout: 1800 });
  bot.farm({ item: GEM, qty: 5, monster: "Ultra Battle Gem", map: LAB, timeout: 1800 });

  spiritOrbs(ORB_WANT);

  // Everything is in the bag by now, so the plan has nothing to fill.
  bot.questPlan(QUEST, {}, { choice: 0 });

  if (!owned(BLADE)) stopRun("dragon of time: 7650 Forging a Friendship did not pay the Pink Blade");
  bot.notify("Dragon of Time: Pink Blade of Destruction obtained");
}
