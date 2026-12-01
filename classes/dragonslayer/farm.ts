/// name: Dragonslayer farm
/// desc: Dragon's Bane kept on the target and spent into the heaviest free press, with Impale and Incapacitate on their clocks and Charred kept up.
/// autoload: Dragonslayer

// Dragonslayer (Galanoth's questline, Tank Melee; the `(Infinity)` twin only
// works in Infinity and is not this class). Bar, costs and cooldowns from
// aqwwiki.wikidot.com/dragonslayer-class:
// aa Auto Attack (0/2s), a1 Scorched Steel (0/4s), a2 Impale (0/10s),
// a3 Incapacitate (0/12s), a4 Dragon's Bane (50/2s).
// - Scorched Steel (a1): 100% damage, +5 mana on hit, applies Charred
//   (-15% damage resistance, 15s). Against Dragonbane it also applies
//   Cindered Scales, another -15% resistance.
// - Impale (a2): 160% damage, Impaled (DoT) plus a heal over time. Against
//   Dragonbane it applies Infected Wound, a stronger DoT that also gives
//   +15% haste and crit.
// - Incapacitate (a3): 200% damage and Weakened (-15% outgoing, 15s).
//   Against Dragonbane it applies Incapacitated (-15% outgoing more, 3s
//   stun).
// - Dragon's Bane (a4): 120% damage that cannot miss; on a Dragonkin target
//   it applies Dragonbane (10s), which the other three skills consume for
//   their upgraded effect.
// - Passives: Aggression (+10% hit and physical damage), Resolute (+10%
//   damage resistance), Veteran Slayer (skills hit Dragonkin harder).
//
// The whole bar is free except Bane, so mana only gates the Bane press and
// the rotation is priced around keeping Dragonbane standing rather than
// around a mana pool. `s.usable` folds readiness and cost, so a Bane the
// pool cannot pay for slides down to the free presses.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target) return null;

  // Bane is the only press that costs mana and the only source of
  // Dragonbane, which is what upgrades the other three; it goes up first.
  const bane = target.aura("Dragonbane");
  if (!bane && s.usable("Dragon's Bane")) return "Dragon's Bane";

  // Spend Dragonbane heaviest first: Incapacitate is the 200% press plus a
  // stun, Impale the 160% one plus the stronger DoT, and Scorched Steel
  // still takes the shred when the other two are down.
  if (bane) {
    if (s.usable("Incapacitate")) return "Incapacitate";
    if (s.usable("Impale")) return "Impale";
    if (s.usable("Scorched Steel")) return "Scorched Steel";
  }

  if (s.usable("Incapacitate")) return "Incapacitate";
  if (s.usable("Impale")) return "Impale";
  if (s.usable("Scorched Steel")) return "Scorched Steel";

  // Nothing else is up and Bane is still the hardest hit on the bar.
  if (s.usable("Dragon's Bane")) return "Dragon's Bane";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
