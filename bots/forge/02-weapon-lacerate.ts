/// name: Lacerate
/// desc: Unlock the Lacerate Forge weapon enhancement.

const QUEST = 8739;
const UNLOCK = 92;
const LEVEL = 40;
const RANK = 5;

const MATERIALS = [1196, 1532, 1576, 1581];

function isOwned(item: number): boolean {
  const state = bot.itemState(item) as { presence: string; banked: string };
  return state.presence === "present" || state.banked === "present";
}

function claimReward(item: number, quest: number): void {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const state = bot.itemState(item) as { presence: string };
    if (state.presence === "present") return;
    const claim = bot.pickupNow(item) as { ok: boolean };
    if (claim.ok) return;
  }
  stopRun("lacerate: quest " + quest + " pays item " + item + " and it is neither in the bag nor on the floor");
}

function hitJob(): void {
  if (bot.quest(UNLOCK).done()) return;
  bot.questPlan(90, {
    "435": [
      {
        farm: {
          item: 435,
          pickup: 435,
          monster: "Shark Bait",
          cell: "End",
          map: "pirates",
          source: "temp",
        },
      },
    ],
  });
  bot.questPlan(91, {
    "42651": [
      {
        farm: {
          item: 42651,
          pickup: 42651,
          monster: "Kittarian",
          cell: "West1",
          map: "greenguardwest",
          source: "temp",
        },
      },
    ],
    "42652": [
      {
        farm: {
          item: 42652,
          pickup: 42652,
          monster: "River Fishman",
          cell: "West9",
          map: "greenguardwest",
          source: "temp",
        },
      },
    ],
    "42653": [
      {
        farm: {
          item: 42653,
          pickup: 42653,
          monster: "Slime",
          cell: "West10",
          map: "greenguardwest",
          source: "temp",
        },
      },
    ],
    "42654": [
      {
        farm: {
          item: 42654,
          pickup: 42654,
          monster: "Frogzard",
          cell: "West3",
          map: "greenguardwest",
          source: "temp",
        },
      },
    ],
    "42655": [
      {
        farm: {
          item: 42655,
          pickup: 42655,
          monster: "Big Bad Boar",
          cell: "West12",
          map: "greenguardwest",
          source: "temp",
        },
      },
    ],
  });
  bot.questPlan(92, {
    "42649": [
      {
        farm: {
          item: 42649,
          pickup: 42649,
          monster: "Breken the Vile",
          cell: "West5",
          map: "greenguardwest",
          source: "temp",
        },
      },
    ],
    "42650": [
      {
        farm: {
          item: 42650,
          pickup: 42650,
          monster: "Ogug Stoneaxe",
          cell: "West11",
          map: "greenguardwest",
          source: "temp",
        },
      },
    ],
  });
}

function horcCleaver(): void {
  if (!bot.quest(279).done()) bot.questPlan(
    279,
    {
      "1204": [
        {
          farm: {
            item: 1204,
            pickup: 1204,
            monster: "Horc Master",
            cell: "r3",
            map: "warhorc",
            source: "temp",
          },
        },
      ],
    },
    { choice: 0 }
  );
  claimReward(1196, 279);
}

function swordInStone(): void {
  if (!bot.quest(316).done()) bot.questPlan(
    316,
    {

      "1567": [{ gather: { id: 54, map: "greenguardeast", qty: 7 } }],
      "8703": [
        {
          farm: {
            item: 8703,
            pickup: 8703,
            monster: "Spider",
            map: "greenguardeast",
            source: "temp",
          },
        },
      ],
    },
    { choice: 0 }
  );
  claimReward(1532, 316);
}

function blackKnightOrb(): void {
  if (!bot.quest(318).done()) bot.questPlan(
    318,
    {
      "1577": [
        {
          farm: {
            item: 1577,
            pickup: 1577,
            monster: "Gell Oh No",
            map: "well",
            source: "temp",
          },
        },
      ],
      "1578": [
        {
          farm: {
            item: 1578,
            pickup: 1578,
            monster: "Greenguard Dragon",
            map: "greendragon",
            source: "temp",
          },
        },
      ],
      "1579": [
        {
          farm: {
            item: 1579,
            pickup: 1579,
            monster: "Deathgazer",
            map: "deathgazer",
            source: "temp",
          },
        },
      ],
      "1580": [
        {
          farm: {
            item: 1580,
            pickup: 1580,
            monster: "GreenGuard Basilisk",
            map: "trunk",
            source: "temp",
          },
        },
      ],
    },
    { choice: 0 }
  );
  claimReward(1576, 318);
}

function forestAxe(): void {
  if (!bot.quest(301).done()) bot.questPlan(
    301,
    {

      "1548": [{ gather: { id: 55, map: "farm", qty: 4 } }],
      "15199": [
        {
          farm: {
            item: 15199,
            pickup: 15199,
            monster: "Mosquito",
            map: "farm",
            source: "temp",
          },
        },
      ],
    },
    { choice: 0 }
  );
  claimReward(1581, 301);
}

function unlock(): void {
  hitJob();

  bot.notify("Lacerate: the four materials");
  if (!isOwned(1196)) horcCleaver();
  if (!isOwned(1532)) swordInStone();
  if (!isOwned(1576)) blackKnightOrb();
  if (!isOwned(1581)) forestAxe();

  for (const item of MATERIALS) bot.ensureItemState(item, 1);

  bot.questPlan(QUEST, {
    "369": [
      {
        farm: {
          item: 369,
          monster: "Kuro",
          cell: "End",
          map: "river",
          notify: "Lacerate: Kuro's Wrath",
        },
      },
    ],
    "62": [
      {
        farm: {
          item: 62,
          monster: "Big Jack Sprat",
          cell: "End",
          map: "graveyard",
          notify: "Lacerate: Undead Plague Spear",
        },
      },
    ],
  });
  bot.notify("Lacerate unlocked");
}

if (bot.quest(QUEST).done()) {
  bot.notify("Lacerate is already unlocked");
} else {
  requireLevel("lacerate", LEVEL);
  requireRank("lacerate", "Blacksmithing", RANK);
  unlock();
}
