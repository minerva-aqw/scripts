/// name: Frost SpiritReaver solo
/// desc: Synchronize, gather Frozen Essence with the cheap hits, then cash the stacks in — Spirit Synchronization at both ends of the 5-2-1-3-4-5 cycle.
/// autoload: Frost SpiritReaver

// Frost SpiritReaver (Ice See You reward, Offensive Caster, Wizard or Lucky,
// 35% at 2.0 speed). Bar, costs and cooldowns from
// aqwwiki.wikidot.com/frost-spiritreaver-class, checked against the live page:
// the 2022 breakdown post on the same page is the pre-rework bar (Freeze 4s and
// -15%, Charge at rank 2, Synchronization at 10s, Spirit Blink capping haste,
// Reckoning at +30%) and those numbers are superseded. Current:
// a1 Spirit Ripper (0/2s), a2
// Spirit Freeze (0/3s), a3 Spirit Banishment (30/6s), a4 Spirit Charge (50/14s),
// a5 Spirit Synchronization (30/6s). Spirit Chill (+10% outgoing), Spirit Blink
// (+30% haste) and Spirit Reckoning (+50% crit damage) are the passives.
// - Spirit Ripper (a1): the auto and the mana engine - 10 mana back every hit,
//   and one stack of Frozen Essence while Synchronizing.
// - Spirit Freeze (a2): free, 10 mana back, a 2s stun and Spirit Chill (-25%
//   haste and dodge, 12s), and two stacks while Synchronizing. It also makes
//   the target unstunnable for the duration, so it is not a button to hold.
// - Spirit Banishment (a3): 30 mana for Spirit Devastation, -30% damage
//   resistance and hit chance for 6s, and three stacks.
// - Spirit Charge (a4): 50 mana, a heal and +50% damage resistance for 20s; and
//   while Synchronizing it goes Fully Synchronized - +500% crit damage at -100%
//   crit chance for 3s. That window is what Spirit Synchronization is cashed
//   into.
// - Spirit Synchronization (a5): starts Synchronizing (+100% hit chance, +75%
//   crit chance) and makes every other skill gather Frozen Essence; pressed
//   again while Synchronizing, it spends those stacks on a hit that always hits
//   and always crits, scaled by how many were gathered.
//
// So the cycle is 5-2-1-3-4-5: Synchronize, gather with the two free presses and
// the debuff, Charge into Fully Synchronized, then Synchronize again to cash the
// stacks plus the crit window. Everything that costs mana is paid for by the two
// presses that give it back, which is why they sit before Banishment and Charge.
//
// Contract: the engine calls `policy(s)` every tick and fires the one skill it
// names (or holds on null). The file is evaluated once, so `next` survives
// between ticks.
const CYCLE = [
  "Spirit Synchronization",
  "Spirit Freeze",
  "Spirit Ripper",
  "Spirit Banishment",
  "Spirit Charge",
  "Spirit Synchronization",
];

let next = 0;

function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target || !target.alive) return null;

  // One walk around the cycle: the first ready press wins and the pointer moves
  // past it. A 50-mana Charge that cannot be paid for is skipped, not waited on.
  for (let step = 0; step < CYCLE.length; step++) {
    const skill = CYCLE[next];
    next = (next + 1) % CYCLE.length;
    if (s.usable(skill)) return skill;
  }

  // Nothing affordable: Spirit Ripper is free and pays 10 mana a hit, so it is
  // what buys the rest of the bar.
  if (s.usable("Spirit Ripper")) return "Spirit Ripper";
  return null;
}
