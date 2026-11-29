/// name: Master Ranger farm
/// desc: Build Mark to six, spend it on Explosive Bolt, and keep the burn and the HoT on the two targets in front of you.
/// autoload: Master Ranger

// Master Ranger (Sandsea rank 10 / Class Hall, Dodge Melee). Identical to
// Ranger; bar, costs and cooldowns from aqwwiki.wikidot.com/master-ranger:
// a1 Rapid Fire (0/1.5s, the auto), a2 Mark For Death (0/1.5s), a3 Scorching
// Arrow (15/3s), a4 Explosive Bolt (25/9s), a5 Vampiric Shot (10/9s). Every
// one of them hits two targets, which is the whole reason the class is the
// mid-game farmer.
// - Mark For Death (a2): applies Death Mark to the foes (+5% damage taken per
//   stack) and Mark to me (+empowers a3/a4/a5). Both stack to 6 for 10s, and
//   it costs nothing — the builder and the free filler.
// - Scorching Arrow (a3): burn for 10s scaled by Mark, does not spend Mark.
// - Explosive Bolt (a4): 170% attack power *per Mark*, and it spends them.
//   Six stacks is the big hit; spending at two is throwing the stacks away.
// - Vampiric Shot (a5): damage plus a 10s HoT, both scaled by Mark, spends
//   nothing. The class's only sustain.
// - Passives: Ranger Secrets (+15% dodge, +7% haste), Target Vitals (+15%
//   crit, +10% hit).
// Mana comes from landing hits, crits and dodges, so the free presses (a1,
// a2) are what pays for a3/a4/a5; `s.usable` is the affordability check.
//
// Loop: build to six Mark with Mark For Death's 1.5s cooldown, then spend on
// Explosive Bolt at six — nine seconds to build against a nine-second
// cooldown, so the two line up lap for lap. The burn and the HoT are pressed
// at high Mark rather than on their own cooldowns, because both scale with it
// and neither spends it.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target) return null;

  const mark = me.aura("Mark");
  const stacks = mark ? mark.stacks : 0;
  const burn = target.aura("Scorching Arrow");
  const hurt = me.hpPct < 65;

  // At six Marks the window is open: refresh the burn at full Mark first,
  // then spend the stacks on the bolt. Both fit in the same 10s window, and
  // the bolt's nine-second cooldown is what the six Marks take to build.
  if (stacks >= 6) {
    if (s.usable("Scorching Arrow") && (!burn || burn.remainingMs < 4000)) {
      return "Scorching Arrow";
    }
    if (s.usable("Explosive Bolt")) return "Explosive Bolt";
  }

  // Sustain and damage in one press, scaled by the stacks it does not spend.
  if (s.usable("Vampiric Shot") && (hurt || stacks >= 4)) return "Vampiric Shot";

  // The burn lapsed while the stacks are still up: rebuild it here, not at
  // one Mark, where it is worth a third as much.
  if (!burn && stacks >= 4 && s.usable("Scorching Arrow")) return "Scorching Arrow";

  // Build. Free, and the only thing that raises the target's damage taken.
  if (stacks < 6 && s.usable("Mark For Death")) return "Mark For Death";

  // Stacked and spent: keep the burn from falling off, then the auto.
  if (s.usable("Scorching Arrow") && !burn) return "Scorching Arrow";
  if (s.usable("Vampiric Shot")) return "Vampiric Shot";
  return s.usable("Rapid Fire") ? "Rapid Fire" : null;
}
