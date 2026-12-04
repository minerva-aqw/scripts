/// name: Void Lodestone
/// desc: Buy the Void Lodestone in doomwood: the ??? off The Dark Box, the Ebony Chest keys into an Arcane Lodestone, and the Mercury Elixir.

const VOID = 38829;
const VOID_NAME = "Void Lodestone";
const VOID_SHOP = 1381;
const DOOMWOOD = "doomwood";

const DARK_BOX = 38566;
const DARK_KEY = 38567;
const UNKNOWN = 38565;
const DARK_GEM = 38571;

const BOX_QUEST = 5710;
// 5710 pays seventeen rows and the ??? is row fourteen counted from zero.
const UNKNOWN_ROW = 14;
const BOX_ATTEMPTS = 500;

const BRONZE = 38680;
const SILVER = 38679;
const GOLDEN = 38574;
const ARCANE = 38681;
const CHEST_QUEST = 5723;

const GOLDEN_SHOP = 336;
const HOUSE = "house";
const DRAGON = "dreadfire";

const MERCURY = 38828;
const MERCURY_KEPT = 38827;
const MERCURY_QUEST = 5757;
const LOST_MAP = "battleunderb";

// The house shop resolves its rows by name, and the doomwood shop answers no
// dump at all, so both are bought by name and the buy's own movement is the
// confirmation instead of an id nobody read back.
function buyRow(shop: number, map: string, name: string): void {
  bot.travel(map);
  const bought = bot.buyItemState(shop, name, 1) as {
    ok: boolean;
    status: string;
    moved: number;
  };
  if (!bought.ok || bought.moved < 1) {
    stopRun(
      "void lodestone: shop " + shop + " in " + map + " did not hand over " + name + " (" + bought.status + ")"
    );
  }
}

// The Dark Box and the Dark Key are the monthly treasure chest's rewards, not
// a quest: the pair has to be in the bag before 5710 can be accepted.
function darkBoxHeld(): void {
  const box = heldQty(DARK_BOX);
  const key = heldQty(DARK_KEY);
  if (box > 0 && key > 0) return;
  stopRun(
    "void lodestone: needs the Dark Box and the Dark Key held — this character has Dark Box " +
      box +
      " and Dark Key " +
      key +
      "; the pair comes out of the monthly treasure chest, so open it before running this"
  );
}

// The ??? is one row of seventeen on a repeatable quest, so the loop re-reads
// the reward each round and gives up at a bounded count instead of praying.
function ebonyChest(): void {
  let rounds = 0;
  while (heldQty(UNKNOWN) < 1 && rounds < BOX_ATTEMPTS) {
    rounds++;
    bot.questPlan(
      BOX_QUEST,
      {
        [String(DARK_GEM)]: [
          {
            farm: {
              item: DARK_GEM,
              monster: "Dark Elemental",
              map: "darkfortress",
              pickup: [DARK_GEM],
            },
          },
        ],
      },
      { choice: UNKNOWN_ROW }
    );
  }

  if (heldQty(UNKNOWN) < 1) {
    stopRun(
      "void lodestone: quest " +
        BOX_QUEST +
        " ran " +
        rounds +
        " turn-ins without the ??? — the reward row is read as index " +
        UNKNOWN_ROW +
        ", so the list wants re-reading live"
    );
  }
}

if (heldQty(VOID) >= 1) {
  bot.notify("Void Lodestone already held");
} else {
  darkBoxHeld();

  if (heldQty(UNKNOWN) < 1) ebonyChest();

  // One reward row: the Arcane Lodestone. Two keys come off dreadfire, the
  // third is bought for gold in the player's own house.
  if (heldQty(ARCANE) < 1) {
    if (heldQty(GOLDEN) < 1) buyRow(GOLDEN_SHOP, HOUSE, "Golden Key");
    bot.questPlan(
      CHEST_QUEST,
      {
        [String(BRONZE)]: [
          { farm: { item: BRONZE, monster: "Stray Mana", map: DRAGON, pickup: [BRONZE] } },
        ],
        [String(SILVER)]: [
          { farm: { item: SILVER, monster: "Living Brimstone", map: DRAGON, pickup: [SILVER] } },
        ],
      },
      { choice: 0 }
    );
    if (heldQty(ARCANE) < 1) {
      stopRun("void lodestone: quest " + CHEST_QUEST + " turned in without the Arcane Lodestone");
    }
  }

  // The elixir is a temp quest item; its turn-in keeps a permanent copy.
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

  buyRow(VOID_SHOP, DOOMWOOD, VOID_NAME);
  bot.notify("Void Lodestone: held");
}
