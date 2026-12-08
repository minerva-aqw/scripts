/// name: Eternal Inversionist solo
/// desc: The 3-2-4-5 chain: Ancient Wrap, Twisted Viper, Stasis, then Caricature whenever its 16s cooldown allows.
/// autoload: Eternal Inversionist

// Eternal Inversionist (rank 10 Eternal, Tank Melee, Fighter, 90% at 1.5 speed).
// Bar, costs and cooldowns from aqwwiki.wikidot.com/eternal-inversionist-class-0-ac:
// a1 Inverted Blade (0/1.5s), a2 Twisted Viper (20/5s), a3 Ancient Wrap
// (12/5s), a4 Stasis (27/5s), a5 Caricature (32/16s). Shifting Sands (+15%
// haste), Dimensional Strength (+12% STR and END) and Eternal Resolve (-40%
// incoming spell damage) are passives and have no button.
// - Inverted Blade (a1): the auto, infinite range, and a 25% roll at
//   Rejuvenation (HoT, 8s). Mana comes from hits landed, so this pays the bar.
// - Twisted Viper (a2): -30% outgoing damage on up to six targets for 15s.
// - Ancient Wrap (a3): the damage amp - +25% damage taken, -25% hit chance and a
//   DoT, 8s. Cheapest of the three presses at 12 mana.
// - Stasis (a4): Warped, -30% haste on up to six for 15s.
// - Caricature (a5): the hit. Cannot miss and always crits, with a 25% roll at a
//   4s stun, but 32 mana on a 16s cooldown, so it is the one press that is not
//   always there.
//
// The order is 3-2-4-5: the amp first so everything after it is worth more, then
// the damage debuff and the haste debuff, then the nuke when its cooldown is up.
// A press on cooldown or short of mana is skipped and the cycle advances past
// it - which is what makes the 16s Caricature "whenever it is ever there"
// instead of something the bar waits on.
//
// Contract: the engine calls `policy(s)` every tick and fires the one skill it
// names (or holds on null). The file is evaluated once, so `next` survives
// between ticks.
const CYCLE = ["Ancient Wrap", "Twisted Viper", "Stasis", "Caricature"];

let next = 0;

function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target || !target.alive) return null;

  // One walk around the chain: the first ready press wins and the pointer moves
  // past it, so a Caricature that is still on cooldown does not hold the trio.
  for (let step = 0; step < CYCLE.length; step++) {
    const skill = CYCLE[next];
    next = (next + 1) % CYCLE.length;
    if (s.usable(skill)) return skill;
  }

  // Nothing affordable: the auto is free, has the shortest cooldown on the bar
  // and is what fills the mana back up.
  if (s.usable("Inverted Blade")) return "Inverted Blade";
  return null;
}
