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
// The Favored merge is not tokens alone: aqw.wikidot.com/favored-of-kyanos wants
// one Warrior of Kyanos (the Shade of Kyanos's drop) and 50,000 gold, and the
// Envoy row wants the Favored plus another 50,000.
const WARRIOR = 58263;
const KYANOS_BOSS = "Shade of Kyanos";
const MERGE_GOLD = 100000;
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
  legs: Array<{ item: number; monster: string; count: number }>;
};

const TOKENS: TokenQuest[] = [
  {
    quest: 7838,
    token: 58238,
    need: 75,
    legs: [
      { item: 58226, monster: "Frosted Banshee", count: 10 },
      { item: 58227, monster: "Frozen Undead", count: 10 },
      { item: 58228, monster: "Ice Symbiote", count: 10 },
    ],
  },
  {
    quest: 7839,
    token: 58239,
    need: 45,
    legs: [
      { item: 58229, monster: "Spirit of Ice", count: 10 },
      { item: 58230, monster: "Ice Crystal", count: 10 },
      { item: 58231, monster: "Frigid Spirit", count: 10 },
    ],
  },
  {
    quest: 7840,
    token: 58240,
    need: 30,
    legs: [
      { item: 58232, monster: "Living Ice", count: 5 },
      { item: 58233, monster: "Crystallized Elemental", count: 5 },
      { item: 58234, monster: "Frozen Demon", count: 5 },
    ],
  },
  {
    quest: 7841,
    token: 58241,
    need: 15,
    legs: [
      { item: 58235, monster: "Image of Glace", count: 1 },
      { item: 58236, monster: "Abel", count: 1 },
      { item: 58237, monster: "Shade of Kyanos", count: 1 },
    ],
  },
];

const WANT_NINTH = 9;
const WANT_ATTUNEMENT = 15;
const LEVEL = 60;

function count(id: number): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

// Owned is bag or bank: every one of these is an accept requirement, and a
// banked sigil still opens the quest.
function owns(idOrName: number | string): boolean {
  const record = bot.itemState(idOrName) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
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

  // The Kyanos tokens. Four tables in the icedungeon, one per pair of Kyanos rows,
  // and each is a job of its own: the reference registers one at a time
  // (`Core.RegisterQuests(7840, 7838)` then `7839` alone), and these four all sit
  // in slot 381 at the same value, so a sweep asked to run all of them at once
  // banks nothing — the counters only accrue for the quest the game has open, and
  // a kill that pays no counter looks exactly like a kill that missed.
  if (!owns(ENVOY)) {
    for (const token of TOKENS) {
      let rounds = 0;
      while (!bot.ShouldExit && count(token.token) < token.need) {
        rounds += 1;
        if (rounds > token.need + 4) {
          stopRun(
            "frost spiritreaver: quest " +
              token.quest +
              " ran " +
              rounds +
              " turn-ins for " +
              count(token.token) +
              "/" +
              token.need +
              " of token " +
              token.token
          );
        }
        bot.travel(ICEDUNGEON);
        // Read the room for each leg before the plan farms it: a monster that is
        // not in the map at all leaves the avatar standing in an empty cell with
        // nothing to hit, which reads on the phone as "it is not attacking".
        for (const leg of token.legs) {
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
        }
        const handlers: QuestPlanHandlers = {};
        for (const leg of token.legs) {
          handlers[String(leg.item)] = [
            {
              farm: {
                item: leg.item,
                monster: leg.monster,
                map: ICEDUNGEON,
                source: "temp",
                qty: leg.count,
                timeout: 900,
              },
            },
          ];
        }
        const before = count(token.token);
        bot.questPlan(token.quest, handlers, { choice: 0 });
        const after = count(token.token);
        if (after <= before) {
          stopRun(
            "frost spiritreaver: quest " +
              token.quest +
              " turned in and paid no Icy Token " +
              token.token +
              " (held " +
              before +
              "/" +
              token.need +
              ")"
          );
        }
        bot.notify(
          "Frost SpiritReaver: Icy Token " + token.token + " " + after + "/" + token.need
        );
      }
    }

    if (!owns(FAVORED)) {
      // Warrior of Kyanos first: the merge row asks for one and it is a drop, so
      // a buy without it fails with the shop's own shrug.
      if (!owns(WARRIOR)) {
        bot.farm({
          item: WARRIOR,
          qty: 1,
          monster: KYANOS_BOSS,
          map: ICEDUNGEON,
          timeout: 900,
          noProgressTimeout: 0,
        });
        if (!owns(WARRIOR)) {
          stopRun("frost spiritreaver: the " + KYANOS_BOSS + " paid no Warrior of Kyanos for the Favored merge");
        }
      }
      const gold = (bot.me() as { gold: number }).gold;
      if (gold < MERGE_GOLD) {
        stopRun(
          "frost spiritreaver: the Favored and Envoy merges want " +
            MERGE_GOLD +
            " gold and this character has " +
            gold
        );
      }
      buyNamed(KYANOS_SHOP, ICEDUNGEON, FAVORED);
    }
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
