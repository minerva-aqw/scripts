/// name: Hero's Valiance
/// desc: Unlock the Hero's Valiance forge weapon enhancement: the Eternity Blade off Slugbutter, the ArchPaladin Armor off the dark throne, and the saga pieces quest 8741 accepts only when they are already owned.

const QUEST = 8741;
const LEVEL = 100;
const RANK = 10;
const FACTION_RANK = 10;

// The quest accepts only what is already owned, and none of it is spent, so a
// run missing one cannot take the quest at all. Four of them are saga gear this
// bot cannot build; the fifth is the sword it farms.
const ETERNITY = 23689;
const DRAGON_OF_TIME = 56722;
const FIRE_CHAMPION = 62570;
const DRAKATH = 66885;

// Eternity Blade: quest 3485 hands the sword over for the temporary blade
// Slugbutter drops in the tenth tower.
const ETERNITY_QUEST = 3485;
const ETERNITY_TEMP = 23677;
const SLUGBUTTER = "Slugbutter";
const TOWER = "towerofdoom10";

// ArchPaladin Armor: one shop row at the dark throne, and the row stays shut
// until the Lord of Order quest is done. That quest is a daily chain this bot
// does not walk, so the check is the gate.
const ARCHPALADIN = 37119;
const ARCHPALADIN_SHOP = 1303;
const DARKTHRONE = "darkthronehub";
const LOO = 7165;

const TOKEN = 37033;

const DRAGON_ROUTE = "the Dragon of Time saga builds it, and nothing in the library walks that one";
const FIRE_ROUTE =
  "the Fire Champion chain builds it: 125 Enchanted Scale and Claw, 60 Warfury Emblem, 10 Flame Forged Metal and 13 Void Scale into the war training merge";
const DRAKATH_ROUTE = "the Drakath the Eternal set builds it, and nothing in the library walks that one";
const TOKEN_ROUTE =
  "quest 5461's chain pays it, and bots/items/sepulchures-original-helm.ts walks that far for its own helm";
const LOO_ROUTE = "quest " + LOO + " is the Lord of Order daily chain, and nothing in the library walks it";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function eternityBlade(): void {
  if (heldOf(ETERNITY) > 0) return;

  farmQuestMaterial(ETERNITY_QUEST, ETERNITY, 1, 0, [
    {
      monster: SLUGBUTTER,
      map: TOWER,
      count: 1,
      item: ETERNITY_TEMP,
      source: "temp",
      timeout: 900,
    },
  ]);

  if (heldOf(ETERNITY) < 1) {
    stopRun("hero's valiance: quest " + ETERNITY_QUEST + " gave no Eternity Blade off " + SLUGBUTTER);
  }
}

function archPaladin(): void {
  if (heldOf(ARCHPALADIN) > 0) return;

  if (!bot.quest(LOO).done()) {
    stopRun("hero's valiance: the ArchPaladin Armor row is shut — " + LOO_ROUTE);
  }

  buyStock(ARCHPALADIN_SHOP, DARKTHRONE, ARCHPALADIN, "ArchPaladin Armor", 1);
  if (heldOf(ARCHPALADIN) < 1) {
    stopRun(
      "hero's valiance: shop " +
        ARCHPALADIN_SHOP +
        " in " +
        DARKTHRONE +
        " did not hand over the ArchPaladin Armor"
    );
  }
}

if (bot.quest(QUEST).done()) {
  bot.notify("Hero's Valiance is already unlocked");
} else {
  requireLevel("hero's valiance", LEVEL);
  requireRank("hero's valiance", "Evil", FACTION_RANK);
  requireRank("hero's valiance", "Blacksmithing", RANK);

  // The saga pieces are read before the two things this bot can do, so a
  // missing one stones the run instead of paying for a turn-in it cannot make.
  for (const piece of [
    { item: DRAGON_OF_TIME, name: "Dragon of Time", route: DRAGON_ROUTE },
    { item: FIRE_CHAMPION, name: "Fire Champion's Armor", route: FIRE_ROUTE },
    { item: DRAKATH, name: "Drakath the Eternal", route: DRAKATH_ROUTE },
    { item: TOKEN, name: "Gravelyn's DoomFire Token", route: TOKEN_ROUTE },
  ]) {
    const ready = bot.ensureItemState(piece.item, 1) as { ok: boolean; item?: { qty: number } };
    if (ready.ok) continue;
    stopRun(
      "hero's valiance: " +
        piece.name +
        " is not in the bag (held " +
        (ready.item?.qty ?? 0) +
        ") — " +
        piece.route
    );
  }

  eternityBlade();
  archPaladin();

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Hero's Valiance: forge weapon enhancement unlocked");
}
