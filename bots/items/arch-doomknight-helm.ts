/// name: Arch DoomKnight Helm
/// desc: Quest 6798 and the three quests under it, for the helm Verus DoomKnight's 9414 wants.

const HELM = 47838;
const HELM_CHOICE = 2;

// The four pieces are one ladder on quest slot 301: Gathering Power is value 1,
// Death's Door 2, Chaotic Lords 3 and A Means to an End 4. The first three rungs
// each pay a cosmetic of their own - the cape, then a blade, then a sword - and
// re-running a rung is hours of work for a piece already in the bag. So the
// ladder decides which rungs still need doing, not "do I hold the helm".
const LADDER = 301;

const CAPE = 47839;
const DEATH_ROWS = [47840, 47841];
const LORD_ROWS = [47842, 47843];

function behind(value: number): boolean {
  return (bot.questValue(LADDER) as number) >= value;
}

// Owned is bag or bank: a piece the player banked is still a piece they have,
// and farming a rung for it a second time is the same waste as never checking.
function ownsPiece(id: number): boolean {
  const record = bot.itemState(id) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

function holdsAnyOf(ids: number[]): boolean {
  for (const id of ids) {
    if (ownsPiece(id)) return true;
  }
  return false;
}

const UNDERB = "battleunderb";
const ENERGY = 11285;

// Undead Energy does not drop until the Blinding Light of Destiny chain has
// opened it (quest 2084). 2066 and 2067 are shop hand-ins; 2082/2083 are
// repeatable and share slot 78 with the rest of that chain, so only the sweep
// can run them.
function unlockUndeadEnergy(): void {
  if (!bot.quest(2066).done()) {
    buyStock(276, "doomwood", 8687, "Blinding Light of Destiny Handle", 1);
    bot.questPlan(2066, {});
  }
  if (!bot.quest(2067).done()) {
    buyStock(276, "doomwood", 7691, "Bonegrinder Medal", 1);
    bot.questPlan(2067, {});
  }
  if (bot.quest(2084).done()) return;

  bot.quest.register([2082, 2083], { choice: 0 });
  bot.farm({
    item: 12184,
    qty: 100,
    monster: "*",
    map: UNDERB,
    noProgressTimeout: 0,
    notify: "spirit orb {held}/{qty}",
  });
  bot.quest.unregister([2082, 2083]);

  bot.questPlan(2084, {
    "18350": [{ farm: { item: 18350, monster: "Ephemerite", map: "timevoid", source: "temp" } }],
  });
}

if (ownsPiece(HELM)) {
  bot.notify("Arch DoomKnight Helm already held");
} else {
  if (!behind(1) || !behind(4)) unlockUndeadEnergy();

  // Gathering Power: the cape. This is the rung the report came from - the cape
  // was already in the bag and the run was farming 500 Human Souls for it again.
  if (behind(1) || holdsAnyOf([CAPE])) {
    bot.notify("Arch DoomKnight Helm: Gathering Power already done");
  } else {
    bot.questPlan(
      6795,
      {
        "47827": [
          { farm: { item: 47827, monster: "*", map: "noxustower", cell: "r13", noProgressTimeout: 0 } },
        ],
        "47829": [{ farm: { item: 47829, monster: "Water Draconian", map: "lair" } }],
        "11285": [{ farm: { item: ENERGY, monster: "*", map: UNDERB, noProgressTimeout: 0 } }],
      },
      { choice: 0 }
    );
  }

  // Death's Door: a blade of its own, and the second rung.
  if (behind(2) || holdsAnyOf(DEATH_ROWS)) {
    bot.notify("Arch DoomKnight Helm: Death's Door already done");
  } else {
    bot.questPlan(
      6796,
      {
        "47830": [{ farm: { item: 47830, monster: "Death", map: "shadowattack", cell: "Boss", timeout: 900 } }],
        "47831": [
          {
            farm: {
              item: 47831,
              monster: "Death",
              map: "shadowattack",
              cell: "Boss",
              timeout: 900,
              noProgressTimeout: 0,
            },
          },
        ],
      },
      { choice: 0 }
    );
  }

  // stormtemple jails the arrival frame below its own unlock (quest 2814).
  openQuestSlot("arch doomknight helm", 117, 17);

  // Chaotic Lords: twelve monsters, fourteen items - Escherion pays two rows.
  if (behind(3) || holdsAnyOf(LORD_ROWS)) {
    bot.notify("Arch DoomKnight Helm: Chaotic Lords already done");
  } else {
    bot.questPlan(
      6797,
      {
        "20920": [
          { farm: { item: 20920, monster: "Chaos Lord Xiang", map: "mirrorportal", cell: "r4", timeout: 900 } },
        ],
        "7204": [{ farm: { item: 7204, monster: "Tibicenas", map: "djinn", timeout: 900 } }],
        "16870": [{ farm: { item: 16870, monster: "Chaos Lord Lionfang", map: "stormtemple" } }],
        "10216": [{ farm: { item: 10216, monster: "Khasaanda", map: "dreamnexus", timeout: 900 } }],
        "5259": [{ farm: { item: 5259, monster: "Kimberly", map: "palooza" } }],
        "20685": [{ farm: { item: 20685, monster: "Chaos Lord Alteon", map: "swordhavenfalls" } }],
        "25286": [
          { farm: { item: 25286, monster: "Champion of Chaos", map: "ultradrakath", timeout: 1800 } },
        ],
        "1172": [
          { farm: { item: 1172, monster: "Escherion", blockers: "Staff of Inversion", map: "escherion", cell: "Boss", timeout: 900 } },
        ],
        "6230": [{ farm: { item: 6230, monster: "Ledgermayne", map: "ledgermayne", timeout: 900 } }],
        "4855": [{ farm: { item: 4855, monster: "Wolfwing", map: "wolfwing", timeout: 900 } }],
        "47832": [
          {
            farm: {
              item: 47832,
              monster: "Escherion", blockers: "Staff of Inversion",
              map: "escherion",
              cell: "Boss",
              timeout: 900,
              noProgressTimeout: 0,
            },
          },
        ],
        "30617": [{ farm: { item: 30617, monster: "Chaos Lord Iadoa", map: "timespace", timeout: 900 } }],
        "1756": [
          { farm: { item: 1756, monster: "Vath", map: "stalagbite", cell: "r2", timeout: 900 } },
        ],
        "2238": [
          { farm: { item: 2238, monster: "Kitsune", map: "kitsune", cell: "Boss", timeout: 900 } },
        ],
      },
      { choice: 0 }
    );
  }

  // A Means to an End. The helm is the third reward row; the armor and the open
  // helm before it each cost another run of this same list.
  bot.questPlan(
    6798,
    {
      "8543": [{ farm: { item: 8543, monster: "Skeletal Fire Mage", map: "shadowfallwar" } }],
      "11285": [{ farm: { item: ENERGY, monster: "*", map: UNDERB, noProgressTimeout: 0 } }],
      "30618": [
        { farm: { item: 30618, monster: "Ultra Vordred", map: "epicvordred", timeout: 1800 } },
      ],
      "30628": [
        { farm: { item: 30628, monster: "ULTRA Sepulchure", map: "sepulchurebattle", timeout: 1800 } },
      ],
      "38357": [{ farm: { item: 38357, monster: "Dark Sepulchure", map: "sepulchure", timeout: 900 } }],
      "47833": [{ farm: { item: 47833, monster: "Reaper", map: "thevoid", timeout: 900 } }],
      "47834": [
        { farm: { item: 47834, monster: "Desolich", map: "desolich", timeout: 900 } },
      ],
    },
    { choice: HELM_CHOICE }
  );

  if (!ownsPiece(HELM)) stopRun("arch doomknight helm: 6798 turned in without the helm in the bag");
  bot.notify("Arch DoomKnight Helm obtained");
}
