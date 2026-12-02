/// name: Verus DoomKnight - Necrotic Blade
/// desc: Quest 9414: hands in the five weapons and helms farmed by bots/items; it stops naming the one that is missing.

const QUEST = 9414;

// 9414 consumes all five, so this file only unbanks and hands them in. Each
// piece has its own bot under bots/items/.
const PIECES = [
  { id: 17488, name: "ShadowReaper Of Doom", file: "bots/items/shadowreaper-of-doom.ts" },
  { id: 45253, name: "Sepulchure's Original Helm", file: "bots/items/sepulchures-original-helm.ts" },
  { id: 47838, name: "Arch DoomKnight Helm", file: "bots/items/arch-doomknight-helm.ts" },
  { id: 77407, name: "Dragonlord of Evil", file: "bots/items/dragonlord-of-evil.ts" },
  { id: 79599, name: "DoomTech DoomKnight", file: "bots/items/doomtech-doomknight.ts" },
];

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 80);

  for (const piece of PIECES) {
    const ready = bot.ensureItemState(piece.id, 1) as { ok: boolean };
    if (!ready.ok) {
      stopRun(
        "verus doomknight: 9414 consumes " +
          piece.name +
          " and this character holds none; run " +
          piece.file +
          " first"
      );
    }
  }

  // Every requirement is held and unbanked, so the plan has nothing to fill.
  bot.questPlan(QUEST, {});

  bot.notify("Verus DoomKnight: Necrotic Blade done");
}
