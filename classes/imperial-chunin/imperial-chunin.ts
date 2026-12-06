/// name: Imperial Chunin farm
/// desc: Chi Blast nuke on cooldown, Spinning Dragon shield, Wind blind, Tsunami slow, Chi Strike filler.
/// autoload: Imperial Chunin

// Imperial Chunin (Tank Melee, 2-target bruiser; same kit as Chunin AC and
// Chunin Merge). Refs, costs, and cooldowns from
// aqwwiki.wikidot.com/imperial-chunin:
// aa Chi Strike (0/2s), a1 Tsunami Strike (10/4s),
// a2 Paralyzing Wind (20/6s), a3 Spinning Dragon (30/6s),
// a4 Chi Blast (30/12s).
// - Chi Strike (aa): 2-target hit with a chance of Rejuvenation (a 6s
//   HoT), and a rare Ancestor's Favor proc (+haste, dodge, mana and
//   health regen, 6s). The filler: everything below is already waiting.
// - Tsunami Strike (a1): 150% to 2 targets, -50% foe haste for 4s.
// - Paralyzing Wind (a2): 200% to 2 targets, -50% foe hit chance for 6s.
//   The blind, so it runs ahead of the slow.
// - Spinning Dragon (a3): 100% to 2 targets, 50% chance the foes' next
//   hit deals 0, 10s window. The shield half is why it leads the lap.
// - Chi Blast (a4): 380% to 2 targets, 2s stun, cannot miss. The nuke:
//   fire on cooldown.
// - Passives: +5% haste and +15% outgoing, +10% hit and damage
//   resistance.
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

  // Chi Blast: 30 mana, 12s. 380% that cannot miss plus a 2s stun — the
  // hardest hit in the kit, so it goes the moment it is ready.
  if (s.usable("Chi Blast")) return "Chi Blast";

  // Spinning Dragon: 30 mana, 6s. Half the foes' next hits deal 0 for
  // 10s, so it leads the debuff lap rather than trailing it.
  if (s.usable("Spinning Dragon")) return "Spinning Dragon";

  // Paralyzing Wind: 20 mana, 6s. -50% foe hit chance for 6s, matching
  // its own cooldown — full uptime when cast on time.
  if (s.usable("Paralyzing Wind")) return "Paralyzing Wind";

  // Tsunami Strike: 10 mana, 4s. The slow and the cheapest press, so it
  // fills ahead of the free auto.
  if (s.usable("Tsunami Strike")) return "Tsunami Strike";

  // Chi Strike: 0 mana, 2s. Two targets plus the HoT chance and the rare
  // Ancestor's Favor — everything above is waiting, so this fills every
  // remaining tick.
  if (s.usable("Chi Strike")) return "Chi Strike";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
