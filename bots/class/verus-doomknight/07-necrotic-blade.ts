/// name: Verus DoomKnight - Necrotic Blade
/// desc: Quest 9414: hands in five weapons and helms this bot does not farm; it stops naming the missing one.

const QUEST = 9414;

// The five turn-in items are each their own multi-quest farm, so this file only
// sequences the hand-in. A missing one names itself and ends the run.
const PIECES = [
  { id: 17488, name: "ShadowReaper Of Doom", from: "ShadowReaperOfDoom" },
  { id: 45253, name: "Sepulchure's Original Helm", from: "SepulchuresOriginalHelm" },
  { id: 47838, name: "Arch DoomKnight Helm", from: "ArchDoomKnight" },
  { id: 77407, name: "Dragonlord of Evil", from: "TerminaTempleMerge" },
  { id: 79599, name: "DoomTech DoomKnight", from: "DoomPirateHaulMerge" },
];

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 80);

  for (const piece of PIECES) {
    const ready = bot.ensureItemState(piece.id, 1) as { ok: boolean };
    if (!ready.ok) {
      stopRun(
        "verus doomknight: 9414 consumes " +
          piece.name +
          " and this character holds none; farm it first (" +
          piece.from +
          ")"
      );
    }
  }

  // Every requirement is held and unbanked, so the plan has nothing to fill.
  bot.questPlan(QUEST, {});

  bot.notify("Verus DoomKnight: Necrotic Blade done");
}
