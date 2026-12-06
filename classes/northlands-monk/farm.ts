/// name: Northlands Monk farm
/// desc: Winter Wind's damage-taken debuff first, Northland Lights for the Frostval Spirit stack, the Spirit Bomb on that stack, Present on cooldown.
/// autoload: Northlands Monk

// Northlands Monk (Offensive Caster, dropped by the Frozensoul Queen). Bar,
// costs and auras from aqwwiki.wikidot.com/northlands-monk-class-free-player:
// 1 Auto Attack (0/2s), 2 Present (10/6s), 3 Winter Wind (15/8s),
// 4 Northland Lights (15/12s), 5 Holiday Spirit Bomb (20/14s). Fortitude
// (rank 4, +10% damage resistance), Peacebringer (rank 4, +10% HoT and DoT
// power) and Festive Fury (rank 10, +8% damage, crit chance and crit damage)
// are passives and have no button.
// - Present: a small, medium or large DoT on the target and the same size HoT
//   on you, 4s, on a 6s cooldown. It is the only heal and the only DoT.
// - Winter Wind: -15% haste and +15% damage taken on the target for 10s, on
//   an 8s cooldown. Against a 10s debuff it is a permanent multiplier, so it
//   is pressed before anything that deals damage.
// - Northland Lights: +10% hit, haste and outgoing damage for 10s, on a 12s
//   cooldown, and one Frostval Spirit stack (+5% outgoing damage, 8s) for
//   every ally it buffs. Solo that is the one stack the nuke scales on.
// - Holiday Spirit Bomb: the nuke. Its damage grows with Frostval Spirit, so
//   it waits for at least one stack rather than spending the stackless press.
//
// Mana comes from hitting and being hit, and the kit costs 60 a cycle: the
// `s.usable` gates drop the presses the pool cannot pay for, and the tick
// falls through to the auto attack instead of holding on one skill.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target || !target.alive) return null;

  // The multiplier, and it is the cheapest of the four.
  if (!target.aura("Winter Wind") && s.usable("Winter Wind")) return "Winter Wind";

  // The buff, and the only source of the stack the nuke reads.
  if (!me.aura("Northland Lights") && s.usable("Northland Lights")) return "Northland Lights";

  // One stack is the floor: below it the bomb is a plain hit with a 14s
  // cooldown. An aura that cannot be read falls through to firing it.
  const spirit = me.aura("Frostval Spirit");
  if ((!spirit || spirit.stacks >= 1) && s.usable("Holiday Spirit Bomb")) return "Holiday Spirit Bomb";

  // The DoT and the HoT, both wanted on every cooldown.
  if (s.usable("Present")) return "Present";

  if (s.usable("Auto Attack")) return "Auto Attack";
  return null;
}
