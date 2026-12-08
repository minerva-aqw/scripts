/// name: Chrono ShadowHunter DPS
/// desc: The 3-4-3-4-3-4-5-2 chain — six alternating rounds into Silver Bullet, then Reload, with Fire! whenever the bar is spent.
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
// The rotation is the flat chain, 3-4-3-4-3-4-5-2 on repeat:
//
//   Tracer -> FMJ -> Tracer -> FMJ -> Tracer -> FMJ -> Silver Bullet -> Reload
//
// Six alternating rounds empty the cylinder and put the rift count at its cap of
// four, which is what both the nuke and the reload want: Silver Bullet is paid by
// the damage dealt with a rift up and multiplied by the rift stacks, and four is
// exactly the count Reload spends to enter Gunslinger Stance. The alternation is
// the class's own rule - Tracer and FMJ replace each other - so every press is one
// shot, one Temporal Rift and one stack of its own debuff (Painted, then
// Shredded).
//
// Silver Bullet's 6s cooldown is the only one in the chain that cannot keep up
// with the loop; when it is not ready the skip below moves past it and the six
// rounds keep firing, and the nuke lands again on the next pass.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot and
// fires the one skill it names (or holds on null). The file is evaluated once,
// so `next` survives between ticks.
const CYCLE = [
  "Tracer Rounds",
  "FMJ Rounds",
  "Tracer Rounds",
  "FMJ Rounds",
  "Tracer Rounds",
  "FMJ Rounds",
  "Silver Bullet",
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
