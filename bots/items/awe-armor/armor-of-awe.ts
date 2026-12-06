/// name: Armor of Awe
/// desc: Farm the five Awe relics off their fragment quests, then buy the Armor of Awe at shop 1129 in museum. Members take the Legendary tier, others the Armor of Awe tier; both need Blade of Awe rank 10.

const MUSEUM = "museum";
const PASS_SHOP = 1130;
const RELIC_SHOP = 1129;
const LEVEL = 55;
const FACTION = "Blade of Awe";
const RANK = 10;

const LEGEND_PASS = 29402;
const ARMOR_PASS = 29404;
const LEGEND_PASS_NAME = "Legendary Awe Pass";
const ARMOR_PASS_NAME = "Armor of Awe Pass";

const ARMOR = "Armor of Awe";

// One relic is one fragment quest and one fragment a turn-in.
type Relic = {
  name: string;
  id: number;
  fragment: number;
  shard: number;
  legend: number;
  armor: number;
  fragments: number;
  monster: string;
  map: string;
};

const RELICS: Relic[] = [
  {
    name: "Pauldron",
    id: 29395,
    fragment: 29388,
    shard: 29381,
    legend: 4160,
    armor: 4162,
    fragments: 15,
    monster: "Ultra Akriloth",
    map: "gravestrike",
  },
  {
    name: "Breastplate",
    id: 29396,
    fragment: 29389,
    shard: 29382,
    legend: 4163,
    armor: 4165,
    fragments: 10,
    monster: "Carnax",
    map: "aqlesson",
  },
  {
    name: "Vambrace",
    id: 29397,
    fragment: 29390,
    shard: 29383,
    legend: 4166,
    armor: 4168,
    fragments: 15,
    monster: "Ultra Blood Titan",
    map: "bloodtitan",
  },
  {
    name: "Gauntlet",
    id: 29398,
    fragment: 29391,
    shard: 29384,
    legend: 4169,
    armor: 4171,
    fragments: 25,
    monster: "ULTRA Alteon",
    map: "alteonbattle",
  },
  {
    name: "Greaves",
    id: 29399,
    fragment: 29392,
    shard: 29385,
    legend: 4172,
    armor: 4174,
    fragments: 10,
    monster: "Mutated Void Dragon",
    map: "bosschallenge",
  },
];

// The reference walks a Guardian tier behind its own account flag, which
// lib/bot.ts cannot read: this bot takes the Legendary tier for members and
// the Armor of Awe tier otherwise, which is the reference's own branch
// without that flag. It farms level 55 and Blade of Awe rank 10 on both.
const member = (bot.me() as { upgraded: boolean }).upgraded === true;

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function owns(name: string): boolean {
  const record = bot.itemState(name) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

// The reference farms the Pauldron on the Armor tier (4162) even for
// members, and the rest on the Legendary tier; non-members take the Armor
// tier throughout. Each tier's pass stays in the bag across its accepts.
function questFor(relic: Relic): number {
  if (!member) return relic.armor;
  if (relic.name === "Pauldron") return 4162;
  return relic.legend;
}

function passFor(relic: Relic): number {
  if (!member) return ARMOR_PASS;
  if (relic.name === "Pauldron") return ARMOR_PASS;
  return LEGEND_PASS;
}

function passNameFor(relic: Relic): string {
  return passFor(relic) === LEGEND_PASS ? LEGEND_PASS_NAME : ARMOR_PASS_NAME;
}

// A shop answers only in its own map.
function ensurePass(relic: Relic): void {
  const pass = passFor(relic);
  const name = passNameFor(relic);
  if (heldOf(pass) > 0) return;
  buyStock(PASS_SHOP, MUSEUM, pass, name, 1);
  if (heldOf(pass) < 1) {
    stopRun("armor of awe: shop " + PASS_SHOP + " in " + MUSEUM + " did not hand over the " + name);
  }
}

function takeRelic(relic: Relic): void {
  if (heldOf(relic.id) > 0) return;

  ensurePass(relic);

  const quest = questFor(relic);
  if (!bot.quest(quest).available()) {
    stopRun(
      "armor of awe: quest " +
        quest +
        " for the " +
        relic.name +
        " Relic is not open — it wants level " +
        LEVEL +
        ", " +
        FACTION +
        " rank " +
        RANK +
        " and the " +
        passNameFor(relic) +
        " this bot buys"
    );
  }

  let have = heldOf(relic.fragment);
  while (!bot.ShouldExit && have < relic.fragments) {
    // Every fragment quest pays a single reward row, which the turn-in must
    // select; without it the server refuses the hand-in.
    bot.questPlan(quest, {
      [String(relic.shard)]: [
        {
          farm: {
            item: relic.shard,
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
        "armor of awe: " +
          relic.name +
          " quest " +
          quest +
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
    stopRun("armor of awe: shop " + RELIC_SHOP + " in " + MUSEUM + " did not hand over the " + relic.name + " Relic");
  }
}

if (owns(ARMOR)) {
  bot.notify("Armor of Awe: already in the bag");
} else {
  requireLevel("armor of awe", LEVEL);
  requireRank("armor of awe", FACTION, RANK);

  for (const relic of RELICS) takeRelic(relic);

  buyStock(RELIC_SHOP, MUSEUM, ARMOR, ARMOR, 1);
  if (!owns(ARMOR)) {
    stopRun("armor of awe: shop " + RELIC_SHOP + " in " + MUSEUM + " did not hand over the " + ARMOR);
  }
  bot.notify("Armor of Awe: in the bag");
}
