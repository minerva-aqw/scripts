/// name: Scarlet Sorceress
/// desc: The Blood Sorceress drop in the Tower of Mirrors, ranked to 10, then quest 6236 to turn it into the Scarlet Sorceress.

// The class is a two-step chain inside the Throne of Darkness: the Blood
// Sorceress (36298) drops from the Groglurk the Tower of Mirrors chapter ends on,
// and 6236 trades it — at class rank 10 — for the Scarlet Sorceress (42992).
const SLOT = 211;
const TOWER_DONE_RUNG = 35;
const TOWER = "towerofmirrors";
const BOSS_ID = 32;
const BOSS_CELL = "r16";
const MAP = TOWER;

const BLOOD = 36298;
const SCARLET = 42992;
const QUEST = 6236;
const SCARLET_ROW = 0;

// Class rank 10 is 302,500 points, and the class item's own count is what the
// client reports for them.
const CLASS_MAX = 302500;

// A grind spot for the rank-up: the same battleunderb room the Blinding Light
// chain uses, dense and harmless.
const GRIND_MAP = "battleunderb";
const GRIND_CELL = "Enter";

// Rounds of grinding with the class points standing still before the run gives up.
const STALL_ROUNDS = 6;

function owns(item: number | string): boolean {
  const record = bot.itemState(item) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

function points(): number {
  return (bot.itemState(BLOOD) as { qty?: number }).qty || 0;
}

if (owns(SCARLET)) {
  bot.notify("Scarlet Sorceress: already in the bag");
} else {
  const rung = bot.questValue(SLOT) as number;
  if (!(rung >= TOWER_DONE_RUNG)) {
    stopRun(
      "scarlet sorceress: slot " + SLOT + " is rung " + rung + " and the class needs the Tower of Mirrors finished (rung " + TOWER_DONE_RUNG + ") — run bots/story/throne-of-darkness/03-tower-of-mirrors.ts first"
    );
  }

  requireLevel("scarlet sorceress", 50);

  // 1. The drop. The Groglurk is the same boss the chapter's last rung kills, so
  //    he is still standing there once the story is done.
  if (!owns(BLOOD)) {
    bot.farm({
      item: BLOOD,
      id: BOSS_ID,
      map: MAP,
      cell: BOSS_CELL,
      qty: 1,
      timeout: 1800,
      noProgressTimeout: 0,
    });
    if (!owns(BLOOD)) {
      stopRun("scarlet sorceress: the Groglurk in " + TOWER + " " + BOSS_CELL + " did not drop the Blood Sorceress");
    }
    bot.notify("Scarlet Sorceress: Blood Sorceress dropped");
  }

  // 2. Rank her to 10. 6236 wants the class at rank 10, and the client reports
  //    that as the class item's own count.
  let rank = points();
  if (rank < CLASS_MAX) {
    const worn = bot.equip(BLOOD) as { state?: string };
    if (worn.state !== "equipped" && worn.state !== "already") {
      stopRun(
        "scarlet sorceress: could not wear the Blood Sorceress (" + (worn.state || "no answer") + "); equip it by hand and run this again"
      );
    }
    bot.notify("Scarlet Sorceress: ranking Blood Sorceress " + rank + "/" + CLASS_MAX);
    let stalled = 0;
    while (rank < CLASS_MAX) {
      bot.kill({ monster: "*", map: GRIND_MAP, cell: GRIND_CELL, count: 20, timeout: 900 });
      const now = points();
      if (now > rank) {
        stalled = 0;
        rank = now;
        bot.notify("Scarlet Sorceress: class points " + rank + "/" + CLASS_MAX);
      } else {
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          stopRun(
            "scarlet sorceress: " +
              CLASS_MAX +
              " class points did not move in " +
              STALL_ROUNDS +
              " rounds of " +
              GRIND_MAP +
              " — the class is at " +
              rank +
              ", equip it by hand and run this again"
          );
        }
      }
    }
  }

  // 3. The trade. Guarded on the class items, not on the quest: 6236 shares rung
  //    35 with "Defeat ... Wait, What?", so done() reads true the moment the
  //    story ends and would skip the turn-in this bot exists for.
  bot.questPlan(QUEST, {}, { choice: SCARLET_ROW });
  if (!owns(SCARLET)) {
    stopRun("scarlet sorceress: quest " + QUEST + " turned in without the class in the bag");
  }
  bot.notify("Scarlet Sorceress: the class is in the bag");
}
