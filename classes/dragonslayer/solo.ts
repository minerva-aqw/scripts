/// name: Dragonslayer solo
/// desc: Dragon's Bane kept on the target and spent into whichever upgraded effect the fight is missing, Charred and the free presses on their clocks.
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
// The bar is single target and free except Bane, so mana only decides when
// the next Bane goes up. Outside Dragonkin fights Bane is a plain 120% press
// that never misses. `s.usable` folds readiness and cost.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target) return null;

  // Bane is the only press that costs mana and the only source of
  // Dragonbane, which every upgraded effect below needs standing.
  const bane = target.aura("Dragonbane");
  if (!bane && s.usable("Dragon's Bane")) return "Dragon's Bane";

  // With Dragonbane up, the spend goes to the upgraded effect the fight is
  // missing rather than to raw damage: Cindered Scales is another -15%
  // resistance, Infected Wound is the stronger DoT plus +15% haste and
  // crit, Incapacitated is the extra outgoing cut and the stun. Rotating
  // the three keeps them all standing, which is worth more than spending
  // every Bane on the same 200% press.
  if (bane) {
    if (!target.aura("Cindered Scales") && s.usable("Scorched Steel")) {
      return "Scorched Steel";
    }
    if (!target.aura("Infected Wound") && s.usable("Impale")) return "Impale";
    if (!target.aura("Incapacitated") && s.usable("Incapacitate")) {
      return "Incapacitate";
    }
  }

  if (s.usable("Incapacitate")) return "Incapacitate";
  if (s.usable("Impale")) return "Impale";
  if (s.usable("Scorched Steel")) return "Scorched Steel";
  if (s.usable("Dragon's Bane")) return "Dragon's Bane";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
