/// name: Necrotic Chronomancer farm
/// desc: Fixed 2-3-5-4 rotation: Bleeding Time, Temporal Reanimation, ShadowScythe's Future, ShadowScythe's Past, on repeat.
/// autoload: Necrotic Chronomancer

// Necrotic Chronomancer (Nechronomancer; HeroMart calendar class, Power
// Melee, Lucky). Bar, costs and auras from
// aqwwiki.wikidot.com/necrotic-chronomancer and the Vanaheim NCM guide:
// 1 Mortification (0/2s, the auto attack), 2 Bleeding Time (0/2s),
// 3 Temporal Reanimation (13/5s), 4 ShadowScythe's Past (13/20s),
// 5 ShadowScythe's Future (13/2.5s). Clairvoyance, rank 4, is a passive
// (+10% hit and dodge) and has no button; the wiki lists it between Past and
// Future, which is why Future sits in slot 5 and not slot 4.
// - Mortification (1): 3 targets, and the only Necrosis source. Necrosis is
//   a 5s DoT stacking to 25, and 4's hit scales with it.
// - Bleeding Time (2): 0 mana, 3 targets. +1 Chaos Rift (self, 30s, to 4),
//   Eternal Frenzy (+12% outgoing damage, 8s, to 8) and Passage of Time
//   (self-damage while in Frenzy, to 100). The rift is what 4 and 5 spend.
// - Temporal Reanimation (3): +30% haste and +20% crit a stack (to 3) for
//   8s on a 5s cooldown, so it is refreshed rather than timed.
// - ShadowScythe's Past (4): the nuke. Spends every Chaos Rift; the primary
//   target then takes the damage dealt in the last 10s under the rifts,
//   multiplied by the stacks spent. Unleashing Doom locks rift application
//   for 1s after it.
// - ShadowScythe's Future (5): spends Chaos Rift for the heal, and always
//   applies Debilitated (-20% hit/dodge/crit, 12s) and Flow of Time (+20%
//   HoT/DoT, and it wipes Passage of Time).
//
// The rotation is the fixed order 2-3-5-4, on repeat. 5 comes before 4, so the
// rift the loop builds is spent on the heal and the debuff before the nuke
// instead of after it: the wiki's boss loop is (2-3) x4 -> 4 -> 5, and this is
// the survivable half of that, with the heal landing every cycle rather than
// only when the bar gets low.
//
// A skill on cooldown or short of mana is skipped and the cycle advances past
// it, so a starved tick falls through to the 0-mana buttons rather than
// holding the whole order on one press. `s.usable` folds both.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null). The file is evaluated
// once, so `next` survives between ticks.
const ORDER = ["Bleeding Time", "Temporal Reanimation", "ShadowScythe's Future", "ShadowScythe's Past"];

let next = 0;

function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target || !target.alive) return null;

  // One walk around the order: the first ready press wins and the pointer
  // moves past it, so the next tick continues from there.
  for (let step = 0; step < ORDER.length; step++) {
    const skill = ORDER[next];
    next = (next + 1) % ORDER.length;
    if (s.usable(skill)) return skill;
  }

  if (s.usable("Auto Attack")) return "Auto Attack";
  return null;
}
