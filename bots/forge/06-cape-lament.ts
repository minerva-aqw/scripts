/// name: Lament
/// desc: Unlock the Lament Forge cape enhancement: Smoldur's Flame Hearts, ULTRA Sepulchure's Doom Heart and the Mutated Plague's Bloodless Hearts behind the HazMat Suit, for quest 8823.

const QUEST = 8823;
const PREV = 8822;
const LEVEL = 90;
const RANK = 9;
const FACTION_RANK = 10;

const FLAME = 40377;
const FLAME_NEED = 10;
const ASHFALL = "ashfallcamp";
const SMOLDUR = "Smoldur";

const DOOM = 30628;
const DOOM_NEED = 1;
const SEPULCHURE = "sepulchurebattle";
const ULTRA_SEPULCHURE = "ULTRA Sepulchure";

const BLOODLESS = 40756;
const BLOODLESS_NEED = 3;
const SLOTH = "sloth";
const PLAGUE = "Mutated Plague";

// Protective Gear Required 5944: two map objects in the same room pay the suit
// and the helmet, and the reward is the suit you can actually wear there.
const HAZMAT_QUEST = 5944;
const HAZMAT_CHOICE = 0;
const HAZMAT = "Hazmat Suit (Temp)";
const HAZMAT_OBJECTS = [5381, 5380];

const SUN = 30903;
const SUN_ROUTE =
  "it comes from the ThirdSpell story (the Heart of the Sun chain behind quest 4474), and this tree has no thirdspell bot yet — refs/skua-scripts/Story/ThirdSpell.cs is the reference";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function inTemp(item: string): boolean {
  return (bot.tempState(item) as { presence: string }).presence === "present";
}

function dropOff(item: number, qty: number, monster: string, map: string, timeout?: number): void {
  if (heldOf(item) >= qty) return;
  bot.farm({
    item: item,
    qty: qty,
    pickup: [item],
    monster: monster,
    map: map,
    timeout: timeout,
  });
}

// The temp suit does not survive a map change, so this is checked and rebuilt
// in the room the plague is fought in rather than once at the top.
function hazmatSuit(): void {
  if (inTemp(HAZMAT)) {
    bot.equip(HAZMAT);
    return;
  }

  const quest = bot.quest(HAZMAT_QUEST);
  if (!quest.active()) quest.accept();
  for (const id of HAZMAT_OBJECTS) bot.gatherState(id, SLOTH, 1, HAZMAT_QUEST);
  bot.questPlan(HAZMAT_QUEST, {}, { choice: HAZMAT_CHOICE });

  if (!inTemp(HAZMAT)) {
    stopRun(
      "lament: quest " +
        HAZMAT_QUEST +
        " did not pay the HazMat Suit, and " +
        PLAGUE +
        " in " +
        SLOTH +
        " cannot be fought without it"
    );
  }
  bot.equip(HAZMAT);
}

if (bot.quest(QUEST).done()) {
  bot.notify("Lament is already unlocked");
} else {
  requireLevel("lament", LEVEL);
  requireRank("lament", "Evil", FACTION_RANK);
  requireRank("lament", "Blacksmithing", RANK);

  if (!bot.quest(PREV).done()) {
    stopRun("lament: run bots/forge/05-cape-penitence.ts first, quest " + PREV + " is not done");
  }

  // The heart the third-party bot walks a story for is read before anything is
  // farmed, so a missing front stops the run at its first tick.
  if (heldOf(SUN) < 1) {
    const ready = bot.ensureItemState(SUN, 1) as { ok: boolean };
    if (!ready.ok) stopRun("lament: Heart of the Sun is not in the bag — " + SUN_ROUTE);
  }

  dropOff(FLAME, FLAME_NEED, SMOLDUR, ASHFALL, 900);
  dropOff(DOOM, DOOM_NEED, ULTRA_SEPULCHURE, SEPULCHURE, 1800);

  hazmatSuit();
  dropOff(BLOODLESS, BLOODLESS_NEED, PLAGUE, SLOTH, 900);

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Lament: forge cape enhancement unlocked");
}
