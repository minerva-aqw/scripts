/// name: Pyromancer farm
/// desc: Scorch on a 6s clock, spent for double damage and an Incinerate stack by Flame Orb and Withering Blast, Burning Ward when hurt.
/// autoload: Pyromancer

// Pyromancer (Offensive Caster; the AC and Merge versions are the same kit).
// Bar, costs and cooldowns from aqwwiki.wikidot.com/pyromancer-class-ac:
// aa Auto Attack (0/2s), a1 Sear (10/4s), a2 Withering Blast (15/8s),
// a3 Burning Ward (30/16s), a4 Flame Orb (20/16s).
// - Sear (a1): light damage plus Scorch, a 6s DoT. The cheapest press and
//   the only thing that applies Scorch, so the whole bar is priced against
//   keeping it up.
// - Withering Blast (a2): damage plus Withering Burn (-10% outgoing damage,
//   8s). With Scorch up it consumes it for double damage and one Incinerate
//   stack (+10% incoming DoT damage, 10s, to 10).
// - Burning Ward (a3): a heal plus Burning Ward (-50% incoming damage, 6s,
//   1000 a hit back at the attacker). It doubles the thorns for free when
//   Scorch is up, but the heal is what it is cast for.
// - Flame Orb (a4): high damage plus a 10s DoT, and the other Scorch
//   consumer: double damage plus an Incinerate stack.
// - Passives: Heat of the Knight (-10% incoming), Melt Faces (+10% outgoing
//   and hit chance), Burn at Both Ends (+15% haste).
//
// Two spenders cannot share one Scorch, so the loop is: Sear, spend, Sear,
// spend. Flame Orb is the 16s press and takes the Scorch whenever it is back;
// Withering Blast spends the refills in the eight seconds between. Both
// consumers add Incinerate, which is why the DoT side of the class is worth
// the 4s Sear cadence rather than a bigger nuke off cooldown.
//
// Mana comes from hits and crits on an Offensive Caster pool: a1 is 10, a2 is
// 15, a4 is 20, a3 is 30. `s.usable` folds readiness and cost, so a starved
// tick slides down to the auto instead of stalling.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  const ward = me.aura("Burning Ward");
  if (me.hpPct < 70 && (!ward || ward.remainingMs < 2500)
      && s.usable("Burning Ward")) return "Burning Ward";

  if (!target) return null;

  // The wiki names the DoT "Scorch" in Sear's notes and "Scorched" in the
  // spender notes; both spellings are the same aura on the same target.
  const scorch = target.aura("Scorch") || target.aura("Scorched");

  if (scorch) {
    // Flame Orb first: it is the 16s press, so it gets the Scorch every time
    // it is back and Withering Blast takes the refills.
    if (s.usable("Flame Orb")) return "Flame Orb";
    if (s.usable("Withering Blast")) return "Withering Blast";
    // Both spenders are down: nothing better than keeping the DoT burning,
    // and Sear is 4s so it is back before Scorch lapses.
    if (scorch.remainingMs < 2000 && s.usable("Sear")) return "Sear";
    return s.usable("Auto Attack") ? "Auto Attack" : null;
  }

  if (s.usable("Sear")) return "Sear";
  // No Scorch and Sear is somehow not up: the spenders still hit hard on
  // their own, Scorch doubles that only when it is there to be consumed.
  if (s.usable("Flame Orb")) return "Flame Orb";
  if (s.usable("Withering Blast")) return "Withering Blast";
  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
