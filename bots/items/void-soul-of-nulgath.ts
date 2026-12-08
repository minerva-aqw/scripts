/// name: Void Soul of Nulgath
/// desc: Quest 7899 The Swirling Abyss Gathers, turned in for its Void Soul of Nulgath row. Six permanent reagents, all of them wheel rows.

const QUEST = 7899;
// The reward list is ten DeathLord rows and the Void Soul is the eighth, so the
// choice is the item's own id and never a row number.
const SOUL = 54374;

const TAINTED = 4769;
const SHARD = 4770;
const GEM = 6136;
const UNI13 = 4762;
const BLOOD_GEM = 22332;
// The member voucher: 7899 asks for this one, not the non-mem copy, so a
// character without membership stalls on it and the spin says so.
const VOUCHER = 4861;

const NEEDS: NationNeed[] = [
  { item: TAINTED, name: "Tainted Gem", qty: 75 },
  { item: SHARD, name: "Dark Crystal Shard", qty: 50 },
  { item: GEM, name: "Gem of Nulgath", qty: 50 },
  { item: UNI13, name: "Unidentified 13", qty: 3 },
  { item: BLOOD_GEM, name: "Blood Gem of the Archfiend", qty: 10 },
  { item: VOUCHER, name: "Voucher of Nulgath", qty: 1 },
];

function owns(item: number): boolean {
  const record = bot.itemState(item) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

if (owns(SOUL)) {
  bot.notify("Void Soul of Nulgath: already in the bag");
} else {
  // Every requirement is a permanent item, so nothing has to be accepted before
  // the reagents can be gathered — the wheel pays into the bag either way.
  const short = nationShort(NEEDS);
  if (short.length > 0) {
    bot.notify("Void Soul of Nulgath: " + nationNames(short));
    nationSpin(short, "void soul of nulgath");
  }

  bot.questPlan(QUEST, {}, { choice: SOUL });

  if (!owns(SOUL)) {
    // The soul is a reward row, and a row can land on the floor.
    bot.pickupNow(SOUL);
    if (!owns(SOUL)) {
      stopRun("void soul of nulgath: 7899 turned in without the Void Soul (" + SOUL + ")");
    }
  }
  bot.notify("Void Soul of Nulgath: in the bag");
}
