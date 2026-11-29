/// name: Blood Sorceress farm
/// desc: Arcane Pact up, Enmity on cooldown, three-target arrows in between, and never a blood cost the pool cannot pay.
/// autoload: Blood Sorceress

// Blood Sorceress (Tower of Mirrors drop, Offensive Caster; upgrades to
// Scarlet Sorceress). Bar, costs and cooldowns from
// aqwwiki.wikidot.com/blood-sorceress: a1 Red Lust (0/2.3s, the auto), a2
// Blood Pulse (0/12s), a3 Mirroring Magic (15/8s), a4 Enmity (25/20s), a5
// Blood Ritual (0/10s).
// - Red Lust (a1): 40% damage, healing you on every strike, more the lower
//   your health. The recovery, and the mana engine (mana comes from hits,
//   more on crits).
// - Blood Pulse (a2): magical, up to 3 targets, and it costs 10% of max hp
//   *per target* — up to 30% — healing you back a moment later.
// - Mirroring Magic (a3): 3 targets; Hypothermia (-20% enemy haste) and
//   Hyperthermia (+20% mine) for 6s, off an 8s cooldown.
// - Enmity (a4): Wrath of the Blood Mage on me and up to 3 foes, healing
//   everything, then spell damage to the foes and attack damage to me. Can't
//   miss, can't crit.
// - Blood Ritual (a5): 10% of max hp for Arcane Pact (+100% spell damage,
//   20s) and Mirroring Pact (+20% damage resistance, 20s).
// - Passives: Bad Blood (+10% damage), Curse of the Beautiful (+20% healing,
//   -15% END), Titanic Bloodline (rank 10, a proc).
//
// Every blood cost lands before the heal that pays for it, so the pool is the
// one thing this rotation schedules around: Arcane Pact is worth 100% spell
// damage and waits for 40%, Enmity wants 50% in hand before it eats its own
// attack damage, and Blood Pulse is priced by how many targets are standing —
// three of them is 30% of the pool for 15 mana. Autos are what refill it, and
// they heal more the lower it gets.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target) return null;

  const pact = me.aura("Arcane Pact");
  const pactDue = !pact || pact.remainingMs < 3000;
  const hp = me.hpPct;

  // Blood Pulse's price: 10% of max hp per target, capped at its three.
  let crowd = 0;
  for (let i = 0; i < s.monsters.length; i++) {
    if (s.monsters[i] && s.monsters[i].alive) crowd++;
  }
  if (crowd > 3) crowd = 3;
  const pulseFloor = 30 + crowd * 10;

  // The multiplier: everything below it is worth double while it holds.
  if (pactDue && hp >= 40 && s.usable("Blood Ritual")) return "Blood Ritual";

  // The biggest spell hit, and the only heal that does not need a pool first
  // — which is why it goes before the other two blood presses.
  if (hp >= 50 && s.usable("Enmity")) return "Enmity";

  // Haste both ways, 6s of it off an 8s cooldown.
  if (s.usable("Mirroring Magic")) return "Mirroring Magic";

  if (hp >= pulseFloor && s.usable("Blood Pulse")) return "Blood Pulse";

  // The auto: heals hardest at low health, so it doubles as the way back up.
  if (s.usable("Red Lust")) return "Red Lust";
  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
