/// name: Celestial Realm
/// desc: Complete A Theft of Light, the opening chapter of the Queen of Monsters saga.

const CR = "celestialrealm";
const RUINS = "lostruins";
const WAR = "lostruinswar";
const SPIRE = "infernalspire";
const CRASH = "crashsite";

const EMBERSEA_SHOP = 1100;
const FISHING_SHOP = 356;

const LAST = 5387;

function buy(map: string, shop: number, name: string, qty: number): void {
  const held = bot.itemState(name) as { qty: number };
  if (held.qty >= qty) return;

  bot.travel(map);
  const bought = bot.buyItemState(shop, name, qty - held.qty) as {
    ok: boolean;
    status: string;
    after: number;
  };
  if (!bought.ok || bought.after < qty) {
    throw new Error("buy " + name + " x" + qty + " from shop " + shop + ": " + bought.status);
  }
}

if (!bot.quest(LAST).done()) {
  if (!bot.quest(4503).done()) {
    const oil = bot.itemState("Holy Oil") as { qty: number };
    if (oil.qty < 1) {
      const fishing = bot.rep("Fishing") as { found: boolean; rank: number };
      if (!fishing.found || fishing.rank < 2) {
        throw new Error(
          "Holy Oil needs Fishing rank 2 (current " +
            (fishing.found ? fishing.rank : "none") +
            ")"
        );
      }
    }
  }

  bot.questPlan(4495, {
    "30992": [
      {
        farm: {
          item: 30992,
          monster: "Celestial Bird of Paradise",
          map: CR,
          source: "temp",
        },
      },
    ],
    "30990": [{ gather: { id: 3698, map: CR } }],
    "30991": [
      { farm: { item: 30991, monster: "Fallen Knight", map: CR, source: "temp" } },
    ],
  });

  buy("embersea", EMBERSEA_SHOP, "Basic Guard Potion", 10);
  bot.questPlan(4496, {
    "30993": [
      {
        farm: {
          item: 30993,
          monster: "Celestial Bird of Paradise",
          map: CR,
          source: "temp",
        },
      },
    ],
    "30994": [
      { farm: { item: 30994, monster: "Fallen Knight", map: CR, source: "temp" } },
    ],
  });

  bot.questPlan(4497, {
    "31048": [{ gather: { id: 3696, map: CR } }],
  });

  if (!bot.quest(4498).done()) {
    const quest = bot.quest(4498);
    if (!quest.active()) quest.accept();
    const decoder = (quest.info().turnin || []).find((req) => req.id === 4733);
    if (!decoder || (decoder.have ?? 0) < decoder.need) {
      bot.farm({ item: 30995, monster: "Infernal Knight", map: CR, qty: 1, source: "temp" });
      bot.gatherState(106, CRASH, 1, 4498);
      const claimed = bot.pickupNow(4733) as { reason: string };
      const held = bot.itemState(4733) as { presence: string };
      if (held.presence !== "present") {
        throw new Error("Dwakel Decoder not claimed: " + claimed.reason);
      }
    }
    bot.questPlan(4498, {
      "30995": [
        { farm: { item: 30995, monster: "Infernal Knight", map: CR, source: "temp" } },
      ],
    });
  }

  bot.questPlan(4499, {
    "30996": [{ gather: { id: 3693, map: CR } }],
  });

  bot.questPlan(4500, {
    "30997": [{ gather: { id: 3694, map: RUINS, qty: 3 } }],
    "30998": [
      { farm: { item: 30998, monster: "Underworld Hound", map: RUINS, source: "temp" } },
    ],
  });

  bot.questPlan(4501, {
    "30999": [
      { farm: { item: 30999, monster: "Fallen Knight", map: RUINS, source: "temp" } },
    ],
  });

  bot.questPlan(4502, {
    "31000": [
      { farm: { item: 31000, monster: "Underworld Hound", map: RUINS, source: "temp" } },
    ],
    "31001": [
      { farm: { item: 31001, monster: "Infernal Imp", map: RUINS, source: "temp" } },
    ],
    "31002": [
      { farm: { item: 31002, monster: "Fallen Knight", map: RUINS, source: "temp" } },
    ],
    "31003": [
      { farm: { item: 31003, monster: "Infernal Knight", map: RUINS, source: "temp" } },
    ],
  });

  buy("fishing", FISHING_SHOP, "Holy Oil", 1);
  bot.questPlan(
    4503,
    {
      "31004": [
        {
          farm: {
            item: 31004,
            id: 8,
            monster: "Fallen Knight",
            map: RUINS,
            source: "temp",
            pickup: 31004,
          },
        },
      ],
    },
    { choice: 0 }
  );

  buy("embersea", EMBERSEA_SHOP, "Potent Guard Potion", 10);
  bot.questPlan(4504, {
    "31006": [
      { farm: { item: 31006, monster: "Fallen Knight", map: RUINS, source: "temp" } },
    ],
  });

  bot.questPlan(4505, {
    "31049": [
      { farm: { item: 31049, monster: "Fallen Knight", map: RUINS, source: "temp" } },
    ],
    "31050": [
      { farm: { item: 31050, monster: "Underworld Hound", map: RUINS, source: "temp" } },
    ],
    "31051": [{ gather: { id: 3697, map: RUINS, qty: 5 } }],
  });

  bot.questPlan(4506, {
    "31010": [{ gather: { id: 3695, map: RUINS } }],
  });

  bot.questPlan(4507, {
    "31011": [
      { farm: { item: 31011, monster: "Infernal Warlord", map: RUINS, source: "temp" } },
    ],
  });

  bot.questPlan(4509, {
    "31054": [
      { farm: { item: 31054, monster: "Infernal Imp", map: WAR, source: "temp" } },
    ],
  });

  bot.questPlan(
    4508,
    {
      "31012": [
        {
          farm: {
            item: 31012,
            monster: "Diabolical Warlord",
            map: WAR,
            source: "temp",
          },
        },
      ],
    },
    { choice: 0 }
  );

  bot.questPlan(5374, {
    "36414": [
      { farm: { item: 36414, monster: "Fallen Knight", map: SPIRE, source: "temp" } },
    ],
    "36415": [
      { farm: { item: 36415, monster: "Underworld Hound", map: SPIRE, source: "temp" } },
    ],
  });

  bot.questPlan(5375, {
    "36416": [
      { farm: { item: 36416, monster: "Fallen Knight", map: SPIRE, source: "temp" } },
    ],
    "36417": [
      { farm: { item: 36417, monster: "Underworld Hound", map: SPIRE, source: "temp" } },
    ],
    "36418": [{ gather: { id: 4729, map: SPIRE } }],
    "36419": [{ gather: { id: 4730, map: SPIRE } }],
  });

  bot.questPlan(5376, {
    "36420": [
      { farm: { item: 36420, monster: "Helzekiel", map: SPIRE, source: "temp" } },
    ],
  });

  bot.questPlan(5377, {
    "36421": [
      { farm: { item: 36421, monster: "Dungeon Fiend", map: SPIRE, source: "temp" } },
    ],
    "36422": [
      { farm: { item: 36422, monster: "Dungeon Fiend", map: SPIRE, source: "temp" } },
    ],
    "36423": [
      { farm: { item: 36423, monster: "Infernal Hound", map: SPIRE, source: "temp" } },
    ],
  });

  bot.questPlan(5378, {
    "36424": [{ gather: { id: 4731, map: SPIRE, qty: 6 } }],
  });

  bot.questPlan(5379, {
    "36425": [
      { farm: { item: 36425, monster: "Dungeon Fiend", map: SPIRE, source: "temp" } },
    ],
    "36426": [{ gather: { id: 4732, map: SPIRE, qty: 6 } }],
  });

  bot.questPlan(5380, {
    "36427": [
      { farm: { item: 36427, monster: "Garvodeus", map: SPIRE, source: "temp" } },
    ],
  });

  bot.questPlan(5381, {
    "36428": [
      { farm: { item: 36428, monster: "Fallen Knight", map: SPIRE, source: "temp" } },
    ],
    "36429": [
      { farm: { item: 36429, monster: "Fallen Knight", map: SPIRE, source: "temp" } },
    ],
    "36430": [
      { farm: { item: 36430, monster: "Infernal Imp", map: SPIRE, source: "temp" } },
    ],
  });

  bot.questPlan(5382, {
    "36431": [{ gather: { id: 4733, map: SPIRE } }],
  });

  bot.questPlan(5383, {
    "36432": [{ gather: { id: 4734, map: SPIRE, qty: 4 } }],
  });

  bot.questPlan(5384, {
    "36433": [
      { farm: { item: 36433, monster: "Azkorath", map: SPIRE, source: "temp" } },
    ],
  });

  bot.questPlan(5385, {
    "36434": [
      { farm: { item: 36434, monster: "Infernal Knight", map: SPIRE, source: "temp" } },
    ],
    "36435": [
      { farm: { item: 36435, monster: "Grievous Fiend", map: SPIRE, source: "temp" } },
    ],
  });

  bot.questPlan(5386, {
    "36436": [{ gather: { id: 4735, map: SPIRE } }],
  });

  bot.questPlan(5387, {
    "36437": [
      { farm: { item: 36437, monster: "Malxas", map: SPIRE, source: "temp" } },
    ],
  });

  bot.notify("Celestial Realm complete");
}
