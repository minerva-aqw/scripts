/// name: Vainglory
/// desc: Unlock the Vainglory Forge cape enhancement: the five Awe relics off the Armor of Awe fragment quests, then quest 8744.

const QUEST = 8744;
const PREV = 8743;
const LEVEL = 90;
const RANK = 9;
const FACTION_RANK = 10;
const AWE_RANK = 10;

const MUSEUM = "museum";
const PASS_SHOP = 1130;
const RELIC_SHOP = 1129;
const LEGEND_PASS = 29402;
const AOA_PASS = 29404;

// The reference also walks a Guardian tier when the avatar already carries the
// Armor of Awe, and lib/bot.ts cannot read that flag: this bot takes the
// Legendary tier for members and the Armor of Awe tier otherwise, which is the
// reference's own branch for a character without it.
const member = (bot.me() as { upgraded: boolean }).upgraded === true;

// One relic is one fragment quest and one fragment a turn-in, so the five want
// 15, 10, 15, 25 and 10 fragments of 15, 10, 15, 5 and 15 shards.
type Relic = {
  name: string;
  id: number;
  fragment: number;
  shard: number;
  quest: number;
  fragments: number;
  shards: number;
  monster: string;
  map: string;
};

const RELICS: Relic[] = [
  {
    name: "Pauldron",
    id: 29395,
    fragment: 29388,
    shard: 29381,
    quest: 4160,
    fragments: 15,
    shards: 15,
    monster: "Ultra Akriloth",
    map: "gravestrike",
  },
  {
    name: "Breastplate",
    id: 29396,
    fragment: 29389,
    shard: 29382,
    quest: 4163,
    fragments: 10,
    shards: 10,
    monster: "Carnax",
    map: "aqlesson",
  },
  {
    name: "Vambrace",
    id: 29397,
    fragment: 29390,
    shard: 29383,
    quest: 4166,
    fragments: 15,
    shards: 15,
    monster: "Ultra Blood Titan",
    map: "bloodtitan",
  },
  {
    name: "Gauntlet",
    id: 29398,
    fragment: 29391,
    shard: 29384,
    quest: 4169,
    fragments: 25,
    shards: 5,
    monster: "ULTRA Alteon",
    map: "alteonbattle",
  },
  {
    name: "Greaves",
    id: 29399,
    fragment: 29392,
    shard: 29385,
    quest: 4172,
    fragments: 10,
    shards: 15,
    monster: "Mutated Void Dragon",
    map: "bosschallenge",
  },
];

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function passName(): string {
  return member ? "Legendary Awe Pass" : "Armor of Awe Pass";
}

// A shop answers only in its own map, and the pass is bought again when an
// accept spent the one in the bag.
function ensurePass(): void {
  const pass = member ? LEGEND_PASS : AOA_PASS;
  if (heldOf(pass) > 0) return;

  buyStock(PASS_SHOP, MUSEUM, pass, passName(), 1);
  if (heldOf(pass) < 1) {
    stopRun("vainglory: shop " + PASS_SHOP + " in " + MUSEUM + " did not hand over the " + passName());
  }
}

function takeRelic(relic: Relic): void {
  if (heldOf(relic.id) > 0) return;

  ensurePass();

  const tier = member ? relic.quest : relic.quest + 2;
  if (!bot.quest(tier).available()) {
    stopRun(
      "vainglory: quest " +
        tier +
        " for the " +
        relic.name +
        " Relic is not open — it wants Blade of Awe rank 10 and the " +
        passName() +
        " this bot buys, and the Guardian pass it cannot check needs shop 53 in tower"
    );
  }

  let have = heldOf(relic.fragment);
  while (!bot.ShouldExit && have < relic.fragments) {
    // Every fragment quest pays a single reward row, which the turn-in must
    // select; without it the server refuses the hand-in.
    bot.questPlan(tier, {
      [String(relic.shard)]: [
        {
          farm: {
            item: relic.shard,
            qty: relic.shards,
            pickup: [relic.shard],
            monster: relic.monster,
            map: relic.map,
            timeout: 1800,
          },
        },
      ],
    }, { choice: 0 });

    // The shards leave whether the fragment lands or not, so a turn-in that
    // grows nothing is a wrong tier and not a farm to keep running.
    const after = heldOf(relic.fragment);
    if (after <= have) {
      stopRun(
        "vainglory: " +
          relic.name +
          " quest " +
          tier +
          " turned in at " +
          after +
          "/" +
          relic.fragments +
          " fragments — " +
          relic.monster +
          " in " +
          relic.map +
          " may be the wrong source for it"
      );
    }
    have = after;
  }

  buyStock(RELIC_SHOP, MUSEUM, relic.id, relic.name + " Relic", 1);
  if (heldOf(relic.id) < 1) {
    stopRun("vainglory: shop " + RELIC_SHOP + " in " + MUSEUM + " did not hand over the " + relic.name + " Relic");
  }
}

if (bot.quest(QUEST).done()) {
  bot.notify("Vainglory is already unlocked");
} else {
  requireLevel("vainglory", LEVEL);
  requireRank("vainglory", "Evil", FACTION_RANK);
  requireRank("vainglory", "Blacksmithing", RANK);
  requireRank("vainglory", "Blade of Awe", AWE_RANK);

  if (!bot.quest(PREV).done()) {
    stopRun("vainglory: run bots/forge/02-cape-absolution.ts first, quest " + PREV + " is not done");
  }

  for (const relic of RELICS) takeRelic(relic);

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Vainglory: forge cape enhancement unlocked");
}
