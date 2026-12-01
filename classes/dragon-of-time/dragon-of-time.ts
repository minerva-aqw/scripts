/// name: Dragon of Time
/// desc: Solo runs the 4-3-2-3-5 Convergence lap; a lane drops the Convergence press and spends Rend and Burning Fates on Discordance instead.
/// autoload: Dragon of Time

// Dragon of Time (12th anniversary Tier 2 class, Full Hybrid, /timeinn from
// Kro'nar's Hero's Heartbeat). Bar, costs and auras from
// aqwwiki.wikidot.com/dragon-of-time-class; the solo lap is Vanaheim's
// (vanaheim.app/guides/dragon-of-time-493009) 4-3-2-3-5, plus the extra 3
// that Elysium buys.
// aa auto (0/2s), a1 Rend Time (0/2s), a2 Confluence of Fates (0/6s),
// a3 Dragon's Will (15/3s), a4 Burning Fates (0/6s), a5 Hero's Heartbeat
// (25/8s).
// - Rend Time (a1): 4-target physical Rend, a 10s DoT stacking to 5. Every
//   other skill also lays a Rend, so the bar's damage is that stack.
// - Confluence of Fates (a2): costs 10% hp per target hit and applies
//   Convergence for 10s — every strike loses its AoE, magical damage +100%,
//   mana costs -60%, Discordance suppressed. The class's own target switch.
// - Dragon's Will (a3): single target, heals half the missing bar, and under
//   Convergence adds Coalescence (HoT, 5s) and Linearity.
// - Burning Fates (a4): 4-target, 10% hp per target, Destiny Alight DoT
//   (7s); it spends Convergence if it is up, which turns the press into
//   Searing Timeline (+150% DoT damage taken, 7s) on the primary target.
// - Hero's Heartbeat (a5): 40% of the current bar as damage, 4 targets.
// - Passives: Convergence of Destiny (Convergence gives END aspects, no
//   Convergence gives Discordance, +25% DoT done to 10 stacks, 9s),
//   Divergent Providence (-40% END, +15% haste), Split Timelines (+15% hit
//   and random 15% debuffs on the target). Nothing here can crit, so there is
//   no crit stat to build for and no reason to hold a press for one.
//
// The two halves of the kit are why this file branches on live foes instead
// of running one list: Convergence is a +100% magical window that removes the
// AoE, so it is the whole point of a solo fight and exactly the wrong press in
// a lane, where Discordance at 10 stacks and four-target Rends are the damage.
// Mana is gained whenever a skill damages something, and Convergence cuts
// costs 60%, so `s.usable` rarely starves; when it does the tick slides to the
// 0-mana presses instead of stalling.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target) return null;

  // The only heal on the bar, half the missing bar off a 3s cooldown, so a
  // low bar is answered before the cycle is resumed rather than after it.
  if (me.hpPct < 45 && s.usable("Dragon's Will")) return "Dragon's Will";

  // Two live foes is where the single-target lap stops paying for the 10% hp
  // per hit that Convergence and Burning Fates each charge.
  let live = 0;
  for (let i = 0; i < s.monsters.length; i++) {
    const foe = s.monsters[i];
    if (foe && foe.alive) live++;
  }

  if (live >= 2) {
    // Lane. Convergence stays off — it would remove the AoE and suppress the
    // Discordance stacks that carry the damage — so a2 is never pressed and
    // a4 only ever lays Destiny Alight and a Rend.
    if (me.hpPct > 55 && s.usable("Burning Fates")) return "Burning Fates";
    if (s.usable("Hero's Heartbeat")) return "Hero's Heartbeat";
    if (s.usable("Rend Time")) return "Rend Time";
    if (s.usable("Dragon's Will")) return "Dragon's Will";
    return s.usable("Auto Attack") ? "Auto Attack" : null;
  }

  // Solo lap, Vanaheim's 4-3-2-3-5: a4 spends the Convergence window it finds
  // for Searing Timeline, a3 heals back what the pair charged, a2 opens the
  // next window discount, a3 again for Coalescence under it, a5 pays 40% of
  // the current bar as damage with +100% magical behind it. Written as a
  // pointer rather than a priority list because the two Convergence presses
  // consume each other: a flat order would let a4 and a2 cancel every lap.
  const loop = [
    "Burning Fates",
    "Dragon's Will",
    "Confluence of Fates",
    "Dragon's Will",
    "Hero's Heartbeat",
  ];
  const memory = s.memory || {};
  if (typeof memory.dotStep !== "number") memory.dotStep = 0;
  for (let i = 0; i < loop.length; i++) {
    const step = (memory.dotStep + i) % loop.length;
    const name = loop[step];
    if (!s.usable(name)) continue;
    memory.dotStep = (step + 1) % loop.length;
    return name;
  }

  // Nothing in the lap is back: Rend Time is free, 0 mana on a 2s cooldown,
  // and it is the stack every skill above is read against.
  if (s.usable("Rend Time")) return "Rend Time";
  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
