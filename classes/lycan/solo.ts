/// name: Lycan solo
/// desc: The Howl → Pounce → Thrill → Savagery chain: Howl's Keystone Predator and stun into Pouncing Strike, then the free Thrill, then Savagery on repeat.
/// autoload: Lycan

// Lycan (rank 10 Lycan reputation, Power Melee, Fighter). Bar, costs, cooldowns
// and auras from aqwwiki.wikidot.com/lycan-class-0-ac and the class revamp
// design notes: a1 Auto Attack (0/2s), a2 Savagery (15/4s), a3 Thrill of Battle
// (0/6s), a4 Pouncing Strike (30/20s), a5 Howl of Terror (20/12s). Lean Muscle
// (+15% haste, +15% crit) and Thick Fur (-15% damage taken) are the rank-4
// passives and have no button.
// - Savagery (a2): a stack of Instinct (+5% physical outgoing damage, 6s, to 5)
//   and a stacking HoT on 15s. It never crits and never misses, so it is the
//   steady line rather than a burst button.
// - Thrill of Battle (a3): costs nothing and is what keeps mana coming - every
//   press pulls aggro and a hit pays mana back. With Keystone Predator up it
//   also applies Endless Hunt (+15% crit chance, crit damage and dodge, 10s).
// - Pouncing Strike (a4): Disoriented, -50% crit chance and -30% dodge for 15s,
//   and 350% damage in melee. Against a target still stunned by Howl of Terror it
//   adds 15-30% incoming damage, longer stun, bigger hit.
// - Howl of Terror (a5): Keystone Predator (+15% outgoing damage, 15s) and an
//   unavoidable stun of 2, 3, 4 or 6 seconds.
//
// The rotation is the class's own chain, 5-4-3-2 on repeat: Howl opens with both
// halves (the damage buff and the stun), Pouncing Strike cashes the stun in, the
// free Thrill reads the Keystone Predator Howl just applied and turns it into
// Endless Hunt, and Savagery fills until Howl is up again. A press on cooldown or
// short of mana is skipped and the cycle advances past it, so the bar never sits
// waiting on 30 mana for Pounce while Savagery is ready.
//
// Contract: the engine calls `policy(s)` every tick and fires the one skill it
// names (or holds on null). The file is evaluated once, so `next` survives
// between ticks.
const CYCLE = ["Howl of Terror", "Pouncing Strike", "Thrill of Battle", "Savagery"];

let next = 0;

function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target || !target.alive) return null;

  // One walk around the chain: the first ready press wins and the pointer moves
  // past it, so the tick after a cooldown continues from the right place.
  for (let step = 0; step < CYCLE.length; step++) {
    const skill = CYCLE[next];
    next = (next + 1) % CYCLE.length;
    if (s.usable(skill)) return skill;
  }

  // Nothing in the chain is affordable: the auto attack is free and every hit
  // pays mana back.
  if (s.usable("Auto Attack")) return "Auto Attack";
  return null;
}
