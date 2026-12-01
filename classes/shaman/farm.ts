/// name: Shaman farm
/// desc: Elemental Embrace kept standing on the target, Ancestor's Flame and Hydrophobia run as a doubled pair, Dry Lightning spent the moment it is up.
/// autoload: Shaman

// Shaman (Arcangrove Rank 10, Power Caster; the 0 AC shop version). Bar,
// costs and cooldowns from aqwwiki.wikidot.com/shaman:
// aa Auto Attack (0/2s), a1 Ancestor's Flame (15/4s), a2 Hydrophobia
// (15/4s), a3 Dry Lightning (30/16s), a4 Elemental Embrace (30/16s).
// - Ancestor's Flame (a1): moderate damage to 3 targets and applies
//   Scorched Spirit (5s). The only source of Scorched Spirit.
// - Hydrophobia (a2): moderate damage to 3 targets, doubled against a
//   Scorched Spirit target, and applies Hydrophobia to the caster, a HoT.
//   The class's only heal.
// - Dry Lightning (a3): 300% spell damage on one target, the burst button.
// - Elemental Embrace (a4): light damage, cannot miss or crit, applies
//   Elemental Embrace for 60s — negates the target's evasion and crit
//   chance and makes every Shaman spell stronger, stacking with each cast
//   against that target.
// - Passives: Ancestral Teachings (+30% Intellect and Wisdom), Primal Fury
//   (+8% crit chance).
//
// Mana comes from striking and being struck on a Power Caster pool. Embrace
// is 30 every 60s and Dry Lightning is 30 every 16s, so the 15-cost pair is
// what actually fills the bar. `s.usable` folds readiness and cost, so a
// starved tick slides down to the auto instead of stalling.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  const hot = me.aura("Hydrophobia");
  if (me.hpPct < 70 && (!hot || hot.remainingMs < 2000)
      && s.usable("Hydrophobia")) return "Hydrophobia";

  if (!target) return null;

  // Embrace is the amplifier every other skill is priced against, and it is
  // also the only thing that strips the target's evasion and crit. It lasts
  // 60s on a 16s cooldown, so it is recast only as it lapses: a cast while
  // the stacks are still standing throws them away.
  const embrace = target.aura("Elemental Embrace");
  if ((!embrace || embrace.remainingMs < 10000)
      && s.usable("Elemental Embrace")) return "Elemental Embrace";

  // Dry Lightning scales with Embrace only, so it is spent on its own clock
  // rather than saved for the Scorched Spirit window.
  if (s.usable("Dry Lightning")) return "Dry Lightning";

  // Hydrophobia doubles only against Scorched Spirit and Ancestor's Flame
  // is the only way to apply it, so the two run as a pair, not on cooldown.
  const scorched = target.aura("Scorched Spirit");
  if (!scorched && s.usable("Ancestor's Flame")) return "Ancestor's Flame";
  if (scorched && s.usable("Hydrophobia")) return "Hydrophobia";
  if (s.usable("Ancestor's Flame")) return "Ancestor's Flame";
  if (s.usable("Hydrophobia")) return "Hydrophobia";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
