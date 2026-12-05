/// name: New Worlds, New Opportunities
/// desc: Farm Slugfit/Cyclops/Makai/Imp/Wereboar turn-ins for New Worlds, New Opportunities (Bounty Hunter's Drone Pet or Nulgath's Birthday Gift).

const DRONE_PET = 42573;
const BIRTHDAY_GIFT = 46999;
const QUEST_DRONE = 6183;
const QUEST_GIFT = 6697;

type Drop = { name: string; qty: number };

const WANT: Drop[] = [
  { name: "Unidentified 13", qty: 13 },
  { name: "Tainted Gem", qty: 1000 },
  { name: "Dark Crystal Shard", qty: 1000 },
  { name: "Diamond of Nulgath", qty: 1000 },
  { name: "Voucher of Nulgath", qty: 1 },
  { name: "Voucher of Nulgath (non-mem)", qty: 1 },
  { name: "Totem of Nulgath", qty: 100 },
  { name: "Gem of Nulgath", qty: 1000 },
  { name: "Blood Gem of the Archfiend", qty: 100 },
  { name: "Fiend Token", qty: 30 },
];

function held(name: string): number {
  return (bot.itemState(name) as { qty: number }).qty;
}

function missing(): { drop: Drop; held: number }[] {
  const out: { drop: Drop; held: number }[] = [];
  for (const drop of WANT) {
    const have = held(drop.name);
    if (have < drop.qty) out.push({ drop, held: have });
  }
  return out;
}

function shortfall(short: { drop: Drop; held: number }[]): string {
  return short.map((e) => e.drop.name + " " + e.held + "/" + e.drop.qty).join(", ");
}

const hasDrone = (bot.itemState(DRONE_PET) as { qty: number }).qty > 0;
const hasGift = (bot.itemState(BIRTHDAY_GIFT) as { qty: number }).qty > 0;
if (!hasDrone && !hasGift) {
  stopRun(
    "New Worlds, New Opportunities: needs Bounty Hunter's Drone Pet or Nulgath's Birthday Gift"
  );
}

const QUEST = hasDrone ? QUEST_DRONE : QUEST_GIFT;

let short = missing();
if (short.length === 0) {
  bot.notify("New Worlds, New Opportunities: whitelist already held");
} else {
  while (!bot.ShouldExit && short.length > 0) {
    bot.questPlan(
      QUEST,
      {
        "42575": [
          {
            farm: {
              item: 42575,
              qty: 2,
              monster: "Big Bad Boar",
              map: "greenguardwest",
              cell: "West12",
              source: "temp",
              pickup: 42575,
            },
          },
        ],
        "42574": [
          {
            farm: {
              item: 42574,
              qty: 3,
              monster: "Cyclops Warlord",
              map: "mobius",
              cell: "Slugfit",
              source: "temp",
              pickup: 42574,
            },
          },
        ],
        "38236": [
          {
            farm: {
              item: 38236,
              qty: 5,
              monster: "Slugfit",
              map: "mobius",
              cell: "Slugfit",
              source: "temp",
              pickup: 38236,
            },
          },
        ],
        "38238": [
          {
            farm: {
              item: 38238,
              qty: 5,
              monster: "Dark Makai",
              map: "tercessuinotlim",
              cell: "m2",
              source: "temp",
              pickup: 38238,
            },
          },
        ],
        "38239": [
          {
            farm: {
              item: 38239,
              qty: 3,
              monster: "Fire Imp",
              map: "hydra",
              cell: "Rune2",
              source: "temp",
              pickup: 38239,
            },
          },
        ],
      },
      { choice: 0 }
    );
    short = missing();
  }

  if (!bot.ShouldExit && short.length === 0) {
    bot.notify("New Worlds, New Opportunities: whitelist held");
  }
}
