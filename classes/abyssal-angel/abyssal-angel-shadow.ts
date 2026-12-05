/// name: Abyssal Angel's Shadow solo
/// desc: Shadowed Flight upkeep for single-target focus, Alacrity haste steal on cooldown, Shroud mitigation, Vice Bolt spam, Judgement heal.
/// autoload: Abyssal Angel's Shadow

// Abyssal Angel (Power Caster). Refs, costs, and cooldowns from
// aqwwiki.wikidot.com/abyssal-angel-s-shadow-ac — all four variants
// (Legend, Non-Legend, Shadow 0 AC, Shadow AC) share this kit:
// aa Auto Attack, a1 Vice Bolt (0/2s), a2 Shadowed Flight (15/8s),
// a3 Abyssal Alacrity (26/4s), a4 Umbral Judgement (18/20s),
// a5 Imprismed Shroud (32/13s).
// - Vice Bolt (a1): infinite-range hit to 3 targets plus a DoT that
//   stacks to 6. The spam: every idle tick feeds the stacks.
// - Shadowed Flight (a2): applies Vantage Point (+15% hit and dodge,
//   +DoT damage, 6s) which focuses all fire on one target, plus a 2s
//   stun, plus Mana Refraction (-50% mana costs, 8s). The opener and the
//   upkeep: nothing else in the kit matters until attacks stop splitting.
// - Abyssal Alacrity (a3): 4-target hit plus a haste steal (self +50%
//   haste 8s, foes -20%). Press on cooldown.
// - Umbral Judgement (a4): a strong HoT plus quadrupled Endurance for
//   10s. A heal first: at high health the buff is not worth the cast.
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

  // Shadowed Flight: 15 mana, 8s. Vantage Point lasts 6s, so a recast as
  // it fades keeps every attack single-target and the DoTs buffed with no
  // gap. Mana Refraction rides along and halves everything below.
  const vantage = me.aura("Vantage Point");
  if ((!vantage || vantage.remainingMs < 2000) && s.usable("Shadowed Flight")) {
    return "Shadowed Flight";
  }

  // Abyssal Alacrity: 26 mana, 4s. Damage plus the haste steal, so it runs
  // on cooldown into the Vantage window above.
  if (s.usable("Abyssal Alacrity")) return "Abyssal Alacrity";

  // Imprismed Shroud: 32 mana, 13s. 8s of +25% resistance plus crit, so
  // it runs on cooldown ahead of the spam, not held for emergencies.
  if (s.usable("Imprismed Shroud")) return "Imprismed Shroud";

  // Vice Bolt: 0 mana, 2s. The spam that stacks the DoT to 6 — everything
  // above is already waiting, so this fills every remaining tick.
  if (s.usable("Vice Bolt")) return "Vice Bolt";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
