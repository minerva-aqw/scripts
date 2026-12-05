/// name: Abyssal Angel's Shadow farm
/// desc: Alacrity and Vice Bolt splash the pack, Shroud mitigation on cooldown, Judgement heal. No Flight: Vantage would single-target the kit.
/// autoload: Abyssal Angel's Shadow

// Abyssal Angel (Power Caster). Refs, costs, and cooldowns from
// aqwwiki.wikidot.com/abyssal-angel-s-shadow-ac — all four variants
// (Legend, Non-Legend, Shadow 0 AC, Shadow AC) share this kit:
// aa Auto Attack, a1 Vice Bolt (0/2s), a2 Shadowed Flight (15/8s),
// a3 Abyssal Alacrity (26/4s), a4 Umbral Judgement (18/20s),
// a5 Imprismed Shroud (32/13s).
// - Vice Bolt (a1): infinite-range hit to 3 targets plus a DoT that
//   stacks to 6. The farm spam: every idle tick splashes the pack.
// - Shadowed Flight (a2): NOT pressed while farming. Vantage Point
//   focuses all fire on one target — exactly what a pack does not want.
//   The stun and Mana Refraction are not worth single-targeting for.
// - Abyssal Alacrity (a3): 4-target hit plus a haste steal (self +50%
//   haste 8s, foes -20%). The widest hit in the kit, on cooldown.
// - Umbral Judgement (a4): a strong HoT plus quadrupled Endurance for
//   10s. A heal first: at low health it is worth it with or without a
//   target.
// - Imprismed Shroud (a5): +25% damage resistance for 8s plus +15% crit
//   chance. The mitigation half is why it goes ahead of the spam.
// - Passives: +12% DoT damage, +18% Wisdom and dodge, +10% hit and +15%
//   crit damage at rank 10.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null). Readiness and mana
// are the snapshot's own answers (`s.usable`), so this function decides by
// aura state only.
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  // Umbral Judgement: 18 mana, 20s. A heal first: at low health the HoT
  // plus quadrupled Endurance is worth it with or without a target.
  if (me.hpPct < 60 && s.usable("Umbral Judgement")) return "Umbral Judgement";

  if (!target) return null;

  // Abyssal Alacrity: 26 mana, 4s. Four targets plus the haste steal, so
  // it leads every lap and the steal keeps the spam coming faster.
  if (s.usable("Abyssal Alacrity")) return "Abyssal Alacrity";

  // Imprismed Shroud: 32 mana, 13s. 8s of +25% resistance plus crit, so
  // it runs on cooldown ahead of the spam, not held for emergencies.
  if (s.usable("Imprismed Shroud")) return "Imprismed Shroud";

  // Vice Bolt: 0 mana, 2s. Three targets a press plus the stacking DoT —
  // everything above is already waiting, so this fills every remaining
  // tick.
  if (s.usable("Vice Bolt")) return "Vice Bolt";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
