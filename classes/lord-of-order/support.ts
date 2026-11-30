/// name: Lord of Order support
/// desc: The three buffs kept standing in their own order — Resurgence, Empowerment, Clarity — then Order stacked on the target while Strike of Order fills.
/// autoload: Lord of Order

// Lord of Order (Quibble AC class, Defensive Caster). Bar, costs and
// cooldowns from aqwwiki.wikidot.com/lord-of-order-ac: a1 Strike of Order
// (0/2s), a2 Harmony (20/8s), a3 Ordinance (20/16s), a4 Axiom (20/8s), a5
// Blessing of Order (30/8s). Four of the five are friendly or status casts
// at infinite range, so the class works the same in a solo room and in a
// party — this file is the solo/party rotation, not a pocket-healer build.
// - Strike of Order (a1): the auto, damage off attack power and spell power
//   together. Cheap and always there, so it is what the lap ends on.
// - Harmony (a2): Empowerment, +20% to every stat, 10s, off 8s. The buff the
//   whole kit is multiplied by, and the one that should never lapse.
// - Ordinance (a3): a small party heal and Resurgence, +30% outgoing damage
//   for 25s off a 16s cooldown. The longest window on the bar, so it leads
//   every lap and its remaining time decides whether the lap may move on.
// - Axiom (a4): Clarity, +10% haste and +40% hit and critical damage, 8s off
//   8s — a permanent window if it is pressed the moment it is back.
// - Blessing of Order (a5): the mitigation press. Quixotic cuts the target's
//   outgoing physical and magical damage by 105% for 4s, then Stability
//   blocks it for 25s, and every cast also stacks Order, -4% outgoing damage
//   per stack to 5 for 15s. Quixotic is the panic button; Order is the
//   upkeep, so this file presses it for the stacks and takes the 4s of
//   Quixotic as a bonus whenever the cooldown lines up with a hit landing.
// - Passives: Servitude (+20% haste) and Resilience (+25% damage
//   resistance), plus Unwavering Consistency from rank 10.
//
// Order of the lap is the buffs' own durations, not a fixed combo: the 16s
// one goes up first, then the two 8s ones, then Order on the target, then the
// auto. A buff with more than two seconds left is left alone — re-pressing it
// throws away a press the lap could have spent on damage, and beating a 25s
// window by two seconds is exactly that waste.
//
// Mana: 20 for each buff and 30 for a5, against a pool fed by hits and
// crits. `s.usable` folds readiness and cost, so a starved lap slides to the
// 0-mana auto instead of holding on a buff it cannot pay for.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  const resurgence = me.aura("Resurgence");
  const empowerment = me.aura("Empowerment");
  const clarity = me.aura("Clarity");
  const order = target ? target.aura("Order") : null;

  // A window with two seconds left is worth re-entering: one press is a GCD
  // and the buff pays for it many times over.
  const due = function (aura, ms) {
    return !aura || aura.remainingMs < ms;
  };

  // The 25s outgoing-damage window first: it is the longest, so it is the one
  // the rest of the lap has room to happen inside.
  if (due(resurgence, 2000) && s.usable("Ordinance")) return "Ordinance";

  // Then the stat multiplier the whole kit scales off.
  if (due(empowerment, 2000) && s.usable("Harmony")) return "Harmony";

  // Then haste and crit damage, the fastest of the three clocks.
  if (due(clarity, 2000) && s.usable("Axiom")) return "Axiom";

  // Order on the target, five stacks deep, while Quixotic rides along on
  // whichever cast the cooldown lets through.
  if ((!order || order.stacks < 5 || order.remainingMs < 3000) && s.usable("Blessing of Order")) {
    return "Blessing of Order";
  }

  // Everything standing: the auto.
  if (target && s.usable("Strike of Order")) return "Strike of Order";
  if (s.usable("Auto Attack")) return "Auto Attack";
  return null;
}
