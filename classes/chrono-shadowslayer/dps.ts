/// name: Chrono ShadowSlayer DPS
/// desc: FMJ six times into Silver Bullet on the empty cylinder, then Reload; Tracer Rounds instead when hurt, Fire! spam inside Gunslinger Stance.
/// autoload: Chrono ShadowSlayer

// Chrono ShadowSlayer (2024 calendar / HeroMart, Luck Hybrid DPS). Refs,
// costs, cooldowns and aura names from aqwwiki.wikidot.com/chrono-shadowslayer-class:
// aa Fire! (15/0.2s), a1 Reload (0/6s), a2 Tracer Rounds (5/3s),
// a3 FMJ Rounds (5/1.5s), a4 Silver Bullet (5/6s).
// - Fire! (aa): 105% hybrid, cannot miss. Applies Bang on the caster,
//   stacking to 6, and the sixth stack becomes Rounds Empty (mana to 0, mana
//   cost +5000%). There is no free auto attack on this bar — Tracer and FMJ
//   fire it for you.
// - Reload (a1): refills the cylinder to 6 shots and mana to 100. At 4
//   Temporal Rift it spends them for Gunslinger Stance: 2s of free shots
//   (Bang never applies) that leave Chaos Rift, +20% crit damage a stack.
// - Tracer Rounds (a2): +20% defence and +40% dodge until reload, a HoT, and
//   a Temporal Rift (to 4, 10s). Paints the target, -6% its damage, dodge and
//   crit a stack (4 max).
// - FMJ Rounds (a3): the damage shot. +25% physical until reload, a Temporal
//   Rift, Shredded on the target, -6% its damage resistance a stack (6 max).
// - Silver Bullet (a4): the nuke, scaled by the damage dealt in the last 10s
//   with a rift up and multiplied by the rift stacks (4 stacks = 1.5x). It
//   spends the rift stacks and the whole cylinder, and blinds for 1s.
// - Passives: Reinforced Chamber (+10% damage), Sharpshooter (+10% crit),
//   Blessed Ammunition (+20% luck).
//
// The loop is the guide's full-DPS combo (vanaheim.app, post-Ravenous
// change): FMJ x6 -> Silver Bullet -> Reload. Every shot is a Temporal Rift,
// so a six-shot cylinder always lands the nuke at the 4-stack multiplier;
// nuking earlier throws away recorded damage. Each shot also pays its own
// Fire (5 + 15 mana) out of a bar that only Reload refills, so a dry bar and
// a dry cylinder are the same answer — Reload — which is why that press sits
// in front of the manual Fire. Tracer Rounds keeps its dodge and HoT half for
// a low bar: it fires a shot and banks a rift too, so the loop still runs.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null). Readiness and mana are
// the snapshot's own answers (`s.usable`), so this function decides by aura
// state only.
function policy(s) {
  const me = s.self;
  if (!me || !me.alive) return null;

  const target = s.target;
  if (!target || !target.alive) return null;

  // Gunslinger Stance: 2s of free shots, and Bang cannot apply inside it, so
  // the cylinder can be fanned empty for nothing. FMJ's own shot is the only
  // rift this window has not blocked, so take it if Fire is not up.
  if (me.aura("Gunslinger Stance")) {
    if (s.usable("Fire!")) return "Fire!";
    if (s.usable("FMJ Rounds")) return "FMJ Rounds";
  }

  const rift = me.aura("Temporal Rift");
  const stacks = rift ? rift.stacks : 0;
  const bang = me.aura("Bang");
  const empty = !!me.aura("Rounds Empty") || (!!bang && bang.stacks >= 6);

  // Silver Bullet wants a full cylinder's worth of recorded damage and the
  // 4-stack rift behind it. It spends both, so it never presses into a
  // cylinder that still has rounds to bank.
  if (empty && stacks >= 4 && s.usable("Silver Bullet")) return "Silver Bullet";

  // Empty and nothing to nuke with: Reload, which at 4 rifts opens the
  // stance instead of a plain refill.
  if (empty && s.usable("Reload")) return "Reload";

  // The dodge half of the kit is worth a shot once the bar is low: Tracer
  // still fires and still banks its rift.
  if (me.hpPct < 60 && s.usable("Tracer Rounds")) return "Tracer Rounds";

  if (s.usable("FMJ Rounds")) return "FMJ Rounds";
  if (s.usable("Tracer Rounds")) return "Tracer Rounds";

  // Out of both rounds skills is either a cooldown or an empty bar, and
  // Reload refills the bar to 100. Place it before the manual Fire so a
  // starved tick does not spend its last 15 mana on a shot with no rift.
  if (s.usable("Reload")) return "Reload";

  return s.usable("Fire!") ? "Fire!" : null;
}
