/// name: Infinite Legion Dark Caster farm
/// desc: Pact cash-in on cooldown, Scourge guaranteed-crit nuke, Combustion shred, Overshadowed debuff, Pulse filler.
/// autoload: Infinite Legion Dark Caster

// Infinite Legion Dark Caster (Offensive Caster, 3-target farm; same kit
// as the Evolved/Legion Evolved Dark Casters). Refs, costs, and cooldowns
// from aqwwiki.wikidot.com/infinite-legion-dark-caster:
// aa Dark Pulse (0/1.5s), a1 Overshadowed (15/3s), a2 Onyx Combustion
// (20/4s), a3 Stygian Pact (24/12s), a4 Soul Scourge (35/22s).
// - Dark Pulse (aa): single-target hit, 20% chance to stun 1s. The only
//   single-target button — filler once everything wide is waiting.
// - Overshadowed (a1): 55% magic to 3 targets, Blighted Sight (-7% foe
//   hit and haste, 8s, to 3 stacks).
// - Onyx Combustion (a2): 40% magic to 3 targets, Smouldering (-15% foe
//   damage resistance, 8s, to 3 stacks). The shred, so it leads.
// - Stygian Pact (a3): big self heal plus smaller ally heal, an HoT
//   scaled off gathered Souls, and +5% outgoing damage per Soul held,
//   then consuming them, for 10s. Both the sustain and the damage
//   window — pressed on cooldown, never held.
// - Soul Scourge (a4): 3-target hit that always crits, plus anti-heal
//   for 10s. The nuke.
// - Passives: +12% crit, +10% outgoing and +15% dodge, and from rank 10
//   every damaging skill but Pulse harvests Souls (35% per target hit,
//   20s, to 10) — against a pack a full Pact is a few casts away, which
//   is why the Pact is never held for a bigger count.
// - Mana: Dark Casters gain mana off all landed hits, so the rotation
//   spends freely and the engine holds what is not ready.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null). Readiness and mana
// are the snapshot's own answers (`s.usable`), so this function decides by
// cooldown order only.
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target) return null;

  // Stygian Pact: 24 mana, 12s. Heal, HoT, and up to +50% outgoing for
  // 10s off the Souls the spam below harvests — the whole rotation pays
  // for this window, so it leads every lap.
  if (s.usable("Stygian Pact")) return "Stygian Pact";

  // Soul Scourge: 35 mana, 22s. Guaranteed crits into the Pact window
  // above, plus the anti-heal — the hardest hit in the kit.
  if (s.usable("Soul Scourge")) return "Soul Scourge";

  // Onyx Combustion: 20 mana, 4s. The -15% resistance shred the nuke and
  // the spam both scale off, refreshed ahead of the weaker debuff.
  if (s.usable("Onyx Combustion")) return "Onyx Combustion";

  // Overshadowed: 15 mana, 3s. Hit and haste taken off the pack, and one
  // more Soul roll — filler above the auto, below the shred.
  if (s.usable("Overshadowed")) return "Overshadowed";

  // Dark Pulse: 0 mana, 1.5s. Single-target, so it only fills ticks where
  // nothing wide is ready — plus a 20% stun when it lands.
  if (s.usable("Dark Pulse")) return "Dark Pulse";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
