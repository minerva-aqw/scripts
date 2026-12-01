/// name: Dragonslayer General farm
/// desc: Inspired and Keen Eye kept standing, Dragon's Demise spent on its clock for the Forgone Conclusion heal, Searing Steel and Piercing Wyvern's Eye filling.
/// autoload: Dragonslayer General

// Dragonslayer General (the merge/AC upgrade of Dragonslayer, Tank Melee;
// AC and Merge share the kit). Bar, costs and cooldowns from
// aqwwiki.wikidot.com/dragonslayer-general-class-merge:
// aa Auto Attack (0/2s), a1 Searing Steel (0/4s), a2 Inspired (0/15s),
// a3 Piercing Wyvern's Eye (0/8s), a4 Dragon's Demise (50/4s).
// - Searing Steel (a1): 120% damage, +5 mana on hit, applies Charred (-15%
//   damage resistance, 15s). Against General's Dragonbane it also applies
//   Seared Scales (-8% resistance, to 5 stacks).
// - Inspired (a2): +20% haste and damage resistance for 15s, doubled on
//   Dragonkin, and Focus on the target for 4s. Against General's Dragonbane
//   it applies Instilled Fear (-25% haste and dodge, 20s).
// - Piercing Wyvern's Eye (a3): applies Keen Eye to the caster (+5% hit,
//   crit and crit damage, to 5 stacks, 15s). Against General's Dragonbane it
//   applies Piercing Eye (-10% hit, crit and damage on the target, to 5).
// - Dragon's Demise (a4): 300% damage, cannot miss, applies General's
//   Dragonbane on Dragonkin, and Forgone Conclusion for 4s, which heals for
//   the damage dealt while it ran.
// - Passives: General's Insight (+10% crit and crit damage), Absolute
//   Resolution (+25% outgoing and damage resistance), Dragon Destroyer
//   (skills hit Dragonkin harder; Execute below 10% HP at Rank 10).
//
// Only Demise costs mana (50 on a 4s cooldown), so the rotation is not mana
// limited: the two buffs and the two shreds are free and are what the class
// is worth, and Demise is the press that pays for itself in healing.
// `s.usable` folds readiness and cost.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  // Inspired is free, lasts 15s on a 15s cooldown, and is the only
  // defensive press on the bar, so it is refreshed as it lapses.
  const inspired = me.aura("Inspired");
  if ((!inspired || inspired.remainingMs < 3000) && s.usable("Inspired")) {
    return "Inspired";
  }

  if (!target) return null;

  // Keen Eye is a self buff that stacks to 5 on an 8s clock, so Piercing
  // Wyvern's Eye is spammed until capped and then only refreshed.
  const keen = me.aura("Keen Eye");
  if ((!keen || (keen.stacks || 0) < 5) && s.usable("Piercing Wyvern's Eye")) {
    return "Piercing Wyvern's Eye";
  }

  // 300% and a heal over 4s: the one press worth mana, spent on its clock.
  if (s.usable("Dragon's Demise")) return "Dragon's Demise";

  // Charred is the free -15% resistance and Searing Steel is what applies
  // it; it also takes General's Dragonbane for Seared Scales.
  const charred = target.aura("Charred");
  if ((!charred || charred.remainingMs < 2000) && s.usable("Searing Steel")) {
    return "Searing Steel";
  }

  if (s.usable("Searing Steel")) return "Searing Steel";
  if (s.usable("Piercing Wyvern's Eye")) return "Piercing Wyvern's Eye";
  if (s.usable("Inspired")) return "Inspired";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
