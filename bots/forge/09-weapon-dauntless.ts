/// name: Dauntless
/// desc: Unlock the Dauntless forge weapon enhancement: the Malgor set and the Infernal Flame Pyromancer quest 9172 accepts only when owned, plus the fifteen ultra insignias it spends.

const QUEST = 9172;
const LEVEL = 100;
const RANK = 10;
const FACTION_RANK = 10;

// Accepted only when owned, never spent: a run without all four cannot take it.
const SHADOWLORD_HELM = 76560;
const SHADOWLORD_ARMOR = 76559;
const SHADOWFLAME_BLADE = 77137;
const PYROMANCER = 60849;

// Spent, both off ultra bosses.
const MALGOR_INSIGNIA = 77089;
const MALGOR_NEED = 5;
const TYNDARIUS_INSIGNIA = 62880;
const TYNDARIUS_NEED = 10;

// The armour set is one merge quest; the pyromancer is a favour farm behind the
// ShadowLord's own story, and the blade is a shadowgrove drop for an elemental
// core this bot does not build.
const SET_QUEST = 9127;
const FAVOR_QUEST = 8244;
const FAVOR_NEED = 75;
const TYNDARIUS_QUEST = 8243;

const SET_ROUTE =
  "quest " +
  SET_QUEST +
  " merges the helm and the armour off seven Shadow of War pieces and thirty Gold Voucher 500k, and nothing in the library walks that merge";
const PYROMANCER_ROUTE =
  "it is bought at shop 2038 in fireavatar once " +
  FAVOR_NEED +
  " Fire Avatar's Favor are in — quest " +
  FAVOR_QUEST +
  " pays them, and quest " +
  TYNDARIUS_QUEST +
  " opens that map";
const BLADE_ROUTE =
  "it merges from the ShadowFlame Dragon Blade the shadowgrove Titan Shadow Dragonlord drops, for an elemental core this bot does not build";
const INSIGNIA_ROUTE = "the ultra boss drops it, and no bot here kills that boss yet";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

if (bot.quest(QUEST).done()) {
  bot.notify("Dauntless is already unlocked");
} else {
  requireLevel("dauntless", LEVEL);
  requireRank("dauntless", "Evil", FACTION_RANK);
  requireRank("dauntless", "Blacksmithing", RANK);

  // Every accepted piece is read before either insignia, so a missing blade is
  // named as the blade instead of as five hundred kills of a boss this cannot
  // reach anyway.
  for (const piece of [
    { item: SHADOWLORD_HELM, name: "ShadowLord's Helm", route: SET_ROUTE },
    { item: SHADOWLORD_ARMOR, name: "Malgor the ShadowLord", route: SET_ROUTE },
    { item: PYROMANCER, name: "Infernal Flame Pyromancer", route: PYROMANCER_ROUTE },
    { item: SHADOWFLAME_BLADE, name: "Malgor's ShadowFlame Blade", route: BLADE_ROUTE },
  ]) {
    const ready = bot.ensureItemState(piece.item, 1) as { ok: boolean; item?: { qty: number } };
    if (ready.ok) continue;
    stopRun(
      "dauntless: " +
        piece.name +
        " is not in the bag (held " +
        (ready.item?.qty ?? 0) +
        ") — " +
        piece.route
    );
  }

  for (const insignia of [
    { item: MALGOR_INSIGNIA, name: "Malgor Insignia", need: MALGOR_NEED },
    { item: TYNDARIUS_INSIGNIA, name: "Avatar Tyndarius Insignia", need: TYNDARIUS_NEED },
  ]) {
    const ready = bot.ensureItemState(insignia.item, insignia.need) as {
      ok: boolean;
      item?: { qty: number };
    };
    if (ready.ok) continue;
    stopRun(
      "dauntless: need " +
        insignia.name +
        " x" +
        insignia.need +
        ", held " +
        (ready.item?.qty ?? 0) +
        " — " +
        INSIGNIA_ROUTE
    );
  }

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Dauntless: forge weapon enhancement unlocked");
}
