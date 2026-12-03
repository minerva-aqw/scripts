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

// The gaol's boulders answer to their own weapon, and the first one answers to
// the Smite enhancement itself: quest 9463 keeps item 70990 Smite, so the buy is
// part of the chain, not a boost. Both are plain shop buys the reference makes,
// so the bot tries the buy and lets a refusal name the unlock it needs.
function need(
  shopMap: string,
  shopId: number,
  item: number | string,
  want: string,
  why: string
): void {
  const held = bot.ensureItemState(item, 1) as { ok: boolean };
  if (held.ok) return;
  // A shop is only served in its own map; loading it from elsewhere is
  // unanswered and can drop the session.
  bot.travel(shopMap);
  const bought = bot.buyItemState(shopId, item, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    stopRun("grimskull trolling reputation: " + want + " not bought (" + bought.status + "); " + why);
  }
}

function weapons(): void {
  need("forge", 2142, SMITE, "Smite", "run Forge: Smite first");
  need("hyperspace", 194, HAMMER, "J6's Hammer", "run the J6 saga first");
  // The Scythe of Azalith is an Infernal Arena merge: its turn-in materials
  // are a farm of their own, so this bot carries it, never buys it.
  const scythe = bot.ensureItemState(AZALITH, 1) as { ok: boolean };
  if (!scythe.ok) {
    stopRun("grimskull trolling reputation: no " + AZALITH + "; run the Infernal Arena merge first");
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
