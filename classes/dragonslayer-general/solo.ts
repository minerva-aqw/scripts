/// name: Dragonslayer General solo
/// desc: Inspired and Keen Eye standing, Dragon's Demise on its clock, then General's Dragonbane spent into whichever of Piercing Eye, Seared Scales and Instilled Fear is missing.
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
// Single target, and only Demise costs mana, so the rotation is not mana
// limited: the buffs and the shreds are free and are what the class is
// worth. `s.usable` folds readiness and cost.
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

  // Keen Eye is the caster's own stack (to 5) on an 8s clock, so Piercing
  // Wyvern's Eye is spammed until capped and then only refreshed.
  const keen = me.aura("Keen Eye");
  if ((!keen || (keen.stacks || 0) < 5) && s.usable("Piercing Wyvern's Eye")) {
    return "Piercing Wyvern's Eye";
  }

  // Spend General's Dragonbane on whichever upgraded effect is missing,
  // in the order that pays most: Piercing Eye (-10% hit, crit and damage,
  // to 5), Seared Scales (-8% resistance, to 5), Instilled Fear (-25% haste
  // and dodge). The free skill that carries the shred outdamages Demise
  // over its life, and Demise reapplies the window on its own press.
  const bane = target.aura("General's Dragonbane");
  if (bane) {
    if (!target.aura("Piercing Eye") && s.usable("Piercing Wyvern's Eye")) {
      return "Piercing Wyvern's Eye";
    }
    if (!target.aura("Seared Scales") && s.usable("Searing Steel")) {
      return "Searing Steel";
    }
    if (!target.aura("Instilled Fear") && s.usable("Inspired")) {
      return "Inspired";
    }
  }

  // 300%, the Forgone Conclusion heal, and the only General's Dragonbane
  // source: the one press worth mana, spent on its clock.
  if (s.usable("Dragon's Demise")) return "Dragon's Demise";

  // Charred is the free -15% resistance and Searing Steel is what applies it.
  const charred = target.aura("Charred");
  if ((!charred || charred.remainingMs < 2000) && s.usable("Searing Steel")) {
    return "Searing Steel";
  }

  if (s.usable("Searing Steel")) return "Searing Steel";
  if (s.usable("Piercing Wyvern's Eye")) return "Piercing Wyvern's Eye";
  if (s.usable("Inspired")) return "Inspired";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
