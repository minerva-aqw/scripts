/// name: Chaos Avenger solo
/// desc: The 2-1-3-2-4-1-5-1 combo: Siphon, Greatsword, Flux, Siphon, Bulwark, Greatsword, Fury Unleashed, Greatsword, on repeat.
/// autoload: Chaos Avenger

// Chaos Avenger (Champion Drakath merge, Tank Melee, Lucky). Bar, costs and
// cooldowns from aqwwiki.wikidot.com/chaos-avenger and the class's design notes:
// a1 Chaos Greatsword (0/3s), a2 Chaos Siphon (50/6s), a3 Flux (50/15s),
// a4 Chaos Bulwark (50/6s), a5 Fury Unleashed (50/35s). Brand of Chaos (rank 4),
// Unending Rage (+50% STR, +10% crit) and Death Defiant (-35% physical damage
// taken, +200% END) are passives and have no button.
// - Chaos Greatsword (a1): the auto and the mana engine. It is the only skill
//   that costs nothing and it pays 60 mana per hit, so it is what pays for every
//   50-mana skill above it. It also gains Chaos Fury (+15% crit chance and crit
//   damage, 12s, to 4) and deals double damage to a Branded target, consuming
//   the Brand to apply Ravaged.
// - Chaos Siphon (a2): drains life and adds a stack of +10% damage taken on the
//   target for 15s, to 4. Two presses a cycle is what keeps those stacks up.
// - Flux (a3): can't miss, always crits, and rolls -30% on the target's dodge,
//   crit, hit, haste and outgoing damage for 20s. Also Focus for 4s, which
//   points the target at you.
// - Chaos Bulwark (a4): Chaotic Armor, a heal over time plus 60% defense for 15s.
// - Fury Unleashed (a5): Unstoppable Force, +25% haste for 35s, and — while the
//   target is Ravaged — +50% outgoing damage for 10s. Every skill but the auto
//   Brands the target and the auto turns a Brand into Ravaged, so the gate is
//   open by the time this comes round again.
//
// The rotation is the flat combo 2-1-3-2-4-1-5-1, on repeat: the greatsword is
// woven in three times a cycle between the five presses because the whole kit
// runs on the mana it pays. A skill on cooldown or short of mana is skipped and
// the cycle advances past it, so the auto keeps landing instead of the bar
// waiting on a press it cannot afford.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot and
// fires the one skill it names (or holds on null). The file is evaluated once,
// so `next` survives between ticks.
const CYCLE = [
  "Chaos Siphon",
  "Chaos Greatsword",
  "Flux",
  "Chaos Siphon",
  "Chaos Bulwark",
  "Chaos Greatsword",
  "Fury Unleashed",
  "Chaos Greatsword",
];

let next = 0;

function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target || !target.alive) return null;

  // One walk around the combo: the first ready press wins and the pointer moves
  // past it, so the tick after a cooldown continues from the right place.
  for (let step = 0; step < CYCLE.length; step++) {
    const skill = CYCLE[next];
    next = (next + 1) % CYCLE.length;
    if (s.usable(skill)) return skill;
  }

  // Nothing in the cycle is affordable: the auto is free and buys the rest.
  if (s.usable("Chaos Greatsword")) return "Chaos Greatsword";
  return null;
}
