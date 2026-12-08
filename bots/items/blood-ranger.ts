/// name: Blood Ranger
/// desc: Merge Blood Ranger at Dilligas' Nulgath Diamond shop in evilwarnul: four wheel reagents and ten Blood Gems.

const SHOP = 456;
const MAP = "evilwarnul";
const ITEM = 69968;
const NAME = "Blood Ranger";

const TAINTED = 4769;
const SHARD = 4770;
const DIAMOND = 4771;
const GEM = 6136;
const BLOOD_GEM = 22332;

const NEEDS: NationNeed[] = [
  { item: TAINTED, name: "Tainted Gem", qty: 80 },
  { item: SHARD, name: "Dark Crystal Shard", qty: 40 },
  { item: DIAMOND, name: "Diamond of Nulgath", qty: 150 },
  { item: GEM, name: "Gem of Nulgath", qty: 25 },
  { item: BLOOD_GEM, name: "Blood Gem of the Archfiend", qty: 10 },
];

function owns(item: number): boolean {
  const record = bot.itemState(item) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

if (owns(ITEM)) {
  bot.notify("Blood Ranger: already owned");
} else {
  const short = nationShort(NEEDS);
  if (short.length > 0) {
    bot.notify("Blood Ranger: " + nationNames(short));
    nationSpin(short, "blood ranger");
  }

  // The merge spends its materials out of the bag, so a stack that reads short
  // after the spin is where the shortfall gets named.
  const still = nationShort(NEEDS);
  if (still.length > 0) {
    stopRun("blood ranger: merge materials short after the wheel — " + nationNames(still));
  }

  buyStock(SHOP, MAP, ITEM, NAME, 1);
  if (!owns(ITEM)) {
    stopRun("blood ranger: shop " + SHOP + " took the materials and paid no " + NAME);
  }
  bot.notify("Blood Ranger: merged");
}
