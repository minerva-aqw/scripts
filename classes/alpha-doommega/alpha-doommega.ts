/// name: Alpha DOOMmega solo
/// desc: Medic heal upkeep, Maul stun on cooldown, Bunker Buster execute, Double Strike shred spam.
/// autoload: Alpha DOOMmega

// Alpha DOOMmega (Tank Melee; duplicate of the Alpha Omega kit). Refs,
// costs, and cooldowns from aqwwiki.wikidot.com/alpha-doommega:
// aa Auto Attack (0/2s), a1 Double Strike (5/2s), a2 Maul (20/10s),
// a3 Field Medic (20/10s), a4 Bunker Buster (10/15s).
// - Double Strike (a1): bonus damage off the target's current health
//   plus -15% damage resistance for 5s. The spam: the shred never drops
//   when this leads.
// - Maul (a2): stun plus anti-heal for 3s. The interrupt, pressed on
//   cooldown into the shred above.
// - Field Medic (a3): heals self plus up to 6 allies, plus a 10s HoT
//   with +30% damage and DoT resistance. A heal first: at low health it
//   is worth it with or without a target, and the resistance half keeps
//   it on cooldown even at full.
// - Bunker Buster (a4): unavoidable crit true damage, bigger the lower
//   the target is. The execute: hold for the back half of the fight,
//   where it hits hardest.
// - Passives: +10% outgoing physical and Strength, +15% resistances,
//   +30% hit and +10% haste.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null). Readiness and mana
// are the snapshot's own answers (`s.usable`), so this function decides by
// health, aura, and target state only.
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  // Field Medic: 20 mana, 10s. A heal first: at low health the burst plus
  // the HoT is worth it with or without a target.
  if (me.hpPct < 60 && s.usable("Field Medic")) return "Field Medic";

  if (!target) return null;

  // Maul: 20 mana, 10s. Stun plus anti-heal, pressed on cooldown so the
  // target spends the fight interrupted instead of acting.
  if (s.usable("Maul")) return "Maul";

  // Bunker Buster: 10 mana, 15s. True damage that cannot miss and scales
  // off missing health — held for the back half, where it executes.
  if (target.hpPct < 50 && s.usable("Bunker Buster")) return "Bunker Buster";

  // Field Medic upkeep: the +30% damage and DoT resistance rides 10s on a
  // 10s cooldown, so a recast as it fades keeps it permanent.
  const medic = me.aura("Field Medic");
  if ((!medic || medic.remainingMs < 2000) && s.usable("Field Medic")) {
    return "Field Medic";
  }

  // A fresh full-health target still eats a Buster: 15s of true damage
  // waiting is damage lost, and the execute window comes back around.
  if (s.usable("Bunker Buster")) return "Bunker Buster";

  // Double Strike: 5 mana, 2s. Bonus damage plus the -15% resistance
  // shred — everything above is already waiting, so this fills every
  // remaining tick and the shred never drops.
  if (s.usable("Double Strike")) return "Double Strike";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
