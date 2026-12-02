/// name: Chrono ShadowHunter DPS
/// desc: FMJ six times into Silver Bullet on the empty cylinder, then Reload; Tracer Rounds instead when hurt, Fire! spam inside Gunslinger Stance.
/// autoload: Chrono ShadowHunter

// Chrono ShadowHunter (HeroMart merge, Luck Hybrid DPS). Same kit as Chrono
// ShadowSlayer — aqwwiki lists the two classes with identical skills, costs
// and passives (aqwwiki.wikidot.com/chrono-shadowhunter). Bar and aura names
// as on chrono-shadowslayer-class:
// aa Fire! (15/0.2s), a1 Reload (0/6s), a2 Tracer Rounds (5/3s),
// a3 FMJ Rounds (5/1.5s), a4 Silver Bullet (5/6s).
// - Fire! (aa): 105% hybrid, cannot miss. Applies Bang to the caster, to 6,
//   and the sixth stack becomes Rounds Empty (mana to 0, mana cost +5000%).
//   Tracer and FMJ fire it for you; there is no free auto attack here.
// - Reload (a1): 6 shots and mana back to 100. At 4 Temporal Rift it spends
//   them for Gunslinger Stance, 2s of free shots that leave Chaos Rift,
//   +20% crit damage a stack.
// - Tracer Rounds (a2): +20% defence, +40% dodge until reload, a HoT and a
//   Temporal Rift (to 4, 10s); Painted on the target, -6% its damage, dodge
//   and crit a stack.
// - FMJ Rounds (a3): the damage shot, +25% physical until reload, a Temporal
//   Rift, Shredded, -6% target damage resistance a stack (6 max).
// - Silver Bullet (a4): the nuke, scaled by the damage dealt in the last 10s
//   with a rift up and multiplied by the rift stacks (4 = 1.5x); spends the
//   rifts and the cylinder, blinds 1s.
// - Passives: Reinforced Chamber (+10% damage), Sharpshooter (+10% crit),
//   Blessed Ammunition (+20% luck).
//
// The loop is the guide's full-DPS combo shared with ShadowSlayer
// (vanaheim.app, post-Ravenous change): FMJ x6 -> Silver Bullet -> Reload.
// Every shot banks a Temporal Rift, so a six-shot cylinder always lands the
// nuke at the 4-stack multiplier and nuking early only loses recorded damage.
// Each shot pays its own Fire (5 + 15 mana) from a bar only Reload refills,
// so a dry bar answers exactly like a dry cylinder: Reload. Tracer keeps the
// dodge/HoT half for a low bar and still fires and banks its rift.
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

  // Gunslinger Stance: 2s of free shots with Bang suppressed, so the cylinder
  // can be fanned empty for nothing. Fire is the spam; FMJ is the shot that
  // still carries damage if the default is not up.
  if (me.aura("Gunslinger Stance")) {
    if (s.usable("Fire!")) return "Fire!";
    if (s.usable("FMJ Rounds")) return "FMJ Rounds";
  }

  const rift = me.aura("Temporal Rift");
  const stacks = rift ? rift.stacks : 0;
  const bang = me.aura("Bang");
  const empty = !!me.aura("Rounds Empty") || (!!bang && bang.stacks >= 6);

  // Silver Bullet needs the cylinder spent and the 4-stack rift multiplier
  // behind it; it consumes both, so it never fires into rounds still banked.
  if (empty && stacks >= 4 && s.usable("Silver Bullet")) return "Silver Bullet";

  // Empty with nothing to nuke with: Reload, which at 4 rifts enters the
  // stance rather than a plain refill.
  if (empty && s.usable("Reload")) return "Reload";

  // Low bar: Tracer's dodge and HoT are worth the shot, and it still banks a
  // rift so the loop does not stall.
  if (me.hpPct < 60 && s.usable("Tracer Rounds")) return "Tracer Rounds";

  if (s.usable("FMJ Rounds")) return "FMJ Rounds";
  if (s.usable("Tracer Rounds")) return "Tracer Rounds";

  // Both rounds skills down means a cooldown or an empty bar; Reload refills
  // the bar. Ahead of the manual Fire so a starved tick does not spend its
  // last 15 mana on a shot with no rift behind it.
  if (s.usable("Reload")) return "Reload";

  return s.usable("Fire!") ? "Fire!" : null;
}
