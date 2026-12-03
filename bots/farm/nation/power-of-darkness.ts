/// name: The Power of Darkness
/// desc: The Ebony Chest chain behind The Power of Darkness: the ??? row off The Dark Box, the three dreadfire keys into an Arcane Lodestone, the Mercury Elixir, then the two shop rows Acheron buys.

const DARK_BOX = 38566;
const DARK_KEY = 38567;
const UNKNOWN = 38565;
const DARK_GEM = 38571;

const BRONZE = 38680;
const SILVER = 38679;
const GOLDEN = 38574;
const ARCANE = 38681;

const MERCURY = 38828;
const MERCURY_KEPT = 38827;

const BOX_QUEST = 5710;
const CHEST_QUEST = 5723;
const MERCURY_QUEST = 5757;

const POWER = 38834;
const TYNDARIUS = 8243;

const GOLDEN_SHOP = 336;
const HOUSE = "house";
const DRAGON = "dreadfire";
const LOST_MAP = "battleunderb";

// Quest 5710 hands out seventeen rows and the ??? sits in the reward list by
// position, not by name: this is the client's row fourteen, counted from zero.
// If it lands on anything else the run stops naming the row rather than buying
// the wrong reward again.
const UNKNOWN_ROW = 14;
const BOX_ATTEMPTS = 500;

// Buying the Dark Box and the Dark Key is the monthly treasure chest's own
// front, not a quest: the pair is held before any of this can start.
function darkBoxHeld(): void {
  const box = heldQty(DARK_BOX);
  const key = heldQty(DARK_KEY);
  if (box > 0 && key > 0) return;
  stopRun(
    "power of darkness: needs the Dark Box and the Dark Key held — this character has Dark Box " +
      box +
      " and Dark Key " +
      key +
      "; the pair comes out of the monthly treasure chest, which this tree has no bot for"
  );
}

// The ??? is a one-in-seventeen row of a repeatable quest, so the loop re-reads
// the reward each round and gives up at a bounded count instead of praying.
function ebonyChest(): void {
  let rounds = 0;
  while (!bot.ShouldExit && heldQty(UNKNOWN) < 1 && rounds < BOX_ATTEMPTS) {
    rounds++;
    bot.questPlan(
      BOX_QUEST,
      {
        // Members ride the ruins' Dark Elemental; darkfortress carries the same
        // gem for everyone, and this tree cannot read membership to branch.
        [String(DARK_GEM)]: [
          { farm: { item: DARK_GEM, monster: "Dark Elemental", map: "darkfortress", source: "temp" } },
        ],
      },
      { choice: UNKNOWN_ROW }
    );
  }

  if (heldQty(UNKNOWN) < 1) {
    stopRun(
      "power of darkness: quest " +
        BOX_QUEST +
        " ran " +
        rounds +
        " turn-ins without the ??? — the reward row is read as index " +
        UNKNOWN_ROW +
        ", so the list wants re-reading live"
    );
  }
}

if (heldQty(POWER) >= 1) {
  bot.notify("The Power of Darkness already held");
} else {
  darkBoxHeld();

  if (heldQty(UNKNOWN) < 1) ebonyChest();

  // One reward row: the Arcane Lodestone. Two keys come off dreadfire, the
  // third is bought for gold in the player's own house.
  if (heldQty(ARCANE) < 1) {
    if (heldQty(GOLDEN) < 1 && heldQty(5289) < 1) {
      buyStock(GOLDEN_SHOP, HOUSE, GOLDEN, "Golden Key", 1);
    }
    bot.questPlan(
      CHEST_QUEST,
      {
        [String(BRONZE)]: [
          { farm: { item: BRONZE, monster: "Stray Mana", map: DRAGON, source: "temp" } },
        ],
        [String(SILVER)]: [
          { farm: { item: SILVER, monster: "Living Brimstone", map: DRAGON, source: "temp" } },
        ],
      },
      { choice: 0 }
    );
  }

  if (heldQty(MERCURY_KEPT) < 1 && heldQty(MERCURY) < 1) {
    bot.questPlan(
      MERCURY_QUEST,
      {
        [String(MERCURY)]: [
          { farm: { item: MERCURY, monster: "The Lost", map: LOST_MAP, source: "temp" } },
        ],
      },
      { choice: 0 }
    );
  }

  // Both shop rows are rows, not quests, and this tree carries no shop data:
  // the ids are the merge's own, so the two buys are named for the hand.
  if (!bot.quest(TYNDARIUS).done()) {
    stopRun(
      "power of darkness: the chest chain is done and the rest is three shop rows — buy Void Lodestone at shop 1381 in doomwood (it takes the Arcane Lodestone and the Mercury Elixir), finish Tyndarius (quest " +
        TYNDARIUS +
        ", the InnerShadows chain after bots/story/shadows-of-war/08-dark-ally.ts, walked by refs/skua-scripts/Story/ShadowsOfWar/CoreSoW.cs), then buy " +
        POWER +
        " at shop 1380 in tercessuinotlim"
    );
  }

  stopRun(
    "power of darkness: " +
      POWER +
      " is not held and its shop row is not in this tree's data — buy it at shop 1380 in tercessuinotlim with the Void Lodestone in the bag"
  );
}
