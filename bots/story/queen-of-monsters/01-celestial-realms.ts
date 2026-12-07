/// name: Celestial Realm
/// desc: Complete A Theft of Light, the opening chapter of the Queen of Monsters saga: rungs 1 to 29 of slot 11.

const CR = "celestialrealm";
const RUINS = "lostruins";
const WAR = "lostruinswar";
const SPIRE = "infernalspire";
const CRASH = "crashsite";

const EMBERSEA_SHOP = 1100;
const FISHING_SHOP = 356;

// The whole chapter is slot 11, rungs 1-29: 4495 is rung 1, the two warlords are
// 13 and 15 (4509 is the *earlier* of the pair at 14), and the Infernal Spire
// from 5374 is 16 up to Malxas at 29. Every plan is guarded on its own rung, so
// a second run picks the chain up where it stands instead of walking the
// character back through the story from the first quest.
const SLOT = 11;
const LAST = 5387;
const LAST_RUNG = 29;

function behind(rung: number): boolean {
  return (bot.questValue(SLOT) as number) >= rung;
}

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

if (behind(LAST_RUNG)) {
  bot.notify("Celestial Realm: already complete (slot " + SLOT + " rung " + (bot.questValue(SLOT) as number) + ")");
} else {
  if (!behind(1)) {
    bot.questPlan(
      4495,
      {
        "30992": [{ farm: { item: 30992, monster: "Celestial Bird of Paradise", map: CR, source: "temp" } }],
        "30990": [{ gather: { id: 3698, map: CR } }],
        "30991": [{ farm: { item: 30991, monster: "Fallen Knight", map: CR, source: "temp" } }],
      },
      { choice: 0 }
    );
  }

  if (!behind(2)) {
    buy("embersea", EMBERSEA_SHOP, "Basic Guard Potion", 10);
    bot.questPlan(
      4496,
      {
        "30993": [{ farm: { item: 30993, monster: "Celestial Bird of Paradise", map: CR, source: "temp" } }],
        "30994": [{ farm: { item: 30994, monster: "Fallen Knight", map: CR, source: "temp" } }],
      },
      { choice: 0 }
    );
  }

  if (!behind(3)) {
    bot.questPlan(4497, {
      "31048": [{ gather: { id: 3696, map: CR } }],
    });
  }

  if (!behind(4)) {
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
      "30995": [{ farm: { item: 30995, monster: "Infernal Knight", map: CR, source: "temp" } }],
    });
  }

  if (!behind(5)) {
    bot.questPlan(4499, {
      "30996": [{ gather: { id: 3693, map: CR } }],
    });
  }

  if (!behind(6)) {
    bot.questPlan(4500, {
      "30997": [{ gather: { id: 3694, map: RUINS, qty: 3 } }],
      "30998": [{ farm: { item: 30998, monster: "Underworld Hound", map: RUINS, source: "temp" } }],
    });
  }

  if (!behind(7)) {
    bot.questPlan(4501, {
      "30999": [{ farm: { item: 30999, monster: "Fallen Knight", map: RUINS, source: "temp" } }],
    });
  }

  if (!behind(8)) {
    bot.questPlan(4502, {
      "31000": [{ farm: { item: 31000, monster: "Underworld Hound", map: RUINS, source: "temp" } }],
      "31001": [{ farm: { item: 31001, monster: "Infernal Imp", map: RUINS, source: "temp" } }],
      "31002": [{ farm: { item: 31002, monster: "Fallen Knight", map: RUINS, source: "temp" } }],
      "31003": [{ farm: { item: 31003, monster: "Infernal Knight", map: RUINS, source: "temp" } }],
    });
  }

  if (!behind(9)) {
    // Holy Oil is the fishing-shop row and needs Fishing rank 2, which is what
    // the run reads before it spends the trip.
    const oil = bot.itemState("Holy Oil") as { qty: number };
    if (oil.qty < 1) {
      const fishing = bot.rep("Fishing") as { found: boolean; rank: number };
      if (!fishing.found || fishing.rank < 2) {
        throw new Error(
          "Holy Oil needs Fishing rank 2 (current " + (fishing.found ? fishing.rank : "none") + ")"
        );
      }
    }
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
  }

  if (!behind(10)) {
    buy("embersea", EMBERSEA_SHOP, "Potent Guard Potion", 10);
    bot.questPlan(4504, {
      "31006": [{ farm: { item: 31006, monster: "Fallen Knight", map: RUINS, source: "temp" } }],
    });
  }

  if (!behind(11)) {
    bot.questPlan(4505, {
      "31049": [{ farm: { item: 31049, monster: "Fallen Knight", map: RUINS, source: "temp" } }],
      "31050": [{ farm: { item: 31050, monster: "Underworld Hound", map: RUINS, source: "temp" } }],
      "31051": [{ gather: { id: 3697, map: RUINS, qty: 5 } }],
    });
  }

  if (!behind(12)) {
    bot.questPlan(4506, {
      "31010": [{ gather: { id: 3695, map: RUINS } }],
    });
  }

  if (!behind(13)) {
    bot.questPlan(4507, {
      "31011": [{ farm: { item: 31011, monster: "Infernal Warlord", map: RUINS, source: "temp", timeout: 900 } }],
    });
  }

  // Slot order, not saga order: 4509 is rung 14 and 4508 is rung 15.
  if (!behind(14)) {
    bot.questPlan(4509, {
      "31054": [{ farm: { item: 31054, monster: "Infernal Imp", map: WAR, source: "temp" } }],
    });
  }

  if (!behind(15)) {
    bot.questPlan(
      4508,
      {
        "31012": [{ farm: { item: 31012, monster: "Diabolical Warlord", map: WAR, source: "temp", timeout: 900 } }],
      },
      { choice: 0 }
    );
  }

  // ---- The Infernal Spire, rungs 16-29. ----------------------------------
  //
  // A tower: the same monsters stand on several floors, and some drops belong to
  // one floor only. The reference pins those rooms (`r2`, `r7`, `r13`), and so
  // does this: without a cell the farm walks to whichever room holds the most
  // matches, which on the spire can be a floor that does not drop the thing the
  // quest is counting.
  if (!behind(16)) {
    bot.questPlan(5374, {
      "36414": [{ farm: { item: 36414, monster: "Fallen Knight", map: SPIRE, source: "temp" } }],
      "36415": [{ farm: { item: 36415, monster: "Underworld Hound", map: SPIRE, source: "temp" } }],
    });
  }

  if (!behind(17)) {
    bot.questPlan(5375, {
      "36416": [
        { farm: { item: 36416, monster: "Fallen Knight", map: SPIRE, cell: "r2", pad: "Left", source: "temp" } },
      ],
      "36417": [{ farm: { item: 36417, monster: "Underworld Hound", map: SPIRE, source: "temp" } }],
      "36418": [{ gather: { id: 4729, map: SPIRE } }],
      "36419": [{ gather: { id: 4730, map: SPIRE } }],
    });
  }

  if (!behind(18)) {
    bot.questPlan(5376, {
      "36420": [{ farm: { item: 36420, monster: "Helzekiel", map: SPIRE, source: "temp", timeout: 900 } }],
    });
  }

  if (!behind(19)) {
    bot.questPlan(5377, {
      "36421": [
        { farm: { item: 36421, monster: "Dungeon Fiend", map: SPIRE, cell: "r7", pad: "Left", source: "temp" } },
      ],
      "36422": [
        { farm: { item: 36422, monster: "Dungeon Fiend", map: SPIRE, cell: "r7", pad: "Left", source: "temp" } },
      ],
      "36423": [
        { farm: { item: 36423, monster: "Infernal Hound", map: SPIRE, cell: "r7", pad: "Left", source: "temp" } },
      ],
    });
  }

  if (!behind(20)) {
    bot.questPlan(5378, {
      "36424": [{ gather: { id: 4731, map: SPIRE, qty: 6 } }],
    });
  }

  if (!behind(21)) {
    bot.questPlan(5379, {
      "36425": [{ farm: { item: 36425, monster: "Dungeon Fiend", map: SPIRE, source: "temp" } }],
      "36426": [{ gather: { id: 4732, map: SPIRE, qty: 6 } }],
    });
  }

  if (!behind(22)) {
    bot.questPlan(5380, {
      "36427": [{ farm: { item: 36427, monster: "Garvodeus", map: SPIRE, source: "temp", timeout: 900 } }],
    });
  }

  if (!behind(23)) {
    bot.questPlan(5381, {
      "36428": [
        { farm: { item: 36428, monster: "Fallen Knight", map: SPIRE, cell: "r13", pad: "Left", source: "temp" } },
      ],
      "36429": [
        { farm: { item: 36429, monster: "Fallen Knight", map: SPIRE, cell: "r13", pad: "Left", source: "temp" } },
      ],
      "36430": [{ farm: { item: 36430, monster: "Infernal Imp", map: SPIRE, source: "temp" } }],
    });
  }

  if (!behind(24)) {
    bot.questPlan(5382, {
      "36431": [{ gather: { id: 4733, map: SPIRE } }],
    });
  }

  if (!behind(25)) {
    bot.questPlan(5383, {
      "36432": [{ gather: { id: 4734, map: SPIRE, qty: 4 } }],
    });
  }

  if (!behind(26)) {
    bot.questPlan(5384, {
      "36433": [{ farm: { item: 36433, monster: "Azkorath", map: SPIRE, source: "temp", timeout: 900 } }],
    });
  }

  if (!behind(27)) {
    bot.questPlan(5385, {
      "36434": [{ farm: { item: 36434, monster: "Infernal Knight", map: SPIRE, source: "temp" } }],
      "36435": [{ farm: { item: 36435, monster: "Grievous Fiend", map: SPIRE, source: "temp" } }],
    });
  }

  if (!behind(28)) {
    bot.questPlan(5386, {
      "36436": [{ gather: { id: 4735, map: SPIRE } }],
    });
  }

  if (!behind(29)) {
    bot.questPlan(5387, {
      "36437": [{ farm: { item: 36437, monster: "Malxas", map: SPIRE, source: "temp", timeout: 1800 } }],
    });
  }

  if (bot.quest(LAST).done() || behind(LAST_RUNG)) {
    bot.notify("Celestial Realm complete");
  } else {
    stopRun(
      "celestial realm: the chain stopped at slot " + SLOT + " rung " + (bot.questValue(SLOT) as number) + " of " + LAST_RUNG
    );
  }
}
