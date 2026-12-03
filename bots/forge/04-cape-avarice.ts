/// name: Avarice
/// desc: Unlock the Avarice Forge cape enhancement: 50 Indulgence and 50 Penance into quest 8745.

const QUEST = 8745;
const PREV = 8744;
const LEVEL = 90;
const RANK = 9;
const FACTION_RANK = 10;

const INDULGENCE = 59992;
const INDULGENCE_NEED = 50;
const PENANCE = 60040;
const PENANCE_NEED = 50;

const INDULGENCE_ROUTE = "run bots/farm/legion/01-indulgence.ts — it targets fifty off Circles of Fate (7978)";
const PENANCE_ROUTE = "run bots/farm/legion/02-penance.ts — it targets fifty from shop 1984 in sevencircleswar";

function requireTurnIn(item: number, qty: number, name: string, route: string): void {
  const ready = bot.ensureItemState(item, qty) as { ok: boolean; item?: { qty: number } };
  if (ready.ok) return;
  stopRun(
    "avarice: " +
      name +
      " x" +
      qty +
      " is not in the bag (held " +
      (ready.item?.qty ?? 0) +
      ") — " +
      route
  );
}

if (bot.quest(QUEST).done()) {
  bot.notify("Avarice is already unlocked");
} else {
  requireLevel("avarice", LEVEL);
  requireRank("avarice", "Evil", FACTION_RANK);
  requireRank("avarice", "Blacksmithing", RANK);

  if (!bot.quest(PREV).done()) {
    stopRun("avarice: run bots/forge/03-cape-vainglory.ts first, quest " + PREV + " is not done");
  }

  // Both rows are read before anything is spent, so a short one stones the run
  // at its first tick instead of after the other stack is already in the bag.
  requireTurnIn(INDULGENCE, INDULGENCE_NEED, "Indulgence", INDULGENCE_ROUTE);
  requireTurnIn(PENANCE, PENANCE_NEED, "Penance", PENANCE_ROUTE);

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Avarice: forge cape enhancement unlocked");
}
