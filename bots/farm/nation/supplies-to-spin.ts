/// name: Nation supplies (Swindle)
/// desc: Kill Escherion for Relic of Chaos and spin Supplies to the Wheel of Chance until the reagents are full.

const SUPPLIES = 2857;
const RELIC = 67266;
const ESCHERION = "escherion";
const BOSS_CELL = "Boss";

type Drop = { name: string; qty: number };

// Each target is the item's own max stack. This is the free source of Essence of
// Nulgath and Diamond of Nulgath — Proof of Recruitment pays neither.
const WANT: Drop[] = [
  { name: "Unidentified 13", qty: 13 },
  { name: "Gem of Nulgath", qty: 1000 },
  { name: "Tainted Gem", qty: 1000 },
  { name: "Dark Crystal Shard", qty: 1000 },
  { name: "Diamond of Nulgath", qty: 1000 },
  { name: "Essence of Nulgath", qty: 100 },
  { name: "Voucher of Nulgath", qty: 1 },
  { name: "Voucher of Nulgath (non-mem)", qty: 1 },
];

function held(name: string): number {
  return (bot.itemState(name) as { qty: number }).qty;
}

function short(): Drop[] {
  const out: Drop[] = [];
  for (const drop of WANT) {
    if (held(drop.name) < drop.qty) out.push(drop);
  }
  return out;
}

requireLevel("Nation supplies", 10);
if (!bot.quest(SUPPLIES).available()) {
  stopRun("Nation supplies: quest " + SUPPLIES + " is not available on this character");
}

// The wheel pays a guaranteed reward plus a random group, so the client reports
// no choose-one group (`itemsC`) and the turn-in takes -1.
const SUPPLIES_REWARDS = (bot.quest(SUPPLIES).info() as { rewards?: number }).rewards ?? 0;
const SUPPLIES_CHOICE = SUPPLIES_REWARDS > 0 ? 0 : -1;

let missing = short();
if (missing.length === 0) {
  bot.notify("Nation supplies: whitelist already held");
} else {
  // Escherion is invulnerable while the Staff of Inversion stands, so the staff
  // is a blocker: it gets engaged and killed first, and never counts as the kill.
  while (missing.length > 0) {
    bot.questPlan(
      SUPPLIES,
      {
        "67266": [
          {
            farm: {
              item: RELIC,
              monster: "Escherion",
              map: ESCHERION,
              cell: BOSS_CELL,
              blockers: "Staff of Inversion",
            },
          },
        ],
      },
      { choice: SUPPLIES_CHOICE }
    );
    missing = short();
  }
  bot.notify("Nation supplies: whitelist held");
}
