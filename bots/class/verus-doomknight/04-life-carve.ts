/// name: Verus DoomKnight - Life Carve
/// desc: Quest 9417: eight traces, one per element, and the bacon one. Needs Evil rank 10. Each is a boss spawn, so every leg is re-entered for rather than waited on.

// refs/skua-scripts/Other/Classes/VerusDoomKnight.cs -> LifeCarve. Nine bosses, one
// per element, all of them single spawns: a `farm` against one of them kills it
// once and then waits for a respawn the map only gives a fresh room — which is
// what "farm Entropy Dragon timed out" was, and why every retry after it failed in
// milliseconds with the same line. Each leg leaves and re-enters instead.
const QUEST = 9417;

const LEAVE = "battleon";
const ATTEMPTS = 4;
const WINDOW = 300;

type Leg = { item: number; monster: string; map: string; label: string };

const LEGS: Leg[] = [
  { item: 80495, monster: "Sek-Duat", map: "wanders", label: "Trace of Light" },
  { item: 80496, monster: "Extreme Noxus", map: "lightguardwar", label: "Trace of Dark" },
  { item: 80497, monster: "Bandit Drakath", map: "eternalchaos", label: "Trace of Wind" },
  { item: 80498, monster: "Entropy Dragon", map: "quibblehunt", label: "Trace of Earth" },
  { item: 80499, monster: "ProtoSartorium", map: "crashsite", label: "Trace of Energy" },
  { item: 80500, monster: "Aisha's Drake", map: "northlands", label: "Trace of Ice" },
  { item: 80501, monster: "Kathool", map: "deepchaos", label: "Trace of Water" },
  { item: 80502, monster: "Ultra Drakonnan", map: "drakonnan", label: "Trace of Fire" },
  { item: 80503, monster: "Zeuster Projection", map: "battlefowl", label: "Trace of Bacon" },
];

function held(item: number): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

/// One boss for one trace, with the room re-entered between attempts. A single
/// spawn belongs to the instance it was read in, so a window that ends without the
/// drop is a fresh entry's job, not a longer wait.
function trace(leg: Leg): void {
  if (held(leg.item) > 0) return;
  let last = "";
  for (let attempt = 1; attempt <= ATTEMPTS && held(leg.item) < 1 && !bot.ShouldExit; attempt++) {
    bot.travel(LEAVE);
    try {
      bot.farm({
        item: leg.item,
        qty: 1,
        monster: leg.monster,
        map: leg.map,
        // Its own deadline per entry; an empty room is what the next entry is for.
        noProgressTimeout: 0,
        timeout: WINDOW,
      });
    } catch (error) {
      last = String(error);
    }
    if (held(leg.item) < 1) {
      bot.notify(
        "Verus DoomKnight: " + leg.label + " — entry " + attempt + "/" + ATTEMPTS + " on " + leg.monster
      );
    }
  }
  if (held(leg.item) < 1) {
    stopRun(
      "verus doomknight: the " +
        leg.monster +
        " in " +
        leg.map +
        " paid no " +
        leg.label +
        " in " +
        ATTEMPTS +
        " room entries" +
        (last === "" ? "" : " — last answer: " + last)
    );
  }
}

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 70);
  requireRank("verus doomknight", "Evil", 10);
  // wander's own quest value; the room is broken without it.
  openQuestSlot("verus doomknight", 176, 6);

  // The traces only drop while the quest is open, so it is accepted before the
  // first boss rather than after the last.
  const quest = bot.quest(QUEST);
  if (quest.active() !== true && quest.ready() !== true) quest.accept();

  for (const leg of LEGS) {
    trace(leg);
  }

  // Every requirement is in the bag by now, so the plan has nothing left to farm
  // and is only the hand-in.
  bot.questPlan(QUEST, {});
  if (!bot.quest(QUEST).done()) {
    stopRun("verus doomknight: quest " + QUEST + " is not done with all nine traces held");
  }
  bot.notify("Verus DoomKnight: Life Carve done");
}
