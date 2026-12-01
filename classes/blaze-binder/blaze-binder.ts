/// name: Blaze Binder farm
/// desc: Three-target burn lane: Fire in Your Skin on its 14s buff, Dark Fire and Choking Shadow Smoke kept burning, Combustion Blaze the guaranteed-crit filler.
/// autoload: Blaze Binder

// Blaze Binder (Tier II Offensive Caster; the AC and Merge versions are the
// same kit). Bar, costs and cooldowns from aqwwiki.wikidot.com/blaze-binder-merge:
// aa Fire Bolt (0/2s), a1 Combustion Blaze (10/4s), a2 Choking Shadow Smoke
// (25/8s), a3 Fire in Your Skin (30/16s), a4 Dark Fire (25/12s).
// Every hostile skill hits 3 targets, so this is a lane farm where the bar
// keeps three DoTs standing rather than bursting one monster.
// - Fire Bolt (aa): physical, 3 targets.
// - Combustion Blaze (a1): 10 mana off a 4s cooldown, guaranteed to crit and
//   unavoidable, plus its own 4s DoT. The cheap press that pays for the rest,
//   and the only guaranteed damage on the bar.
// - Choking Shadow Smoke (a2): Shadow Smoked, an 8s DoT on 3 targets, -30% to
//   their hit chance, and a chance to stun 4s. No damage on cast, so it is
//   upkeep, not a nuke.
// - Fire in Your Skin (a3): Burning Ward (-40% incoming damage and thorns,
//   6s), a HoT for 8s, and Blazing Speed (+15% haste, 14s) — the haste window
//   is the longest buff on the bar and 16s off cooldown leaves a 2s hole.
// - Dark Fire (a4): 350% spell damage on 3 targets, guaranteed non-crit,
//   unavoidable, plus an 8s DoT, and a chance of Burnt to a Crisp (+10% DoT
//   damage taken) or Shrouded in Shadow Flame (-10% their damage).
// - Passives: Sear Flesh (+20% DoT damage), Sear Bone (+10% outgoing),
//   Burn at Both Ends (occasional haste and mana regen spikes).
//
// Order: the self buff first because its haste is throughput for every press
// behind it, then the two big DoTs on their own cooldowns, then Combustion
// Blaze filling every gap. Sear Flesh is why the DoT side leads: the class's
// damage is the three burns, not the 350% hit alone.
//
// Mana comes from hits and crits against HP total on an Offensive Caster
// pool: a1 is 10, a2 and a4 are 25, a3 is 30. `s.usable` folds readiness and
// cost, so a starved tick slides down to Fire Bolt instead of stalling.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  // 14s of haste against a 16s cooldown: refresh inside the hole, not on the
  // second it closes, so the window never lapses mid-lap.
  const speed = me.aura("Blazing Speed");
  if ((!speed || speed.remainingMs < 3000) && s.usable("Fire in Your Skin")) {
    return "Fire in Your Skin";
  }

  if (!target) return null;

  // The 12s press with the biggest hit on the bar and a DoT under it.
  const darkFire = target.aura("Dark Fire");
  if ((!darkFire || darkFire.remainingMs < 3000) && s.usable("Dark Fire")) {
    return "Dark Fire";
  }

  const smoke = target.aura("Shadow Smoked");
  if ((!smoke || smoke.remainingMs < 2500) && s.usable("Choking Shadow Smoke")) {
    return "Choking Shadow Smoke";
  }

  // Guaranteed crit, 10 mana, 4s: the filler that also feeds the pool.
  const blaze = target.aura("Combustion Blaze");
  if ((!blaze || blaze.remainingMs < 1500) && s.usable("Combustion Blaze")) {
    return "Combustion Blaze";
  }

  if (s.usable("Dark Fire")) return "Dark Fire";
  if (s.usable("Choking Shadow Smoke")) return "Choking Shadow Smoke";
  if (s.usable("Combustion Blaze")) return "Combustion Blaze";
  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
