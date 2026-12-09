/// name: Shadow Battleon leveling
/// desc: The Triad of Doom medal quests in shadowbattleon: 9421, 9422 and 9426 registered, the r11 room cleared, and the XP turn-ins riding along to level 100.

// refs/skua-scripts/Army/Farm/ArmyLeveling.cs, solo form. The army script joins
// shadowbattleon, jumps r11 Left, turns aggro on and attacks "*" until level 100
// while three medal quests sit registered — the medals drop off the room's own
// monsters, and each hand-in pays XP on top of the kills:
//
//   9421 Shadow Hunt Medal       5 medals  -> 4,000 XP   (repeatable)
//   9422 Mega Shadow Hunt Medal  3 medals  -> 8,000 XP   (repeatable)
//   9426 Solidified Light        4 medals  -> 6,000 XP   (repeatable)
//
// 9426 is the room's fifth rung and only opens after 9423, 9424 and 9425 are
// finished, which is what the army script's own "prereqs" section walks. Those
// three are cheap kill quests in the same room.
//
// The map is Town-Level 60 to 100 (aqwwiki/shadow-battleon), so this is the band
// above `bots/farm/leveling.ts`, not a replacement for it.
const MAP = "shadowbattleon";
const CELL = "r11";
const PAD = "Left";
const LEVEL_GATE = 60;
const TARGET = 100;

const MEDALS = [9421, 9422, 9426];
const PREREQS = [
  // Early Autopsy, Given Life and Purpose, Adult Hatchling
  { quest: 9423, item: 80689, monster: "Doomed Beast" },
  { quest: 9424, item: 80690, monster: "Possessed Armor" },
  { quest: 9425, item: 80691, monster: "Ouro Spawn" },
];

// Kills per round: enough for the medals to move, small enough that the level is
// re-read often.
const ROUND = 10;
// Rounds of fighting with no level gained before the run calls it stuck. The XP
// arrives in bursts on the turn-ins, so this is generous on purpose.
const STALL_ROUNDS = 40;
// A heartbeat, so a long climb does not read as a hang on the phone.
const HEARTBEAT = 5;

function level(): number {
  return (bot.me() as { level: number }).level;
}

if (level() >= TARGET) {
  bot.notify("Shadow Battleon leveling: already level " + level());
} else {
  requireLevel("shadow battleon leveling", LEVEL_GATE);

  // The three rungs below Solidified Light. A plan accepts each on its own, and a
  // refusal here is the server's answer about the room rather than a guess.
  for (const rung of PREREQS) {
    if (bot.quest(rung.quest).done()) continue;
    bot.questPlan(rung.quest, {
      [String(rung.item)]: [{ farm: { item: rung.item, monster: rung.monster, map: MAP } }],
    });
    if (!bot.quest(rung.quest).done()) {
      stopRun(
        "shadow battleon leveling: quest " +
          rung.quest +
          " did not complete — it wants " +
          rung.item +
          " off the " +
          rung.monster
      );
    }
  }

  // The medal repeatables. Registered rather than planned: the sweep hands each in
  // as its own counter fills, which is the whole point of the room — three
  // turn-ins of XP per lap instead of one.
  // The room the reference farms, read before it is trusted: r11 was unlocked by a
  // war meter once, and a cell that holds no monsters is a kill that times out
  // rather than a level that stalls. The richest live cell wins when r11 is empty.
  bot.travel(MAP, CELL, PAD);
  let cell = CELL;
  const room = bot.locate("*") as {
    found: boolean;
    cells?: { cell: string; count: number }[];
  };
  if (!room.found) {
    let best = "";
    let most = 0;
    for (const one of room.cells ?? []) {
      if (one.count > most) {
        most = one.count;
        best = one.cell;
      }
    }
    if (best === "") {
      stopRun("shadow battleon leveling: no monsters anywhere in " + MAP + " — the map is not open for this level");
    }
    cell = best;
    bot.notify("Shadow Battleon leveling: " + CELL + " is empty, farming " + best + " (" + most + " monsters)");
  }

  const medals = bot.quest.register(MEDALS, { interval: 0 });
  bot.notify("Shadow Battleon leveling: medal quests registered (" + medals.join(", ") + ") to level " + TARGET);
  let before = level();
  let stalled = 0;
  let rounds = 0;
  try {
    while (!bot.ShouldExit && level() < TARGET) {
      bot.kill({ monster: "*", map: MAP, cell: cell, count: ROUND });
      rounds += 1;

      const now = level();
      if (now > before) {
        stalled = 0;
        before = now;
        bot.notify("Shadow Battleon leveling: level " + now);
      } else {
        stalled += 1;
        if (stalled % HEARTBEAT === 0) {
          bot.notify(
            "Shadow Battleon leveling: level " +
              now +
              ", " +
              stalled * ROUND +
              " kills with no level — the room is paying medals, not XP, or the cell is wrong"
          );
        }
        if (stalled >= STALL_ROUNDS) {
          stopRun(
            "shadow battleon leveling: stuck at level " +
              now +
              " after " +
              stalled * ROUND +
              " kills in " +
              cell +
              " — the medals are dropping but the XP is not arriving, or this cell is above what the character can clear"
          );
        }
      }
    }
  } finally {
    bot.quest.unregister(MEDALS);
  }
  bot.notify("Shadow Battleon leveling: level " + level() + " after " + rounds + " rounds");
}
