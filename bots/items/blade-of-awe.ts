/// name: Blade of Awe
/// desc: Find the five Blade pieces, farm the Blade of Awe faction, then buy the Blade from the museum.

const MAP = "museum";
const SHOP = 631;
const BLADE = 17585;
const FACTION = "Blade of Awe";

// Shop item 17585 gates on quest slot 123 reaching 5 and on 44,100 faction
// rep, which the client reads as its own `iReqRep`.
const REP = 44100;
const ROUND_CEILING = 2000;

const STONEWRIT = 2933;
const HANDLE = 2934;
const HILT = 2935;
const BLADE_QUEST = 2936;
const RUNES = 2937;

// Each piece is non-stackable and sits in the backpack (bTemp 0), so the
// requirement item and the drop are the same id.
const STONEWRIT_FILL: QuestPlanHandlers = {
  "17483": [{ farm: { item: 17483, monster: "Sketchy Dragon", map: "j6" } }],
};
const HANDLE_FILL: QuestPlanHandlers = {
  "17484": [{ farm: { item: 17484, monster: "Fire Elemental", map: "gilead" } }],
};
const HILT_FILL: QuestPlanHandlers = {
  "17485": [{ farm: { item: 17485, monster: "Skeletal Viking", cell: "Enter", map: "castleundead" } }],
};
const BLADE_FILL: QuestPlanHandlers = {
  "17486": [{ farm: { item: 17486, monster: "Hydra Head", map: "hydra" } }],
};
// Escherion takes no damage while the Staff of Inversion stands, and the staff
// respawns twelve seconds after it dies. Declaring it a blocker therefore hands
// the fight to a spawn that always comes back: the mission keeps preempting to
// the staff and never lands a hit on Escherion. Targeting the room instead is
// what the reference does (`AggroMonsters` on) — the staff is killed as the
// weakest thing in the cell, Escherion is open for the window, repeat.
const RUNES_FILL: QuestPlanHandlers = {
  "17487": [
    {
      farm: {
        item: 17487,
        monster: "Escherion", blockers: "Staff of Inversion",
        cell: "Boss",
        map: "escherion",
        timeout: 600,
      },
    },
  ],
};

function owns(item: number): boolean {
  const record = bot.itemState(item) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is 0 rep in the loop that earns it.
function repPoints(): number {
  const record = bot.rep(FACTION) as { found: boolean; rep: number };
  return record.found ? record.rep : 0;
}

function takePiece(quest: number, fills: QuestPlanHandlers): void {
  if (bot.quest(quest).done()) return;
  bot.questPlan(quest, fills, { choice: 0 });
}

// Find the Hilt! is the chain's repeatable quest and the faction's only repeat
// turn-in, so the reputation comes from turning it in again and again.
function farmHilts(): void {
  let rounds = 0;
  while (repPoints() < REP) {
    if (rounds >= ROUND_CEILING) {
      stopRun(
        "blade of awe: " +
          FACTION +
          " held at " +
          repPoints() +
          "/" +
          REP +
          " rep after " +
          rounds +
          " hilts"
      );
    }
    bot.questPlan(HILT, HILT_FILL, { choice: 0 });
    rounds += 1;
  }
}

function buyBlade(): void {
  if (owns(BLADE)) return;
  // A shop answers only in its own map.
  bot.travel(MAP);
  const trade = bot.buyItemState(SHOP, BLADE, 1) as { status: string; moved: number };
  if (trade.moved < 1) {
    stopRun("blade of awe: shop " + SHOP + " answered " + trade.status + " for item " + BLADE);
  }
}

if (owns(BLADE)) {
  bot.notify("Blade of Awe: already in the bag");
} else {
  takePiece(STONEWRIT, STONEWRIT_FILL);
  takePiece(HANDLE, HANDLE_FILL);

  // The rep grind re-turns in the Hilt, and a turn-in writes slot 123 back to
  // its own value, so the Blade and Runes quests are walked after it, not
  // before: the shop reads that slot and needs it at 5.
  farmHilts();

  takePiece(BLADE_QUEST, BLADE_FILL);
  takePiece(RUNES, RUNES_FILL);

  buyBlade();
  bot.notify("Blade of Awe: in the bag");
}
