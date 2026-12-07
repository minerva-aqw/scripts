/// name: Oracle farm
/// desc: Foresight's crit window and Foretell's Shared Link kept up, Edited Timeline on cooldown, and Group Divination only when the bar is low — its random judgment can be a debuff.
/// autoload: Oracle

// Oracle (Power Caster, free class from the Battleon class shop). Bar, costs and
// auras from aqwwiki.wikidot.com/oracle and the class's own design notes:
// 1 Auto Attack (0/2s), 2 Foresight (5/8s), 3 Group Divination (30/8s),
// 4 Foretell (20/14s), 5 Edited Timeline (19/12s). Hidden from Enemies
// (rank 4, +20% Wisdom) and Available to Allies (rank 4, +15% healing) are
// passives and have no button.
// - Foresight: 5 mana on an 8s cooldown, and the class's whole damage story. It
//   applies Foresight for 5s, during which *every* auto attack is a guaranteed
//   crit, and rolls for Prophetic Vision (+30% Intellect and crit damage, 15s).
//   Vision outlasts the cooldown, so the skill is re-pressed the moment it is up.
// - Group Divination: the only heal (self and up to six others). It also tags
//   each target with a random judgment — and one of the five, Unfriended, raises
//   mana costs by 10% and cuts Endurance. So it is a heal, not a buff: pressed
//   when the bar is low and otherwise left alone.
// - Foretell: Shared Link on yourself for 10s — +50% dodge and +30% crit chance
//   — on a 14s cooldown, so it is refreshed as soon as it drops.
// - Edited Timeline: the only attack on the bar. It also eats either the
//   target's attack power or its spell power for a while, so it is worth a press
//   even on a farm mob.
//
// Mana comes from hits landed (more on crits) against the caster's own HP, and
// the kit costs 74 a cycle: `s.usable` drops whatever the pool cannot pay for, so
// a starved tick falls through to the auto attack instead of holding.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot and
// fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target || !target.alive) return null;

  // The only heal, and it carries a coin-flip debuff: worth it only when the bar
  // is actually down.
  if (me.hpPct < 60 && s.usable("Group Divination")) return "Group Divination";

  // The crit window. Cheap, and both halves of it want to be up at all times.
  if (!me.aura("Foresight") && !me.aura("Prophetic Vision") && s.usable("Foresight")) return "Foresight";

  // Dodge and crit for ten seconds against a fourteen second cooldown.
  if (!me.aura("Shared Link") && s.usable("Foretell")) return "Foretell";

  // The attack, and a little mitigation on the target besides.
  if (s.usable("Edited Timeline")) return "Edited Timeline";

  // Nothing else ready: keep the crit window rolling rather than idling.
  if (s.usable("Foresight")) return "Foresight";

  if (s.usable("Auto Attack")) return "Auto Attack";
  return null;
}
