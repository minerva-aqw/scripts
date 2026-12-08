/// name: ArchFiend Enchanted Orbs
/// desc: Buy the ArchFiend Enchanted Orbs at Lae's shop: Unidentified 25 and 36, a hundred Fresh Souls, and the wheel's reagents.

const SHOP = 1820;
const MAP = "tercessuinotlim";
const ITEM = 52620;
const NAME = "ArchFiend Enchanted Orbs";

// Unidentified 25 is a shop row of its own, paid for with Unmoulded Fiend Essence
// from the same shop.
const ESSENCE_SHOP = 1951;
const UNMOULDED = 57447;
const UNI25 = 4821;
const UNI36 = 52589;

// "Let's Make a Deal" pays ten Fresh Souls and one Unidentified 36 a turn-in, so
// a hundred souls is ten turn-ins and the 36 comes along with them.
const DEAL_QUEST = 7293;
const FRESH_SOUL = 52588;
const FRESH_WANT = 100;
const DEAL_TURNINS = 10;
const CITADEL_CELL = "m1";

const UNI13 = 4762;
const DIAMOND = 4771;
const BLOOD_GEM = 22332;
const VOUCHER = 4862;

const NEEDS: NationNeed[] = [
  { item: UNI13, name: "Unidentified 13", qty: 1 },
  { item: DIAMOND, name: "Diamond of Nulgath", qty: 150 },
  { item: BLOOD_GEM, name: "Blood Gem of the Archfiend", qty: 10 },
  { item: VOUCHER, name: "Voucher of Nulgath (non-mem)", qty: 1 },
];

function owns(idOrName: number | string): boolean {
  const record = bot.itemState(idOrName) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

function bag(item: number): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

if (owns(ITEM)) {
  bot.notify("ArchFiend Enchanted Orbs: already owned");
} else {
  // Fresh Souls and the 36: the quest's own temp counter is ten a turn-in, so the
  // loop reads the reward, not the counter.
  if (bag(FRESH_SOUL) < FRESH_WANT || !owns(UNI36)) {
    bot.notify("ArchFiend Enchanted Orbs: Fresh Souls " + bag(FRESH_SOUL) + "/" + FRESH_WANT);
    let turns = 0;
    while ((bag(FRESH_SOUL) < FRESH_WANT || !owns(UNI36)) && turns < DEAL_TURNINS + 2) {
      turns += 1;
      const before = bag(FRESH_SOUL);
      bot.questPlan(DEAL_QUEST, {
        "52587": [
          {
            farm: {
              item: 52587,
              monster: "*",
              map: "citadel",
              cell: CITADEL_CELL,
              source: "temp",
            },
          },
        ],
      });
      if (bag(FRESH_SOUL) <= before) {
        stopRun(
          "archfiend enchanted orbs: 7293 paid no Fresh Soul (held " +
            bag(FRESH_SOUL) +
            "/" +
            FRESH_WANT +
            " after " +
            turns +
            " turn-ins)"
        );
      }
    }
  }

  // Unidentified 25 off the essence row: the shop sells the essence, and the
  // essence buys the 25.
  if (bag(UNI25) < 1) {
    if (owns(UNMOULDED)) {
      buyStock(ESSENCE_SHOP, MAP, UNI25, "Unidentified 25", 1);
    } else {
      buyStock(ESSENCE_SHOP, MAP, UNMOULDED, "Unmoulded Fiend Essence", 1);
      buyStock(ESSENCE_SHOP, MAP, UNI25, "Unidentified 25", 1);
    }
    if (bag(UNI25) < 1) {
      stopRun("archfiend enchanted orbs: shop " + ESSENCE_SHOP + " paid no Unidentified 25");
    }
  }

  const short = nationShort(NEEDS);
  if (short.length > 0) {
    bot.notify("ArchFiend Enchanted Orbs: " + nationNames(short));
    nationSpin(short, "archfiend enchanted orbs");
  }

  const still = nationShort(NEEDS);
  if (still.length > 0) {
    stopRun("archfiend enchanted orbs: merge materials short after the wheel — " + nationNames(still));
  }

  buyStock(SHOP, MAP, ITEM, NAME, 1);
  if (!owns(ITEM)) {
    stopRun("archfiend enchanted orbs: shop " + SHOP + " took the materials and paid no " + NAME);
  }
  bot.notify("ArchFiend Enchanted Orbs: merged");
}
