/// name: Frost SpiritReaver
/// desc: The Glaceran class end to end: the Frost Sigil, the Fallen Scythe, the Kyanos tokens, then Ice-Ninth x9 and Glaceran Attunement x15 into Ice See You.

const CLASS = 59178;
const ICE_NINTH = 59215;
const ATTUNEMENT = 59216;

// What the three quests ask you to *hold*, never consume.
const FROST_SIGIL = 25464;
const FALLEN_SCYTHE = 27776;
const FROST_SLAYER = 39011;
const ENVOY = 58261;
const FAVORED = "Favored of Kyanos";
const CRYOMANCER = 27525;

// What the two repeatables eat.
const ICE_DIAMOND = 52568;
const NORTHERN_CROWN = 48412;
const ICE_NEEDLE = 46533;
const GLACIAL_CRYSTAL = 32851;
const ICE_SPIKE = 46053;
const ICE_SPLINTER = 46054;
const NECROTIC_ORB = 46055;
const FROZEN_COAL = 52570;

// The reward rows are choose-one groups with cosmetics beside the counter, so the
// choice has to name the counter by id. Cold Hearted pays Ice-Ninth as row four;
// Cold Blooded pays Glaceran Attunement as row three.
const NINTH_ROW = 59215;
const ATTUNEMENT_ROW = 59216;

const COLD_HEARTED = 7920; // 3 Ice Diamond + 1 Northern Crown + 30 Ice Needle -> Ice-Ninth
const COLD_BLOODED = 7921; // 100 Glacial Crystal + 20 Ice Spike + 20 Ice Splinter + 2 Necrotic Orb
const ICE_SEE_YOU = 7922; // 9 Ice-Ninth + 15 Glaceran Attunement -> the class
const DIAMOND_TRADE = 7279; // 10 Frozen Coal -> 1 Ice Diamond

const ICEDUNGEON = "icedungeon";
const GLACERA = "glacera";
const SIGIL_SHOP = 2295; // the row Cryomancer opens
const SCYTHE_SHOP = 1055;
const KYANOS_SHOP = 1948;

// The icedungeon tables, and what one turn-in of each pays. Each leg is one
// "Defeated" counter and the monster that pays it.
//
// Legs are farmed by *requirement*, not by `kill`: a kill fights whatever stands
// in the cell the character is already in, and the arrival cell of the icedungeon
// is `Enter`, where no token monster stands — that is what stopped the first run
// with "no Frosted Banshee in cell Enter". A farm names the requirement, so the
// engine walks to the room that holds the monster and counts the counter.
type TokenQuest = {
  quest: number;
  token: number;
  need: number;
  legs: Array<{ item: number; monster: string }>;
};

const TOKENS: TokenQuest[] = [
  {
    quest: 7838,
    token: 58238,
    need: 75,
    legs: [
      { item: 58226, monster: "Frosted Banshee" },
      { item: 58227, monster: "Frozen Undead" },
      { item: 58228, monster: "Ice Symbiote" },
    ],
  },
  {
    quest: 7839,
    token: 58239,
    need: 45,
    legs: [
      { item: 58229, monster: "Spirit of Ice" },
      { item: 58230, monster: "Ice Crystal" },
      { item: 58231, monster: "Frigid Spirit" },
    ],
  },
  {
    quest: 7840,
    token: 58240,
    need: 30,
    legs: [
      { item: 58232, monster: "Living Ice" },
      { item: 58233, monster: "Crystallized Elemental" },
      { item: 58234, monster: "Frozen Demon" },
    ],
  },
  {
    quest: 7841,
    token: 58241,
    need: 15,
    legs: [
      { item: 58235, monster: "Image of Glace" },
      { item: 58236, monster: "Abel" },
      { item: 58237, monster: "Shade of Kyanos" },
    ],
  },
];

const WANT_NINTH = 9;
const WANT_ATTUNEMENT = 15;
const LEVEL = 60;

// Rounds of fighting with nothing gained before the run calls it stuck.
const STALL_ROUNDS = 40;

function count(id: number): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

// Owned is bag or bank: every one of these is an accept requirement, and a
// banked sigil still opens the quest.
function owns(idOrName: number | string): boolean {
  const record = bot.itemState(idOrName) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

// One token leg: the counter is a temp the quest banks on the kill, so a leg is
// only working if that counter moves. The room is read first, because a monster
// that is not in the room at all leaves the avatar standing in an empty cell with
// nothing to hit — and that reads on the phone as "it is not attacking".
function legFarm(leg: { item: number; monster: string }): void {
  // Travel first: `locate` is a read of the room the avatar is standing in, and a
  // run that starts in a house or a shop reads that room instead. The first
  // version of this check read `house` and reported the icedungeon as empty.
  bot.travel(ICEDUNGEON);
  const room = bot.locate(leg.monster) as {
    found: boolean;
    map?: string;
    cells?: { cell: string; count: number }[];
  };
  if (!room.found) {
    const seen = (room.cells ?? [])
      .map((one) => one.cell + "(" + one.count + ")")
      .join(" ");
    stopRun(
      "frost spiritreaver: no " +
        leg.monster +
        " anywhere in " +
        (room.map || ICEDUNGEON) +
        " (cells: " +
        (seen === "" ? "the room has no monsters" : seen) +
        ") — the screen behind it is gated, or the name is not the client's"
    );
  }
  const before = count(leg.item);
  bot.farm({
    item: leg.item,
    monster: leg.monster,
    map: ICEDUNGEON,
    source: "temp",
    timeout: 900,
  });
  if (count(leg.item) <= before) {
    stopRun(
      "frost spiritreaver: the " +
        leg.monster +
        " kill paid no " +
        leg.item +
        " counter — the token quest that banks it is not the one running"
    );
  }
}

function one(req: number, steps: PlanStep[]): QuestPlanHandlers {
  const handlers: QuestPlanHandlers = {};
  handlers[String(req)] = steps;
  return handlers;
}

// A merge row bought by name: the Kyanos and scythe shops were never dumped, so
// the row is asked for as the player would and read back from the bag. A row
// that refuses fails here, named, rather than later on a missing piece.
function buyNamed(shop: number, map: string, name: string): void {
  bot.travel(map);
  const trade = bot.buyItemState(shop, name, 1) as { ok: boolean; status: string };
  if (!trade.ok || !owns(name)) {
    stopRun("frost spiritreaver: shop " + shop + " in " + map + " would not give the " + name + " (" + trade.status + ")");
  }
}

if (owns(CLASS)) {
  bot.notify("Frost SpiritReaver: already in the bag");
} else {
  requireLevel("frost spiritreaver", LEVEL);

  const glacera = bot.rep("Glacera") as { found: boolean; rank: number };
  if (!glacera.found || glacera.rank < 10) {
    stopRun(
      "frost spiritreaver: Cold Blooded wants Glacera rank 10 and this character is rank " +
        (glacera.found ? glacera.rank : 0) +
        " — run bots/rep/glacera.ts first"
    );
  }
  // The saga chapter that opens the icedungeon counters and the token tables.
  if (!bot.quest(7837).done()) {
    stopRun("frost spiritreaver: the Ice Dungeon is not finished — run bots/story/glacera/06-ice-dungeon.ts first");
  }
  if (!owns(CRYOMANCER)) {
    stopRun("frost spiritreaver: the Frost Sigil row wants Cryomancer — run bots/class/cryomancer.ts first");
  }

  // The Frost Sigil: one buy, and the row only exists while Cryomancer is held.
  if (!owns(FROST_SIGIL)) {
    bot.travel(ICEDUNGEON);
    const trade = bot.buyItemState(SIGIL_SHOP, FROST_SIGIL, 1) as { ok: boolean; status: string };
    if (!trade.ok || !owns(FROST_SIGIL)) {
      stopRun("frost spiritreaver: shop " + SIGIL_SHOP + " in " + ICEDUNGEON + " would not give the Frost Sigil (" + trade.status + ")");
    }
    bot.notify("Frost SpiritReaver: Frost Sigil in the bag");
  }

  // The Fallen Scythe: Karok's gem, then the four merges that turn it into one.
  if (!owns(FALLEN_SCYTHE)) {
    bot.farm({
      itemName: "Karok's Glaceran Gem",
      qty: 1,
      monster: "Karok The Fallen",
      map: "northstar",
      timeout: 1800,
      noProgressTimeout: 0,
    });
    buyNamed(SCYTHE_SHOP, GLACERA, "Scythe of Vengeance");
    buyNamed(SCYTHE_SHOP, GLACERA, "Cold Scythe of Vengeance");
    buyNamed(SCYTHE_SHOP, GLACERA, "Frigid Scythe of Vengeance");
    buyNamed(SCYTHE_SHOP, GLACERA, "Fallen Scythe of Vengeance");
    bot.notify("Frost SpiritReaver: Fallen Scythe of Vengeance in the bag");
  }

  // The Kyanos tokens. Four repeatable tables in the icedungeon, one per pair of
  // Kyanos rows; registered so the sweep hands each in as its counters fill.
  if (!owns(ENVOY)) {
    // Tables still short, walked by hand: `bot.*` inside a native
    // filter/some/reduce callback cannot be suspended, so no callbacks here.
    const short: typeof TOKENS = [];
    for (const token of TOKENS) {
      if (count(token.token) < token.need) short.push(token);
    }
    if (short.length > 0) {
      const quests: number[] = [];
      for (const token of short) quests.push(token.quest);
      bot.quest.register(quests, { choice: 0, interval: 0 });
      let before = 0;
      for (const token of short) before += count(token.token);
      let stalled = 0;
      try {
        let filled = false;
        while (!filled) {
          filled = true;
          for (const token of short) {
            if (count(token.token) >= token.need) continue;
            filled = false;
            for (const leg of token.legs) {
              legFarm(leg);
            }
          }
          let total = 0;
          for (const token of short) total += count(token.token);
          if (total > before) {
            stalled = 0;
            before = total;
          } else {
            stalled += 1;
            if (stalled >= STALL_ROUNDS) {
              stopRun(
                "frost spiritreaver: the icedungeon token tables gained nothing in " + STALL_ROUNDS + " rounds"
              );
            }
          }
        }
      } finally {
        bot.quest.unregister(quests);
      }
    }

    if (!owns(FAVORED)) buyNamed(KYANOS_SHOP, ICEDUNGEON, FAVORED);
    buyNamed(KYANOS_SHOP, ICEDUNGEON, "Envoy of Kyanos");
    if (!owns(ENVOY)) stopRun("frost spiritreaver: the Envoy of Kyanos did not land");
    bot.notify("Frost SpiritReaver: Envoy of Kyanos in the bag");
  }

  // The FrostSlayer off Enfield in the iceplane: the Cold Blooded accept row.
  if (!owns(FROST_SLAYER)) {
    bot.farm({ item: FROST_SLAYER, qty: 1, monster: "Enfield", map: "iceplane", timeout: 900, noProgressTimeout: 0 });
    if (!owns(FROST_SLAYER)) stopRun("frost spiritreaver: the FrostSlayer did not drop from Enfield");
  }

  // Ice-Ninth: three Ice Diamonds, one Northern Crown and thirty Ice Needles a
  // turn-in. The diamonds come from the Frozen Coal trade, so they are stocked
  // before each round rather than farmed inside the plan.
  let ninths = count(ICE_NINTH);
  while (ninths < WANT_NINTH) {
    while (count(ICE_DIAMOND) < 3) {
      bot.questPlan(
        DIAMOND_TRADE,
        one(FROZEN_COAL, [
          { farm: { item: FROZEN_COAL, monster: "*", map: "kingcoal", cell: "r1", source: "temp" } },
        ]),
        { choice: 0 }
      );
    }
    bot.questPlan(
      COLD_HEARTED,
      {
        "48412": [
          { farm: { item: NORTHERN_CROWN, monster: "Jon S'NOOOOOOO", map: "snowmore", timeout: 900 } },
        ],
        "46533": [{ farm: { item: ICE_NEEDLE, monster: "Arctic Wolf", map: "icestormarena" } }],
      },
      { choice: NINTH_ROW }
    );
    const after = count(ICE_NINTH);
    if (after <= ninths) {
      stopRun("frost spiritreaver: Cold Hearted " + COLD_HEARTED + " turned in at " + after + " Ice-Ninth");
    }
    ninths = after;
    bot.notify("Frost SpiritReaver: Ice-Ninth " + ninths + "/" + WANT_NINTH);
  }

  // Glaceran Attunement: a hundred Glacial Crystals and the frozenlair set a
  // turn-in, fifteen turn-ins for the class.
  let attunements = count(ATTUNEMENT);
  while (attunements < WANT_ATTUNEMENT) {
    bot.questPlan(
      COLD_BLOODED,
      {
        "32851": [
          { farm: { item: GLACIAL_CRYSTAL, monster: "Super-Charged Karok", map: "cryowar", timeout: 1800 } },
        ],
        "46053": [{ farm: { item: ICE_SPIKE, monster: "Frozen Legionnaire", map: "frozenlair" } }],
        "46054": [{ farm: { item: ICE_SPLINTER, monster: "Frozen Legionnaire", map: "frozenlair" } }],
        "46055": [
          { farm: { item: NECROTIC_ORB, monster: "Legion Lich Lord", map: "frozenlair", timeout: 900 } },
        ],
      },
      { choice: ATTUNEMENT_ROW }
    );
    const after = count(ATTUNEMENT);
    if (after <= attunements) {
      stopRun(
        "frost spiritreaver: Cold Blooded " + COLD_BLOODED + " turned in at " + after + " Glaceran Attunement"
      );
    }
    attunements = after;
    bot.notify("Frost SpiritReaver: Glaceran Attunement " + attunements + "/" + WANT_ATTUNEMENT);
  }

  // Ice See You: both halves in the bag is the whole turn-in.
  bot.questPlan(ICE_SEE_YOU, {}, { choice: 0 });
  if (!owns(CLASS)) stopRun("frost spiritreaver: Ice See You turned in without the class in the bag");
  bot.notify("Frost SpiritReaver: the class is in the bag");
}
