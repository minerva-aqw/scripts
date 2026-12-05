/// name: ShadowScythe General farm
/// desc: Blast and Picker stack Consuming Shadows across the pack, Void detonates at four plus, Rebirth heals, Slam fills.
/// autoload: ShadowScythe General

// ShadowScythe General (Full Hybrid, no mana pool). Refs, costs, and
// cooldowns from aqwwiki.wikidot.com/shadowscythe-general-class-merge:
// aa Auto Attack, a1 Shadow Slam (0/3s), a2 Shadow Blast (0/8s),
// a3 Bone Picker (0/6s), a4 Undead Rebirth (0/10s),
// a5 Shadow Void (0/12s).
// - Shadow Slam (a1): single-target hit plus one stack of Consuming
//   Shadows (-8% own damage resistance, +skill damage, 20s, to 10).
//   The filler that keeps building on one target.
// - Shadow Blast (a2): 6-target hit, one Consuming Shadows stack per
//   target hit, plus Rush of Unlife (+40% haste, 8s). One press into a
//   pack is most of a detonation by itself.
// - Bone Picker (a3): 6-target hit, one Consuming Shadows stack, plus a
//   stack of Undead Assembly (+10% damage and healing, 15s, to 4).
// - Undead Rebirth (a4): a 4s HoT plus an anti-heal aura and a Shadow
//   Seal that blocks the common light-blessing auras. A heal first.
// - Shadow Void (a5): the nuke — big hit on the primary target, less on
//   up to 5 others, always crits, cannot miss, damage scaled by Consuming
//   Shadows stacks and consuming them, plus -30% foe dodge and hit.
// - Passives: damage resistance up to 80%, +30% hit, +20% crit chance.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null). Readiness is the
// snapshot's own answer (`s.usable`); the nuke's timing is the stack count.
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  // Undead Rebirth: 0 mana, 10s. A heal first: at low health the HoT is
  // worth it with or without a target.
  if (me.hpPct < 60 && s.usable("Undead Rebirth")) return "Undead Rebirth";

  if (!target) return null;

  // Shadow Void: 0 mana, 12s. It eats the stacks, so it waits until there
  // is something worth eating: four stacks, which one Blast into a pack
  // already passes. Below that the builders below out-damage it.
  const consuming = me.aura("Consuming Shadows");
  const stacks = consuming && consuming.stacks ? consuming.stacks : 0;
  if (stacks >= 4 && s.usable("Shadow Void")) return "Shadow Void";

  // Shadow Blast: 0 mana, 8s. A stack per target hit plus the haste buff,
  // so it leads every lap against more than one foe.
  if (s.usable("Shadow Blast")) return "Shadow Blast";

  // Bone Picker: 0 mana, 6s. The second stack source plus Undead Assembly
  // upkeep — the recast is both the hit and the refresh.
  if (s.usable("Bone Picker")) return "Bone Picker";

  // The nuke is still waiting on stacks past this point, so a ready Void
  // with fewer than four is a wasted detonation held, not a miss: Slam
  // builds the last stacks instead.
  if (s.usable("Shadow Slam")) return "Shadow Slam";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
