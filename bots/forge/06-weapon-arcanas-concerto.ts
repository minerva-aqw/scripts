/// name: Arcana's Concerto
/// desc: Unlock the Arcana's Concerto forge weapon enhancement: the Prince Darkon's Poleaxe and the reconstructed debris quest 8742 accepts only when owned, plus the ten ultra insignias it spends.

const QUEST = 8742;
const LEVEL = 100;
const RANK = 10;
const FACTION_RANK = 10;

// Accepted only when owned, never spent: a run without either cannot take it.
const POLEAXE = 64830;
const DEBRIS = 70880;

// Spent, and both come off ultra bosses this bot cannot kill.
const DARKON_INSIGNIA = 71219;
const DRAGO_INSIGNIA = 65375;
const INSIGNIA_NEED = 5;

// The weekly behind the debris row, and the shop row the debris is bought from
// once it is reconstructed.
const WEEKLY = 8746;
const DEBRIS_SHOP = 2147;
const ULTRA_MAP = "ultradarkon";
const DEBRIS_ROW = "Darkon's Debris 2 (Reconstructed)";

const POLEAXE_ROUTE =
  "it merges at the ultra Drago hub, off the poleaxe parts the Darkon weekly pays — nothing in the library walks that merge";
const DEBRIS_ROUTE =
  "it is bought at shop " +
  DEBRIS_SHOP +
  " in " +
  ULTRA_MAP +
  " once the recovered debris is reconstructed, and nothing in the library walks that merge";
const WEEKLY_ROUTE =
  "face Darkon the Conductor and finish the weekly first — quest " + WEEKLY + " is not done";
const INSIGNIA_ROUTE =
  "the ultra boss drops it, and no bot here kills that boss yet";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

if (bot.quest(QUEST).done()) {
  bot.notify("Arcana's Concerto is already unlocked");
} else {
  requireLevel("arcana's concerto", LEVEL);
  requireRank("arcana's concerto", "Evil", FACTION_RANK);
  requireRank("arcana's concerto", "Blacksmithing", RANK);

  if (!bot.quest(WEEKLY).done()) stopRun("arcana's concerto: " + WEEKLY_ROUTE);

  // Both accepted pieces are read before the spent insignias, so a run that is
  // missing a poleaxe does not report the insignias as the thing to farm.
  for (const piece of [
    { item: POLEAXE, name: "Prince Darkon's Poleaxe", route: POLEAXE_ROUTE },
    { item: DEBRIS, name: DEBRIS_ROW, route: DEBRIS_ROUTE },
  ]) {
    const ready = bot.ensureItemState(piece.item, 1) as { ok: boolean; item?: { qty: number } };
    if (ready.ok) continue;
    stopRun(
      "arcana's concerto: " +
        piece.name +
        " is not in the bag (held " +
        (ready.item?.qty ?? 0) +
        ") — " +
        piece.route
    );
  }

  for (const insignia of [
    { item: DARKON_INSIGNIA, name: "Darkon Insignia" },
    { item: DRAGO_INSIGNIA, name: "King Drago Insignia" },
  ]) {
    const ready = bot.ensureItemState(insignia.item, INSIGNIA_NEED) as {
      ok: boolean;
      item?: { qty: number };
    };
    if (ready.ok) continue;
    stopRun(
      "arcana's concerto: need " +
        insignia.name +
        " x" +
        INSIGNIA_NEED +
        ", held " +
        (ready.item?.qty ?? 0) +
        " — " +
        INSIGNIA_ROUTE
    );
  }

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Arcana's Concerto: forge weapon enhancement unlocked");
}
