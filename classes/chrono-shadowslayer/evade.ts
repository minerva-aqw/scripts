/// name: Chrono ShadowSlayer Evade
/// desc: Tracer Rounds and FMJ Rounds alternating, Reload at three rifts, six more shots into Silver Bullet — the nine-shot nuke with the dodge buff kept up.

/* No autoload here: dps.ts owns the Chrono ShadowSlayer claim. Pick this file
   in LIBRARY when the fight is survived rather than raced. */

// Chrono ShadowSlayer (2024 calendar / HeroMart, Luck Hybrid). Same kit and
// the same aura names as dps.ts (aqwwiki.wikidot.com/chrono-shadowslayer-class):
// aa Fire! (15/0.2s), a1 Reload (0/6s), a2 Tracer Rounds (5/3s),
// a3 FMJ Rounds (5/1.5s), a4 Silver Bullet (5/6s).
// - Fire! (aa): 105% hybrid, cannot miss, Bang to 6 and then Rounds Empty
//   (mana to 0, mana cost +5000%). Tracer and FMJ fire it for you, so every
//   press of either is one shot, one Bang and one Temporal Rift.
// - Reload (a1): six shots and mana back to 100. At 4 Temporal Rift it
//   spends them for Gunslinger Stance: 2s of free shots, Chaos Rift.
// - Tracer Rounds (a2): +20% defence and +40% dodge until reload, a HoT, a
//   Temporal Rift, and Painted on the target (-6% its damage, dodge and crit
//   a stack, 4 max) for 16s.
// - FMJ Rounds (a3): the damage shot, +25% physical until reload, a Temporal
//   Rift, and Shredded on the target (-6% its damage resistance a stack).
// - Silver Bullet (a4): the nuke, paid by the damage recorded in the last 10s
//   with a rift up, times the rift stacks (4 = 1.5x); spends both.
//
// The loop is the dodge version of the nine-shot nuke — the guide's
// Tracer/FMJ alternation, with the early reload that dps.ts uses:
//
//   Tracer, FMJ, Tracer -> Reload -> Tracer, FMJ x5 -> Silver Bullet -> Reload
//   (3 4 3 2 3 4 3 4 3 4 5)
//
// Tracer is the defensive half: its +40% dodge holds until a reload, so the
// alternation presses it again on the other side of the reload, and each
// press stacks Painted on the target. Both skills bank the same Temporal
// Rift, so the shot count is the cylinder count either way: three shots in,
// the rift is at three, one below the four Reload spends on Gunslinger
// Stance, and reloading there is a plain refill that keeps the rifts and
// buys six more shots before Silver Bullet spends the cylinder: nine shots
// in the cycle instead of six, and no reload spent on the stance
// that would blank the dodge buff.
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

  // Gunslinger Stance: 2s of free shots with Bang suppressed. Fire is the
  // spam; FMJ is the shot that still carries damage if the default is down.
  if (me.aura("Gunslinger Stance")) {
    if (s.usable("Fire!")) return "Fire!";
    if (s.usable("FMJ Rounds")) return "FMJ Rounds";
  }

  const rift = me.aura("Temporal Rift");
  const rifts = rift ? rift.stacks : 0;
  const bang = me.aura("Bang");
  const shots = bang ? bang.stacks : 0;
  const empty = !!me.aura("Rounds Empty") || shots >= 6;

  // The nuke: a spent cylinder and the four rifts behind it (the 1.5x step).
  if (empty && rifts >= 4 && s.usable("Silver Bullet")) return "Silver Bullet";

  // The nine-shot reload: three shots in, three rifts banked, so a refill and
  // not the stance. `shots` keeps it to once per cylinder.
  if (!empty && shots >= 3 && rifts === 3 && s.usable("Reload")) return "Reload";

  // Spent with nothing to nuke with: Reload, which at 4 rifts opens the
  // stance instead of a plain refill.
  if (empty && s.usable("Reload")) return "Reload";

  // Alternating shots, Tracer first and again after every reload (Tracer is
  // what clears it). An even count means the last press was FMJ.
  if (shots % 2 === 0) {
    if (s.usable("Tracer Rounds")) return "Tracer Rounds";
    if (s.usable("FMJ Rounds")) return "FMJ Rounds";
  } else {
    if (s.usable("FMJ Rounds")) return "FMJ Rounds";
    if (s.usable("Tracer Rounds")) return "Tracer Rounds";
  }

  // Both rounds skills down is a cooldown or an empty bar, and Reload refills
  // the bar. Ahead of the manual Fire so a starved tick does not spend its
  // last 15 mana on a shot with no rift.
  if (s.usable("Reload")) return "Reload";

  return s.usable("Fire!") ? "Fire!" : null;
}
