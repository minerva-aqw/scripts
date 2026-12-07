/// name: Envoy of Kyanos
/// desc: Farm the four icedungeon token tables and buy the Favored of Kyanos and Envoy of Kyanos armours from the Ice Dungeon shop.

const ICEDUNGEON = "icedungeon";
const KYANOS_SHOP = 1948;
const FAVORED = "Favored of Kyanos";
const ENVOY = "Envoy of Kyanos";

// The four icedungeon tables and what one turn-in of each pays. Each leg is one
// "Defeated" counter and the monster that pays it. The `need` figures are the
// tokens the two shop rows together ask for — Favored takes 25/15/10/5 and Envoy
// the same again, so 50/30/20/10 in total.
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

// Rounds of fighting with nothing gained before the run calls it stuck.
const STALL_ROUNDS = 40;

function count(id: number): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

// Owned is bag or bank: a banked armour is still the armour.
function owns(idOrName: number | string): boolean {
  const record = bot.itemState(idOrName) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

// A merge row bought by name: the Kyanos shop was never dumped, so the row is
// asked for as the player would and read back from the bag. A row that refuses
// fails here, named, rather than later on a missing piece.
function buyNamed(shop: number, map: string, name: string): void {
  bot.travel(map);
  const trade = bot.buyItemState(shop, name, 1) as { ok: boolean; status: string };
  if (!trade.ok || !owns(name)) {
    stopRun(
      "envoy of kyanos: shop " + shop + " in " + map + " would not give the " + name + " (" + trade.status + ")"
    );
  }
}

// Legs are farmed by requirement, not by `kill`: a kill fights whatever stands
// in the cell the character is already in, and the icedungeon arrival cell is
// `Enter`, where no token monster stands. A farm names the requirement, so the
// engine walks to the room that holds the monster and counts the counter.
function farmTokens(): void {
  const short: typeof TOKENS = [];
  for (const token of TOKENS) {
    if (count(token.token) < token.need) short.push(token);
  }
  if (short.length === 0) return;

  const quests: number[] = [];
  for (const token of short) quests.push(token.quest);
  bot.quest.register(quests, { choice: 0, interval: 0 });

  let before = 0;
  for (const token of short) before += count(token.token);

  try {
    let stalled = 0;
    let filled = false;
    while (!filled) {
      filled = true;
      for (const token of short) {
        if (count(token.token) >= token.need) continue;
        filled = false;
        for (const leg of token.legs) {
          bot.farm({
            item: leg.item,
            monster: leg.monster,
            map: ICEDUNGEON,
            source: "temp",
            timeout: 900,
          });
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
          stopRun("envoy of kyanos: the icedungeon token tables gained nothing in " + STALL_ROUNDS + " rounds");
        }
      }
    }
  } finally {
    bot.quest.unregister(quests);
  }
}

if (owns(ENVOY)) {
  bot.notify("Envoy of Kyanos: already in the bag");
} else {
  farmTokens();

  // Favored first: the Envoy row is the second tier of the same armour line, and
  // the reference buys them in this order.
  if (!owns(FAVORED)) buyNamed(KYANOS_SHOP, ICEDUNGEON, FAVORED);
  buyNamed(KYANOS_SHOP, ICEDUNGEON, ENVOY);

  bot.notify("Envoy of Kyanos: in the bag");
}
