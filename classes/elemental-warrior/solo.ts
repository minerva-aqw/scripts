/// name: Elemental Warrior solo
/// desc: Elemental Axe under every window, Elemental Power kept up, Voltaic Overload on a high mana bar, and the Fire/Earth/Energy fusions spent on Molten Armor, Critical Mass and Incandescent.
/// autoload: Mythic Elemental Warrior

// Mythic Elemental Warrior; skills, icons and animations are shared with Ultra
// and Legendary Elemental Warrior, so the same rotation applies to all three.
// Refs, costs and cooldowns from aqwwiki.wikidot.com/mythic-elemental-warrior-class:
// aa Elemental Axe (0/2s), a1 Elemental Invocation (6/4s), a2 Blaze (10/4s),
// a3 Stoneskin (12/4s), a5 Voltaic Overload (12/6s). Full hybrid, 80% weapon
// damage, and mana on striking (more on crits) and on being struck.
// Two names that look alike are not the same thing: Elemental Axe is the
// rank-0 auto attack the bar keeps in slot 1 (0 mana, 2s, physical, medium
// range), while Elemental Power is the 5s buff Elemental Invocation puts on
// you. Aura reads below want Elemental Power. Slot 1 is asked for as
// "Auto Attack": a candidate literally named "aa"/"auto" is never cast as a
// skill, the engine resolves it through the client's own getAutoAttack.
// - Elemental Invocation: Elemental Power on you for 5s (-15% mana cost and
//   damage taken) and Mana Rift on the target for 10s (-15% dodge and crit).
//   Every Magic state in the kit is a conversion of Elemental Power, so this is
//   the primer; at a 4s cooldown against a 5s buff it chains with no gap.
// - Blaze: the damage row. Elemental Power becomes Fire Magic; it eats Earth
//   Magic for Incandescent (+100% END, +200% healing intake, 20s) and Energy
//   Magic for Critical Mass (+25% crit chance, +125% crit damage, 10s).
// - Stoneskin: the only heal (doubled while Elemental Power is up, which it
//   turns into Earth Magic). It eats Fire Magic for Molten Armor (-60% damage
//   taken, 20s) and Energy Magic for Earthen Blessing (a 20s heal over time).
// - Voltaic Overload: 1200% of your *current* mana, so it is cast on a high bar
//   and never as a drain. Elemental Power becomes Energy Magic, which is where
//   Critical Mass comes from; it also eats Fire (+50% outgoing damage) and
//   Earth (+20% haste).
// - Passives: Command of Darkness (+15% STR, +75% END), Command of Light (+15%
//   INT, +12% haste and hit chance).
// The two buffs Voltaic Overload grants by eating Fire and Earth are not named
// in the notes available, so the rotation does not depend on them: it only
// keeps Voltaic from eating a state something else is waiting on.
// Aura names are the wiki's; check the aura tracker if a window ever looks off.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot and
// fires the one skill it names. An empty decision (null) *holds* the avatar
// rather than falling through to auto attacking, so the rotation asks for slot
// 1 explicitly at the end instead of returning null while a skill is cooling.
// Readiness and mana are the snapshot's own answers (`s.usable`), so this
// decides by aura state and the mana bar only.
function policy(s) {
  const me = s.self;
  if (!me || !me.alive) return null;

  const power = me.aura("Elemental Power");

  // Elemental Invocation: 6 mana, 4s cooldown. Refreshed before Elemental
  // Power lapses — nothing else in the kit makes a Magic state without it, and
  // it carries the -15% damage taken and the target's Mana Rift.
  if ((!power || power.remainingMs < 1500) && s.usable("Elemental Invocation")) {
    return "Elemental Invocation";
  }

  const target = s.target;
  if (!target) return null;

  const fire = me.aura("Fire Magic");
  const earth = me.aura("Earth Magic");
  const energy = me.aura("Energy Magic");
  const molten = me.aura("Molten Armor");
  const critical = me.aura("Critical Mass");
  const incandescent = me.aura("Incandescent");

  // Stoneskin: 12 mana, 4s. The heal, and the Fire conversion is the class's
  // real defence, so it comes before any damage while the bar is low.
  const hurt = me.maxHp > 0 && me.hp / me.maxHp < 0.65;
  if (hurt && s.usable("Stoneskin")) return "Stoneskin";

  // Molten Armor: -60% damage taken for 20s off a 4s cooldown, as long as Fire
  // Magic is held. Up before anything else spends HP.
  if (fire && (!molten || molten.remainingMs < 3000) && s.usable("Stoneskin")) {
    return "Stoneskin";
  }

  // Critical Mass: +25% crit chance, +125% crit damage, 10s, paid with the
  // Energy Magic that Voltaic Overload minted. Crits are also this class's
  // mana engine, so the window is worth a Blaze on its own.
  if (energy && (!critical || critical.remainingMs < 2000) && s.usable("Blaze")) {
    return "Blaze";
  }

  // Incandescent: +100% END and +200% healing intake for 20s, paid with Earth
  // Magic (which a heal under Elemental Power leaves behind). The sustain half
  // of the kit — it is what makes the next Stoneskin a big heal.
  if (earth && (!incandescent || incandescent.remainingMs < 4000) && s.usable("Blaze")) {
    return "Blaze";
  }

  // Voltaic Overload: 12 mana, 6s, 1200% of the mana you are holding, so only
  // on a high bar. Held back while Earth or Energy is in hand, because casting
  // it would eat the state the two fusions above are waiting on.
  if (!earth && !energy && me.maxMp > 0 && me.mp >= me.maxMp * 0.6) {
    if (s.usable("Voltaic Overload")) return "Voltaic Overload";
  }

  // Damage: Blaze, on the best damage per mana the class has. Cast under
  // Elemental Power it leaves Fire Magic behind, which the next Stoneskin turns
  // into Molten Armor.
  if (s.usable("Blaze")) return "Blaze";

  // Off cooldown but off the high bar: still worth the cast when nothing else
  // is up, and it keeps Energy Magic coming for the next Critical Mass.
  if (!earth && !energy && s.usable("Voltaic Overload")) return "Voltaic Overload";

  // Elemental Axe, the class's own slot-1 auto attack. It is also the mana
  // engine — Elemental Warriors gain mana on striking — so leaving it out
  // starves the whole bar, not just the damage. This is the last word: an
  // empty decision would hold the avatar until a cooldown came back.
  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
