/// name: Evolved Shaman farm
/// desc: Elemental Grasp kept standing for the stacking window, Furious Gale refreshed for Tailwing, Freezing Flame filling every gap, Refreshing Rain when hurt.
/// autoload: Evolved Shaman

// Evolved Shaman (Arcangrove Rank 10, 0 AC and AC share the kit; Power
// Caster). Bar, costs and cooldowns from
// aqwwiki.wikidot.com/evolved-shaman-0-ac:
// aa Auto Attack (0/2s), a1 Freezing Flame (15/6s), a2 Furious Gale
// (20/10s), a3 Refreshing Rain (20/15s), a4 Elemental Grasp (60/16s).
// - Freezing Flame (a1): moderate damage to 3 targets and applies either
//   Cold Burn (5s DoT) or Frozen (4s stun). The cheap stack.
// - Furious Gale (a2): damage to 3 targets, applies Headwind (-10% haste,
//   10s) to them and Tailwing (+10% haste, 10s) to the caster.
// - Refreshing Rain (a3): HoT for 10s on the caster and nearby allies, +25%
//   per Tailwing stack. The class's only heal.
// - Elemental Grasp (a4): light damage, cannot miss or crit, applies
//   Elemental Grasp for 60s — negates the target's evasion and crit chance
//   and makes the class's spells stronger with each cast against it.
// - Passives: Ancestral Teachings (+30% Intellect and Wisdom), Primal Fury
//   (+8% crit chance), Elemental Storm (Rank 10: a small chance to greatly
//   boost an AoE).
//
// While Grasp is up every Freezing Flame and Furious Gale cast adds a stack:
// +10% skill damage on both, +20% to Cold Burn, -5% more Headwind, +5% more
// Tailwing, all permanent until Grasp drops. Grasp itself is 60 of a Power
// Caster pool that refills only from striking and being struck, so this
// rotation keeps the two cheap casts running and pays the 60 only when the
// window is really closing.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  const rain = me.aura("Refreshing Rain");
  if (me.hpPct < 70 && (!rain || rain.remainingMs < 2000)
      && s.usable("Refreshing Rain")) return "Refreshing Rain";

  if (!target) return null;

  // Recast Grasp in its last seconds only. Recasting while stacks are
  // standing spends 60 mana to lose them, which is the whole damage of the
  // class; letting it lapse costs the same 60.
  const grasp = target.aura("Elemental Grasp");
  if ((!grasp || grasp.remainingMs < 10000)
      && s.usable("Elemental Grasp")) return "Elemental Grasp";

  // Tailwing is the self-haste the whole lane runs on, and it also scales
  // Refreshing Rain, so Furious Gale is refreshed ahead of the filler.
  const tail = me.aura("Tailwing");
  if ((!tail || tail.remainingMs < 2000) && s.usable("Furious Gale")) {
    return "Furious Gale";
  }

  // Freezing Flame is the cheapest stack and the only stun, so it takes
  // every gap Furious Gale leaves.
  const burn = target.aura("Cold Burn");
  if ((!burn || burn.remainingMs < 1500) && s.usable("Freezing Flame")) {
    return "Freezing Flame";
  }

  if (s.usable("Freezing Flame")) return "Freezing Flame";
  if (s.usable("Furious Gale")) return "Furious Gale";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
