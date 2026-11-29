/// name: Blacksmithing reputation
/// desc: Farm Blacksmithing reputation to rank 10 with Monster Machining.

const FACTION = "Blacksmithing";
const TARGET = 10;
const REP_PER_TURN_IN = 2500;

const REP_TO_TARGET = 302500;

const MACHINING = 8736;
const SCALE = 43797;
const TROPHY = 23690;
const SHARD = 7990;

function fail(message: string): never {
  throw new Error(message);
}

function rankNow(): number {
  const faction = bot.rep(FACTION) as { found: boolean; rank: number };
  if (!faction.found) fail("no " + FACTION + " faction on this character");
  return faction.rank;
}

function machining(): void {
  bot.questPlan(MACHINING, {
    "43797": [{ farm: { item: SCALE, monster: "Hydra Head 25", map: "hydrachallenge" } }],

    "23690": [{ farm: { item: TROPHY, monster: "Dread Klunk", map: "towerofdoom" } }],
    "7990": [{ farm: { item: SHARD, monster: "Creature Creation", map: "maul" } }],
  });
}

let rank = rankNow();
if (rank >= TARGET) {
  bot.notify("Blacksmithing is already rank " + rank);
} else {
  bot.notify("Blacksmithing: rank " + rank + ", farming to " + TARGET);

  const ceiling = Math.ceil(REP_TO_TARGET / REP_PER_TURN_IN) * 3;
  let turnIns = 0;
  while (rank < TARGET) {
    machining();
    turnIns += 1;
    const next = rankNow();
    if (next > rank) {
      rank = next;
      bot.notify("Blacksmithing: rank " + rank + "/" + TARGET);
    } else if (turnIns % 10 === 0) {
      bot.notify("Blacksmithing: " + turnIns + " turn-ins, rank " + rank);
    }
    if (turnIns > ceiling) {
      fail("Blacksmithing stuck at rank " + rank + " after " + turnIns + " turn-ins");
    }
  }
  bot.notify("Blacksmithing reached rank " + rank);
}
