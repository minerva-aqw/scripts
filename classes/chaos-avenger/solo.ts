/// name: Chaos Avenger solo
/// desc: Keep Siphon and Bulwark up, Flux on cooldown, and spend Fury Unleashed on a Ravaged target.
/// autoload: Chaos Avenger

// Chaos Avenger (Champion Drakath merge, Tank Melee). Bar, costs and
// cooldowns from aqwwiki.wikidot.com/chaos-avenger: a1 Chaos Greatsword
// (0/3s, the auto), a2 Chaos Siphon (50/6s), a3 Flux (50/15s), a4 Chaos
// Bulwark (50/6s), a5 Fury Unleashed (50/35s).
// - Chaos Greatsword (a1): the auto and the mana engine — 60 mana back per
//   hit. +1 Chaos Fury (+15% crit chance and crit damage, 12s, x4), and
//   double damage against a Branded target, consuming the Brand to apply
//   Ravaged (x8).
// - Chaos Siphon (a2): drains life and stacks the target's damage taken +10%
//   for 15s, to 4. One cast is one stack, so pressing it on its 6s cooldown is
//   what keeps the stack count up; there is nothing to read.
// - Flux (a3): can't miss, always crits, and hands out a random -30% of the
//   target's dodge/crit/hit/haste/outgoing damage for 20s. Also applies Focus
//   for 4s, which points the target at you — in solo that is the point.
// - Chaos Bulwark (a4): Chaotic Armor, a HoT plus 60% defense for 15s. The
//   survival layer, and cheap enough to keep up.
// - Fury Unleashed (a5): Unstoppable Force, +25% haste for 35s, and — only
//   while the target is Ravaged — Fury Unleashed, +50% outgoing damage for
//   10s. Every skill but the auto Brands the target, and the auto turns a
//   Brand into Ravaged, so the stacks are there by the time this is up again.
// - Passives: Brand of Chaos (rank 4), Unending Rage (+50% STR, +10% crit),
//   Death Defiant (-35% physical damage taken, +200% END).
//
// Order follows the guides' 5 -> 3 -> 2 -> 4 (offensive) and 5 -> 4 -> 2 -> 3
// (defensive): the defensive press moves to the front when hp is the thing
// that decides, and stays behind the damage otherwise. Every skill costs 50
// mana against 60 back per auto, so a starved tick falls through to the auto
// rather than holding on a skill it cannot pay for.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target) return null;

  const hurt = me.hpPct < 60;
  const armor = me.aura("Chaotic Armor");
  const armorDue = !armor || armor.remainingMs < 3000;

  // The 35s buff, and the only skill whose value depends on the target's own
  // state: 50% of it is gated on Ravaged, which the next auto will refresh if
  // it is somehow gone.
  if (target.aura("Ravaged") && s.usable("Fury Unleashed")) return "Fury Unleashed";

  // Chaotic Armor jumps ahead of the damage presses while hp is the thing
  // that decides (the guide's defensive 5-4-2-3); off that line it waits for
  // the armor itself to lapse, which its 15s duration sets, not its 6s
  // cooldown.
  if ((hurt || armorDue) && s.usable("Chaos Bulwark")) return "Chaos Bulwark";

  if (s.usable("Chaos Siphon")) return "Chaos Siphon";
  if (s.usable("Flux")) return "Flux";

  // Everything the offensive lap wants is spent: the 35s buff still beats a
  // plain auto, Ravaged or not.
  if (s.usable("Fury Unleashed")) return "Fury Unleashed";

  // Filler: the auto stacks Chaos Fury, spends a Brand for double damage, and
  // pays 60 mana for the next cast.
  if (s.usable("Chaos Greatsword")) return "Chaos Greatsword";
  return null;
}
