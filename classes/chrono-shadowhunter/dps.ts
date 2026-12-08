/// name: Chrono ShadowHunter DPS
/// desc: The 5-3-4-3-4-2 chain — Silver Bullet, Tracer, FMJ, Tracer, FMJ, Reload on repeat, with Fire! whenever the bar is spent.
/// autoload: Chrono ShadowHunter

// Chrono ShadowHunter (HeroMart merge, Luck Hybrid DPS). Same kit as Chrono
// ShadowSlayer — aqwwiki lists the two classes with identical skills, costs
// and passives (aqwwiki.wikidot.com/chrono-shadowhunter). Bar and aura names
// as on chrono-shadowslayer-class:
// aa Fire! (15/0.2s), a1 Reload (0/6s), a2 Tracer Rounds (5/3s),
// a3 FMJ Rounds (5/1.5s), a4 Silver Bullet (5/6s).
// - Fire! (aa): 105% hybrid, cannot miss. Applies Bang to the caster, to 6,
//   and the sixth stack becomes Rounds Empty (mana to 0, mana cost +5000%).
//   Tracer and FMJ fire it for you, so one FMJ is one Bang and one rift.
// - Reload (a1): 6 shots and mana back to 100. At 4 Temporal Rift it spends
//   them for Gunslinger Stance, 2s of free shots that leave Chaos Rift,
//   +20% crit damage a stack.
// - Tracer Rounds (a2): +20% defence, +40% dodge until reload, a HoT and a
//   Temporal Rift; Painted on the target, -6% its damage, dodge and crit a
//   stack.
// - FMJ Rounds (a3): the damage shot, +25% physical until reload, a Temporal
//   Rift, Shredded, -6% target damage resistance a stack (6 max).
// - Silver Bullet (a4): the nuke, scaled by the damage dealt in the last 10s
//   with a rift up and multiplied by the rift stacks (4 = 1.5x); spends the
//   rifts and the cylinder, blinds 1s.
// - Passives: Reinforced Chamber (+10% damage), Sharpshooter (+10% crit),
//   Blessed Ammunition (+20% luck).
//
// The rotation is the flat chain, 5-3-4-3-4-2 on repeat:
//
//   Silver Bullet -> Tracer -> FMJ -> Tracer -> FMJ -> Reload -> repeat
//
// Silver Bullet is the only press there with a 6s cooldown, so the skip below
// is what makes it one nuke per loop instead of a stall: when it is not ready
// the pointer moves on and the other five keep rotating (3-4-3-4-2), and the 5
// lands again the moment it comes back.
//
// The alternation is the class's own rule: Tracer and FMJ replace each other and
// each press is one Temporal Rift, so the four presses before Reload stack both
// Painted and Shredded and put the rift count at exactly the four Reload spends
// to enter Gunslinger Stance.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot and
// fires the one skill it names (or holds on null). The file is evaluated once,
// so `next` survives between ticks.
const CYCLE = [
  "Silver Bullet",
  "Tracer Rounds",
  "FMJ Rounds",
  "Tracer Rounds",
  "FMJ Rounds",
  "Reload",
];

let next = 0;

function policy(s) {
  const me = s.self;
  if (!me || !me.alive) return null;

  const target = s.target;
  if (!target || !target.alive) return null;

  // One walk around the chain: the first ready press wins and the pointer moves
  // past it, so a nuke still on cooldown does not hold the shots behind it.
  for (let step = 0; step < CYCLE.length; step++) {
    const skill = CYCLE[next];
    next = (next + 1) % CYCLE.length;
    if (s.usable(skill)) return skill;
  }

  // Nothing in the chain is affordable: Fire! is the cheapest press on the bar
  // and every shot is one Bang.
  if (s.usable("Fire!")) return "Fire!";
  return null;
}
