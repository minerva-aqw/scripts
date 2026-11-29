/// name: Fishing reputation
/// desc: Cast and claim at the fishing map until the Fishing faction reaches rank 10, farming dynamite when it runs out.

const TARGET = 10;
const MAP = "fishing";
const BAIT = "Fishing Dynamite";
const DYNAMITE_ID = 9909;
const BAIT_QUEST = 1682;
// Dynamite drops from these monsters while quest 1682 is accepted; the cell is
// the one Skua's own restock farms.
const SOURCE_MAP = "greenguardwest";
const DYNAMITE_CELL = "West4";
// Casts per trip. A cast spends one item and the window is 3.5s, so a full
// stack would keep the bot in one map for a long time with no way to stop.
const TRIP = 20;
// A rank this long in coming means the casts are landing but not counting.
const DRY_LIMIT = 400;

const fishing = bot.rep("Fishing");
if (!fishing.found) {
  throw new Error("fishing: no faction named Fishing");
}
let rank = fishing.rank;

while (rank < TARGET) {
  bot.travel(SOURCE_MAP);
  // The drops only fall while the quest is accepted. Registering it is not an
  // accept: that only queues it for a sweep between ops, and a sweep never runs
  // inside the farm below.
  const baitQuest = bot.quest(BAIT_QUEST);
  if (!baitQuest.active()) {
    baitQuest.accept();
  }
  const held = bot.itemState(BAIT).qty || 0;
  if (held < TRIP) {
    bot.farm({
      item: DYNAMITE_ID,
      qty: TRIP - held,
      monster: "Slime",
      map: SOURCE_MAP,
      cell: DYNAMITE_CELL,
      pickup: DYNAMITE_ID,
    });
  }

  bot.travel(MAP);
  let casts = Math.min(TRIP, bot.itemState(BAIT).qty || 0);
  if (casts < 1) {
    throw new Error("fishing: no " + BAIT + " after a restock trip");
  }
  let dry = 0;
  while (casts > 0 && rank < TARGET) {
    const before = rank;
    bot.fish({ bait: BAIT });
    casts--;
    rank = bot.rep("Fishing").rank;
    dry = rank > before ? 0 : dry + 1;
    if (dry > DRY_LIMIT) {
      throw new Error(
        "fishing: " + dry + " casts without a rank at map " + MAP + ", rank " + rank,
      );
    }
  }
}

bot.notify("Fishing reputation reached rank " + rank);
