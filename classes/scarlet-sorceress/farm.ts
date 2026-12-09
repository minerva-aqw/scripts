/// name: Scarlet Sorceress farm
/// desc: Crimson Ritual stacked to five, Malevolence and Sanguine Pulse paid out of a pool with room in it, Mirroring Arcane on its clock, Blood Lust as the auto that pays it back.
/// autoload: Scarlet Sorceress

// Scarlet Sorceress (Blood Sorceress at rank 10 through quest 6236, Offensive
// Caster, Wizard). Bar, costs and cooldowns from aqwwiki.wikidot.com/
// scarlet-sorceress-0-ac:
// a1 Blood Lust (0/2.3s), a2 Sanguine Pulse (0 mana, 10% max HP a target /10s),
// a3 Mirroring Arcane (25/8s), a4 Malevolence (35/15s), a5 Crimson Ritual
// (0 mana, 10% max HP /2s).
// - Blood Lust (a1): the auto — 40% weapon damage, a heal on every strike that
//   grows as the pool falls, and the mana engine (mana comes from hits, more on
//   crits).
// - Sanguine Pulse (a2): magical, 3 targets, and it costs **10% of max HP per
//   target** — 30% of the pool at three. It heals part of that back a beat later,
//   harder with Crimson Ritual stacks, and drops Decay (cannot heal) on the room
//   for 6s.
// - Mirroring Arcane (a3): 3 targets, escalating weapon damage, Hypothermia
//   (-5% enemy haste) and Hyperthermia (+20% mine) for 6s, both buffed by
//   Crimson Ritual, and a 40% chance of a 3s stun.
// - Malevolence (a4): heals you and mirrors that heal onto 3 foes, then lands
//   Cataclysmic spell damage on all of them and mirrors part of it back on you.
//   Cannot miss, cannot crit — so it is a burst that must be paid for, not
//   spammed.
// - Crimson Ritual (a5): 10% of max HP for Vermilion Pact (+20% healing), Arcane
//   Pact (+50% spell damage) and Mirroring Pact (+10% damage resistance), 18s,
//   **stacking to 5**. This is the class: five stacks is +250% spell damage and
//   every other button is priced against it.
// - Passives: Bad Blood (+12% damage), Curse of the Beautiful (+25% healing,
//   -10% END), Titanic Bloodline (rank 10 proc).
//
// Everything that costs is paid in the same currency, so the pool is what this
// rotation schedules around: the pacts first while there is room, Malevolence
// whenever the pool is low (it heals before it hurts), Sanguine Pulse only at a
// price the pool can carry, and Blood Lust — which heals harder the lower the
// pool gets — as the filler that pays for all of it.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot and
// fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  const hp = me.hpPct;
  const pact = me.aura("Arcane Pact");
  // Stacks are the point of the pacts, but the name a client puts on the aura is
  // not a promise: with no stack count the press waits for the 18s pact to lapse
  // instead of refreshing every 2s and eating the pool for nothing.
  const stacks = pact && typeof pact.stacks === "number" ? pact.stacks : -1;
  const pactDue = !pact || pact.remainingMs < 4000 || (stacks >= 0 && stacks < 5);

  // Malevolence heals its caster first and mirrors that heal onto the room, so it
  // is the way back up — before any other blood press.
  if (hp < 55 && s.usable("Malevolence")) return "Malevolence";

  // The pacts, five deep. Ten percent of the pool a press, so it waits for room.
  if (pactDue && hp >= 60 && s.usable("Crimson Ritual")) return "Crimson Ritual";

  if (!target || !target.alive) return null;

  // Haste both ways, a stun roll, off an 8s cooldown: the cheapest press on the
  // bar and the one that keeps the room on its heels.
  if (s.usable("Mirroring Arcane")) return "Mirroring Arcane";

  // The burst, once the pool can pay the damage it mirrors back.
  if (hp >= 60 && s.usable("Malevolence")) return "Malevolence";

  // Sanguine Pulse is priced per target: 10% of the pool each, capped at its
  // three. The floor is that price plus a margin, read off the live room.
  let crowd = 0;
  for (let i = 0; i < s.monsters.length; i++) {
    if (s.monsters[i] && s.monsters[i].alive) crowd += 1;
  }
  if (crowd > 3) crowd = 3;
  const pulseFloor = 35 + crowd * 10;
  if (hp >= pulseFloor && s.usable("Sanguine Pulse")) return "Sanguine Pulse";

  // Blood Lust is the auto attack, and it heals hardest at low health — which is
  // why it is the fallback rather than a button to save.
  if (s.usable("Blood Lust")) return "Blood Lust";
  return null;
}
