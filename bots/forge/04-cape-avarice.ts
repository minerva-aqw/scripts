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

const PENANCE_ROUTE = "run bots/farm/legion/02-penance.ts — it targets fifty from shop 1984 in sevencircleswar";

// Circles of Fate (7978) is where the Indulgence comes from, and this bot walks it
// itself: 25 Souls of Limbo and one essence each of Luxuria, Gluttony and Avarice
// a turn-in, four rooms of the Seven Circles. The chain that opens the quest is
// the story's, so a character without it is sent to the circles bot instead of
// being walked through a saga here.
const INDULGENCE_QUEST = 7978;
const CIRCLES = "sevencircles";
const LIMBO = 59991;
const LUXURIA = 59934;
const GLUTTONY = 59989;
const AVARICE = 59990;
const CIRCLES_ROUTE =
  "quest " + INDULGENCE_QUEST + " is not open — run bots/farm/01-seven-circles-war-gold-exp.ts first, it walks the saga this quest sits behind";

// The one requirement this bot farms rather than reads. Four legs, one per
// requirement, each capped by its own counter so a filled one costs no kill.
function ensureIndulgence(qty: number): void {
  if (heldQty(INDULGENCE) >= qty) return;
  if (bot.quest(INDULGENCE_QUEST).available() !== true) {
    stopRun("avarice: Indulgence x" + qty + " is short (held " + heldQty(INDULGENCE) + ") — " + CIRCLES_ROUTE);
  }
  farmQuestMaterial(INDULGENCE_QUEST, INDULGENCE, qty, 0, [
    { monster: "Limbo Guard", map: CIRCLES, cell: "r2", count: 25, item: LIMBO },
    { monster: "Luxuria", map: CIRCLES, cell: "r4", count: 1, item: LUXURIA },
    { monster: "Gluttony", map: CIRCLES, cell: "r6", count: 1, item: GLUTTONY },
    { monster: "Avarice", map: CIRCLES, cell: "r8", count: 1, item: AVARICE },
  ]);
}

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
  ensureIndulgence(INDULGENCE_NEED);
  requireTurnIn(PENANCE, PENANCE_NEED, "Penance", PENANCE_ROUTE);

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Avarice: forge cape enhancement unlocked");
}
