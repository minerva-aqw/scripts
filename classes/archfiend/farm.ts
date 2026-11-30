/// name: ArchFiend farm
/// desc: Consumed by the Abyss and the two 26s buttons on their clocks, Fiendish Strike to eight marks, Mark of Death filling every gap.
/// autoload: ArchFiend

// ArchFiend (Nulgath, Full Hybrid; the AC twin of the Legendary ArchFiend).
// Bar, costs and cooldowns from aqwwiki.wikidot.com/archfiend-ac: a1 Mark of
// Death (0/2s), a2 Fiendish Strike (15/3s), a3 Consumed by the Abyss
// (15/3s), a4 Fiend Frenzy (25/26s), a5 Abyssal Contract (25/26s). Every
// attack is long or infinite range on 2 targets, so this is a lane-holding
// farm: nothing here repositions.
// - Mark of Death (a1): the auto. +4% damage taken per stack on the target,
//   12s, to 8 stacks. The whole bar is priced against this lane, which is why
//   it is never idle — 0 mana, 2s, always something to press.
// - Fiendish Strike (a2): the other half of that ledger. A stack of
//   ArchFiend's Mark on me, +5% crit chance each, 12s, to 8, and the stack
//   count is what Fiend Frenzy's leech is worth.
// - Consumed by the Abyss (a3): 25% haste for 6s off a 3s cooldown, and -25%
//   dodge on the foes for the same 6s. Haste is throughput for everything
//   above, so this is the first press whenever it is back.
// - Fiend Frenzy (a4): +120% crit damage for 8s to me and six allies, plus
//   Fiend Leech, a 2s HoT that scales with the Mark stacks a2 has built. 26s
//   cooldown, so it wants the marks already standing when it lands.
// - Abyssal Contract (a5): the second 26s button, a 2-target hit. Same clock
//   as a4, one press behind it, which is the guide's 3-4-5 order.
// - Passives: Blood of the Abyss (+30% crit damage, -75% magic damage) and
//   Eyes of the Abyss (+12% hit and crit chance). Crit damage is the stat
//   this class is built on, which is why a4's window leads the lap.
//
// The guides disagree on the lap's start — Solaris writes 3-4-5-3-2 and
// Vanaheim 4-2-3-5 — but both mean the same thing: a3 first for haste, the
// two 26s buttons behind it, then a2 and a1 refilling the marks. Written as
// a ladder, that is what the five rules below do; the only gate left is a2's
// eight-stack ceiling, so a full bar does not spend 15 mana on a mark it
// cannot hold.
//
// Mana: a2 and a3 are 15, a4 and a5 are 25, against a Full Hybrid pool fed
// by hits and crits. `s.usable` folds readiness and cost, so a starved tick
// slides down to the 0-mana auto instead of stalling.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target) return null;

  const marks = me.aura("ArchFiend's Mark");
  const markStacks = marks && marks.stacks ? marks.stacks : 0;

  // Haste, and the answer to anything that dodges: 6s of both off 3s.
  if (s.usable("Consumed by the Abyss")) return "Consumed by the Abyss";

  // The crit window. 26s, so it leads the lap behind a3 rather than waiting
  // for a bigger leech: the +120% crit damage is the class's whole damage.
  if (s.usable("Fiend Frenzy")) return "Fiend Frenzy";

  // The second 26s press, one step behind the window.
  if (s.usable("Abyssal Contract")) return "Abyssal Contract";

  // Refill the marks to their ceiling: crit chance now, leech later.
  if (markStacks < 8 && s.usable("Fiendish Strike")) return "Fiendish Strike";

  // The auto: it is the damage-taken debuff the rest of the lap reads.
  if (s.usable("Mark of Death")) return "Mark of Death";
  if (s.usable("Auto Attack")) return "Auto Attack";
  return null;
}
