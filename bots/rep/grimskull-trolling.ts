/// name: Grimskull Trolling reputation
/// desc: Clear the Grimgaol dungeon for its repeatable gaol quest until Grimskull Trolling reaches rank 10.

const HUB = "gaolcell";
const MAP = "grimgaol";
const OUT = "whitemap";
const TARGET = 10;

const FIRST = 9466; // The Gaol of Eternal Torment and Misery (once)
const RERUN = 9467; // Gaol Rerun
const LEGEND = 9468; // Gaol Rerun (Legend)
const CLEARED = 81293; // Grimskull's Gaol Cleared (temp)

// The boulder chain that opens the gaol: three once-only quests in the hub,
// each answered by its own weapon and its own boulder click.
const SMITE_QUEST = 9463;
const SMITE = 70990;
const STRIKE_QUEST = 9464;
const STRIKE_ITEM = 81291;
const AZALITH = "Scythe of Azalith";
const SMASH_QUEST = 9465;
const SMASH_ITEM = 81292;
const HAMMER = "J6's Hammer";

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function rankNow(): number {
  const record = bot.rep("Grimskull Trolling") as { found: boolean; rank: number };
  return record.found ? record.rank : 0;
}

// One pass through the gaol. Every screen empties before the next door opens,
// and the exit joins out so the next queue starts a fresh instance: the queue
// is the only door in, and a room we never left would just skip it.
const GAOL = [
  { dungeon: { map: MAP } },
  { clear: { monster: "*", timeout: 900 } },
  { travel: { map: MAP, cell: "r2" } },
  { clear: { monster: "*", timeout: 600 } },
  { travel: { map: MAP, cell: "r3" } },
  { clear: { monster: "*", timeout: 600 } },
  { travel: { map: MAP, cell: "r4" } },
  { clear: { monster: "*", timeout: 600 } },
  { travel: { map: MAP, cell: "r5" } },
  { clear: { monster: "*", timeout: 600 } },
  { travel: { map: MAP, cell: "r6" } },
  { clear: { monster: "*", timeout: 600 } },
  { travel: { map: MAP, cell: "r7" } },
  { clear: { monster: "*", timeout: 600 } },
  { travel: { map: MAP, cell: "r8" } },
  { clear: { monster: "*", timeout: 600 } },
  { travel: { map: MAP, cell: "r9" } },
  { clear: { monster: "*", timeout: 600 } },
  { travel: { map: MAP, cell: "r10" } },
  { clear: { monster: "*", timeout: 900 } },
  { travel: { map: MAP, cell: "r11" } },
  { clear: { monster: "*", timeout: 900 } },
  { travel: { map: MAP, cell: "r12" } },
  { clear: { monster: "*", timeout: 900 } },
  { travel: { map: MAP, cell: "r12a" } },
  { travel: { map: OUT } },
];

// The weapons are what the boulder answers to, and none of them is a rep
// grind: a missing one is a quest this bot does not run for you.
function weapons(): void {
  const smite = bot.ensureItemState(SMITE, 1) as { ok: boolean };
  if (!smite.ok) {
    stopRun("grimskull trolling reputation: no Smite (70990); run Forge: Smite at forge 2142 first");
  }
  const scythe = bot.ensureItemState(AZALITH, 1) as { ok: boolean };
  if (!scythe.ok) {
    stopRun("grimskull trolling reputation: no " + AZALITH + "; run the Infernal Arena merge first");
  }
  const hammer = bot.ensureItemState(HAMMER, 1) as { ok: boolean };
  if (!hammer.ok) {
    stopRun("grimskull trolling reputation: no " + HAMMER + "; run the J6 saga and buy it from hyperspace 194 first");
  }
}

function boulders(): void {
  if (bot.quest(SMASH_QUEST).done()) return;
  weapons();

  if (!bot.quest(SMITE_QUEST).done()) {
    const handlers: Record<string, unknown> = {};
    handlers[String(72239)] = [{ gather: { id: 12327, map: HUB } }];
    bot.questPlan(SMITE_QUEST, handlers);
  }

  if (!bot.quest(STRIKE_QUEST).done()) {
    const handlers: Record<string, unknown> = {};
    handlers[String(STRIKE_ITEM)] = [{ gather: { id: 12328, map: HUB } }];
    bot.questPlan(STRIKE_QUEST, handlers);
  }

  if (!bot.quest(SMASH_QUEST).done()) {
    const handlers: Record<string, unknown> = {};
    handlers[String(SMASH_ITEM)] = [{ gather: { id: 12329, map: HUB } }];
    bot.questPlan(SMASH_QUEST, handlers);
  }

  if (!bot.quest(SMASH_QUEST).done()) {
    stopRun("grimskull trolling reputation: the boulder chain did not finish (9463-9465)");
  }
}

function gaolRun(quest: number): void {
  const handlers: Record<string, unknown> = {};
  handlers[String(CLEARED)] = GAOL;
  // The gaol quests carry no reward list, so no choice is asked for.
  bot.questPlan(quest, handlers);
}

let rank = rankNow();

if (rank >= TARGET) {
  bot.notify("Grimskull Trolling reputation: already rank " + rank);
} else {
  requireLevel("grimskull trolling reputation", 80);
  boulders();

  // Gaol Rerun (Legend) is the member repeatable; Gaol Rerun is open to all.
  const upgraded = (bot.me() as { upgraded: boolean }).upgraded === true;
  const quest = upgraded ? LEGEND : RERUN;

  if (!bot.quest(FIRST).done()) {
    gaolRun(FIRST);
    rank = rankNow();
  }

  while (rank < TARGET) {
    gaolRun(quest);
    rank = rankNow();
  }

  bot.notify("Grimskull Trolling reputation: rank " + rank);
}
