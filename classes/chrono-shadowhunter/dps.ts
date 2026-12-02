/// name: Chrono ShadowHunter DPS
/// desc: FMJ Rounds three times, Reload at three rifts, six more FMJ Rounds into Silver Bullet — the nine-shot nuke; Fire! spam inside Gunslinger Stance.
/// autoload: Chrono ShadowHunter

// Chrono ShadowHunter (HeroMart merge, Luck Hybrid DPS). Same kit as Chrono
// ShadowSlayer — aqwwiki lists the two classes with identical skills, costs
// and passives (aqwwiki.wikidot.com/chrono-shadowhunter). Bar and aura names
// as on chrono-shadowslayer-class:
// aa Fire! (15/0.2s), a1 Reload (0/6s), a2 Tracer Rounds (5/3s),
// a3 FMJ Rounds (5/1.5s), a4 Silver Bullet (5/6s).
// - Fire! (aa): 105% hybrid, cannot miss. Applies Bang to the caster, to 6,
//   and the sixth stack becomes Rounds Empty (mana to 0, mana cost +5000%).
//   Tracer and FMJ fire it for you, so one FMJ is one Bang and one rift.
// - Reload (a1): 6 shots and mana back to 100. At 4 Temporal Rift it spends
//   them for Gunslinger Stance, 2s of free shots that leave Chaos Rift,
//   +20% crit damage a stack.
// - Tracer Rounds (a2): +20% defence, +40% dodge until reload, a HoT and a
//   Temporal Rift; Painted on the target, -6% its damage, dodge and crit a
//   stack.
// - FMJ Rounds (a3): the damage shot, +25% physical until reload, a Temporal
//   Rift, Shredded, -6% target damage resistance a stack (6 max).
// - Silver Bullet (a4): the nuke, scaled by the damage dealt in the last 10s
//   with a rift up and multiplied by the rift stacks (4 = 1.5x); spends the
//   rifts and the cylinder, blinds 1s.
// - Passives: Reinforced Chamber (+10% damage), Sharpshooter (+10% crit),
//   Blessed Ammunition (+20% luck).
//
// The loop is the nine-shot nuke, shared with Chrono ShadowSlayer: the
// six-shot combo with a second cylinder spliced into the middle of it.
//
//   FMJ x3 -> Reload -> FMJ x6 -> Silver Bullet -> Reload (stance) -> repeat
//   (4 4 4 2 4 4 4 4 4 4 5)
//
// Silver Bullet is paid by the damage recorded in the last 10 seconds, so a
// nuke is worth the number of shots fired inside that window, not how full
// the cylinder was. Three shots in, the rift is at exactly three — one below
// the four Reload would spend on Gunslinger Stance — so reloading there is a
// plain refill: the rifts stay, the mana and the six shots come back, and
// three more FMJ land before Silver Bullet empties the cylinder: nine shots
// in the cycle instead of six. It also keeps the tail affordable, since every
// shot pays its own Fire (5 + 15 mana) out of a bar only Reload refills.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null). Readiness and mana are
// the snapshot's own answers (`s.usable`), so this function decides by aura
// state only: `Bang` counts the shots in the cylinder, `Rounds Empty` is its
// end, `Temporal Rift` is the multiplier Silver Bullet will read.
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
  const rifts = rift ? rift.stacks : 0;
  const bang = me.aura("Bang");
  const shots = bang ? bang.stacks : 0;
  const empty = !!me.aura("Rounds Empty") || shots >= 6;

  // The nuke: a spent cylinder and the four rifts behind it, which is the
  // 1.5x step. It spends both, so it never fires into rounds still banked.
  if (empty && rifts >= 4 && s.usable("Silver Bullet")) return "Silver Bullet";

  // The nine-shot reload: three shots in, three rifts banked. `rifts === 3`
  // is what makes it a refill instead of the stance (that needs four), and
  // `shots` is what keeps it to once per cylinder — after a reload the count
  // is zero while the rifts stay at three.
  if (!empty && shots >= 3 && rifts === 3 && s.usable("Reload")) return "Reload";

  // Spent with nothing to nuke with: Reload, which at 4 rifts opens the
  // stance rather than a plain refill.
  if (empty && s.usable("Reload")) return "Reload";

  if (s.usable("FMJ Rounds")) return "FMJ Rounds";
  if (s.usable("Tracer Rounds")) return "Tracer Rounds";

  // Both rounds skills down means a cooldown or an empty bar; Reload refills
  // the bar. Ahead of the manual Fire so a starved tick does not spend its
  // last 15 mana on a shot with no rift behind it.
  if (s.usable("Reload")) return "Reload";

  return s.usable("Fire!") ? "Fire!" : null;
}
