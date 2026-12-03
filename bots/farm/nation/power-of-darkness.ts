/// name: The Power of Darkness
/// desc: The Ebony Chest chain behind The Power of Darkness: the ??? row off The Dark Box, the three dreadfire keys into an Arcane Lodestone, the Mercury Elixir, then the two shop rows Acheron buys.

const DARK_BOX = 38566;
const DARK_KEY = 38567;
const UNKNOWN = 38565;
const DARK_GEM = 38571;

const BRONZE = 38680;
const SILVER = 38679;
const ARCANE = 38681;

const MERCURY = 38828;
const MERCURY_KEPT = 38827;

const BOX_QUEST = 5710;
const CHEST_QUEST = 5723;
const MERCURY_QUEST = 5757;

const POWER = 38834;
const POWER_NAME = "The Power of Darkness";
const POWER_SHOP = 1380;
const TYNDARIUS = 8243;

// Void Lodestone is a shop row too, and the row takes the two links above: the
// Arcane Lodestone and the Mercury Elixir. Its item id is not in any data this
// tree carries, so the row is bought and read by name.
const VOID_LODESTONE = "Void Lodestone";
const VOID_SHOP = 1381;
const DOOMWOOD = "doomwood";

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
      "; the pair comes out of the monthly treasure chest, so open it before running this"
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
    // The house shop sells the Golden Key for gold, and the reference buys it by
    // name, so the client resolves the row instead of this bot carrying an id.
    buyNamed(GOLDEN_SHOP, HOUSE, "Golden Key");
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

  buyNamed(VOID_SHOP, DOOMWOOD, VOID_LODESTONE);

  // The Power of Darkness row stays shut until Tyndarius falls, and the
  // reference buys it where the bot stands rather than from a fixed map.
  if (!bot.quest(TYNDARIUS).done()) {
    stopRun(
      "power of darkness: the Void Lodestone is bought and the row is still shut — finish Tyndarius (quest " +
        TYNDARIUS +
        ", the InnerShadows chain that follows bots/story/shadows-of-war/08-dark-ally.ts)"
    );
  }

  buyNamed(POWER_SHOP, (bot.me() as { map: string }).map, POWER_NAME);
  if (heldOf(POWER) < 1) {
    stopRun("power of darkness: shop " + POWER_SHOP + " did not hand over " + POWER_NAME);
  }
  bot.notify("The Power of Darkness: held");
}
