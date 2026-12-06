/// name: Frostval Barbarian farm
/// desc: Silver Thaw/Maw/Jaw for the free mana and crit stacks, Enrage to turn the kit into damage, Winter's Depress on the targets, Frostval Gifts when hurt.
/// autoload: Frostval Barbarian

// Frostval Barbarian (Tank Melee, Fighter; the 6649 quest class). Bar, costs
// and auras from aqwwiki.wikidot.com/frostval-barbarian-0-ac and the class's
// design notes: 1 Barbaric Strike (0/2.75s), 2 Winter's Depress (20/5s),
// 3 Frostval Gifts (20/5s), 4 Silver Thaw/Maw/Jaw (0/8s), 5 Enrage (10/5s).
// Festive Suit (rank 4, -15% damage taken) and Barbaric (rank 4, +50% haste)
// are passives and have no button.
// - Barbaric Strike: three targets, unavoidable, never crits. While Enraged
//   it has a 25% chance to stun for 1s, which is the whole reason to hold the
//   Enrage up in a farm.
// - Winter's Depress: -20% haste on three targets for 10s, stacking to 4, on
//   a 5s cooldown, so it stays at four stacks on its own.
// - Frostval Gifts: a 10s HoT on you and your allies — but while Enraged it
//   is Frozen Beard instead, -30% damage taken for 10s. Both are worth the
//   20 mana, so it is pressed for the heal and kept for the mitigation.
// - Silver Thaw/Maw/Jaw: restores 20 mana and applies -15% mana cost, +10%
//   crit chance and +20% crit damage (to +120% at four stacks) for 10s. It
//   costs nothing and pays mana, so it goes first and funds the rest.
// - Enrage: the mode switch. The 10 mana is what turns the strike's stun on
//   and the gifts into damage reduction.
//
// Mana comes from hits landed and mana-to-crit, and Silver Thaw refunds 20,
// so the kit pays for itself as long as the free skill keeps firing. The
// `s.usable` gates drop whatever the pool cannot pay for and the tick falls
// through to the auto attack.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target || !target.alive) return null;

  // Free, and the mana it pays is what the next three presses spend.
  if (s.usable("Silver Thaw/Maw/Jaw")) return "Silver Thaw/Maw/Jaw";

  // The damage mode: stun on the strike, mitigation on the gifts.
  if (!me.aura("Enrage") && s.usable("Enrage")) return "Enrage";

  // Haste off the room, four stacks at a 5s cooldown.
  if (!target.aura("Winter's Depress") && s.usable("Winter's Depress")) return "Winter's Depress";

  // The heal (or Frozen Beard while enraged) — kept for when the bar is not
  // already full, since nothing else in the kit heals.
  if (me.hpPct < 85 && s.usable("Frostval Gifts")) return "Frostval Gifts";

  if (s.usable("Auto Attack")) return "Auto Attack";
  return null;
}
