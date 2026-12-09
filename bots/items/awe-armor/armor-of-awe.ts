/// name: Armor of Awe
/// desc: Farm the five Awe relics off their fragment quests, then buy the Armor of Awe at shop 1129 in museum. Members take the Legendary tier, others the Armor of Awe tier; both need Blade of Awe rank 10.

const MUSEUM = "museum";
const PASS_SHOP = 1130;
const RELIC_SHOP = 1129;
const LEVEL = 55;
const FACTION = "Blade of Awe";
const RANK = 10;

// Rounds of five kills with no new fragment before the relic is called stuck.
const STALL_ROUNDS = 40;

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
  // A map whose boss stands on a screen of its own: the census finds him from
  // anywhere in the room, and this is the cell to walk to when it does not.
  fallback?: string;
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
    // bloodtitan is two fights: the normal Titan on the way up and the ultra one
    // on the Ultra screen. The reference never names a cell because its hunt walks
    // the screens; ours reads the room, so this is where it walks if the census
    // misses him.
    fallback: "Ultra",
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

  // Registered rather than planned. A quest plan hands the turn-in to the
  // client and then waits for the counts to agree with it: when the client
  // clears its ready flag but never re-reads the shard stack, that wait has
  // nothing left to do and the run sits there — no kills, no error, a restart
  // the only way out. The registered sweep re-reads the quest every tick, takes
  // the turn-in itself as shards arrive, and repairs a flag that outlived its
  // turn-in, so the only thing left to do here is swing.
  //
  // Every fragment quest pays a single reward row; the choice goes on the
  // registration, because a registered quest with a row to pick waits for the
  // script to name one.
  bot.quest.register([quest], { choice: 0, interval: 0 });
  let have = heldOf(relic.fragment);
  let stalled = 0;
  try {
    while (!bot.ShouldExit && have < relic.fragments) {
      // Five kills a round: the sweep turns the quest in mid-round as the
      // shards land, so the round is a pace, not a count of turn-ins. The
      // shards are a permanent drop, so killing is the whole farm.
      //
      // A kill only looks in the cell the character is standing in — it never
      // hunts the room — so the relic's own room is established first, the way
      // the rep bots do it. Without this the round dies on "no <monster> in cell
      // Enter", which is how the Frost SpiritReaver run stopped.
      //
      // The read is of the room the avatar is standing in, not of the map named in
      // the call, so the travel comes first: without it the census answered for
      // whatever room the last relic left behind and the run stopped on "Ultra
      // Blood Titan not found in bloodtitan" with the wrong room's cells in the
      // message.
      bot.travel(relic.map);
      let room = "";
      try {
        room = findMonsterCell(relic.monster, relic.map);
      } catch (error) {
        if (!relic.fallback) throw error;
        room = relic.fallback;
        bot.notify(
          "Armor of Awe: " + relic.name + " — the census missed it, walking the " + room + " room by name"
        );
      }
      bot.cell(room, "Left");
      bot.kill({
        monster: relic.monster,
        map: relic.map,
        cell: room,
        count: 5,
        timeout: 1800,
      });

      const after = heldOf(relic.fragment);
      if (after > have) {
        stalled = 0;
        have = after;
        bot.notify("Armor of Awe: " + relic.name + " " + after + "/" + relic.fragments + " fragments");
      } else {
        // The shards leave whether the fragment lands or not, so a stretch of
        // rounds that grows nothing is a wrong tier or a refused turn-in, not
        // a farm to keep running.
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          stopRun(
            "armor of awe: " +
              relic.name +
              " quest " +
              quest +
              " stalled at " +
              after +
              "/" +
              relic.fragments +
              " fragments after " +
              STALL_ROUNDS +
              " rounds of " +
              relic.monster +
              " in " +
              relic.map +
              " — the tier or the source is wrong for it"
          );
        }
      }
    }
  } finally {
    bot.quest.unregister([quest]);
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
