/// name: Void Highlord burst
/// desc: The guide's 435-432-432 loop: Unshackle, Gaze, then Armageddon when it is up and Shackle for the gap.
/// autoload: Void HighLord

// Void Highlord (Nulgath merge, Tank Melee). Bar, costs and cooldowns from
// aqwwiki.wikidot.com/void-highlord-class and solarisaqw.lol's kit card, which
// agree: a1 Contract (0/2.3s), a2 Shackle (0/4s), a3 Highlord's Gaze (20/5s),
// a4 Unshackle (0/4s), a5 Armageddon (50/15s).
// - Contract (a1): filler attack. Shackled -> Soul Fend on me (HoT, 5s, x5);
//   Unshackled -> Soul Breach on the target (DoT, 5s, x5).
// - Shackle (a2): 125% hit, -50% incoming damage for 15s, plus Soul Void
//   (+30% haste and HoT/DoT power, 12s). Costs 20% of max hp (never lethal).
//   Replaces Unshackled, and Unshackle replaces it: one slot, two modes.
// - Highlord's Gaze (a3): 130% hit that heals about 3x its damage, 30% stun,
//   and Congealed (-20% enemy hit/haste/dodge, 6s).
// - Unshackle (a4): 85% hit, +50% outgoing damage for 15s, same Soul Void,
//   same 20% hp cost.
// - Armageddon (a5): 420% nuke, Arbiter's Wrath (+75% crit damage, 12s) and
//   Kneel Before the Nation (+50% out, -50% in, 12s). Rank 10 adds Sacrifice
//   Soul to Void: the target takes +5% more, stacking to 10.
// 20% of max hp per mode cast is why hp decides the mode, and why a window
// that still has most of its 15s left is not re-entered for nothing.
//
// The loop is the guide's 435-432-432, which is one 3-press cycle written out
// three times: mode, Gaze, nuke. The mode is Unshackle while the fight is
// comfortable and Shackle when it is not — the guide's offensive 4-3-5 and
// defensive 2-3-5 — and the third press is Armageddon whenever its 15s
// cooldown is back, which at three presses a lap it always is. That is why
// the 432 laps in the shorthand do not survive: a lap takes about 15s, the
// nuke's cooldown is exactly 15s, and pressing Shackle into a fresh
// Unshackled window would throw away the +50% outgoing just paid 20% hp for.
// Armageddon carries both halves of the mode anyway (-50% incoming, +50%
// outgoing, 12s), so the defensive press belongs where hp, not the loop
// counter, decides it.
//
// Between laps: Gaze on its 5s cooldown, Contract for the DoT/HoT stacks.
//
// Mana: Gaze is 20 and Armageddon 50, against mana gained from hits and
// crits. `s.usable` already folds readiness and cost, so a starved tick slides
// to the next press instead of the loop stalling on the nuke.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target) return null;

  const shackled = me.aura("Shackled");
  const unshackled = me.aura("Unshackled");
  // A window with two seconds left is worth re-entering: a cast is a GCD.
  const guardFresh = !!shackled && shackled.remainingMs >= 2000;
  const windowFresh = !!unshackled && unshackled.remainingMs >= 2000;
  const hurt = me.hpPct < 35;

  // Press 1: open the mode window. Hurt means the defensive one — Unshackle
  // at 1 hp with no damage reduction is how the class dies while casting.
  const open = hurt
    ? (guardFresh ? null : "Shackle")
    : (windowFresh ? null : "Unshackle");

  // Press 2: the hit that heals and blinds, on its own 5s cooldown.
  const heal = "Highlord's Gaze";

  // Press 3: the nuke, which wants the window press 1 just opened. Out of
  // cooldown it holds nothing rather than swap modes behind the window.
  const close = s.usable("Armageddon")
    ? "Armageddon"
    : (hurt && !guardFresh ? "Shackle" : null);

  const loop = [open, heal, close];

  // Loop position survives ticks, so the presses keep their order instead of
  // collapsing into a flat priority list. A press that is not ready advances
  // the pointer past itself; a press that is ready takes it. A runtime
  // without `s.memory` gets a fresh loop each tick instead of a throw.
  const memory = s.memory || {};
  if (typeof memory.vhlStep !== "number") memory.vhlStep = 0;
  for (let i = 0; i < loop.length; i++) {
    const step = (memory.vhlStep + i) % loop.length;
    const name = loop[step];
    if (!name || !s.usable(name)) continue;
    memory.vhlStep = (step + 1) % loop.length;
    return name;
  }

  // Nothing in the loop is ready: Contract stacks the DoT under Unshackled or
  // the HoT under Shackled, and it is the cheapest filler on the bar.
  if (s.usable("Contract")) return "Contract";
  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
