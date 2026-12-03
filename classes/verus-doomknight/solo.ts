/// name: Verus DoomKnight solo
/// desc: Keep Fractured Soul and Spiked standing, bank Doom to ten, then open Unleashed Doom and spend the gathered Darkness on Demise.
/// autoload: Verus DoomKnight

// Verus DoomKnight (15th Birthday quest class, Tank Melee). Bar, costs and
// cooldowns from aqwwiki.wikidot.com/verus-doomknight-class: a1 Necrotic Blade
// (0/2s, the auto), a2 Soul Fracture (5/5s), a3 Life Carve (5/5s),
// a4 Doom Spikes (10/5s), a5 Unleash Doom (8/10s).
// - Necrotic Blade (a1): the auto, Weakened (-15% the target's outgoing
//   damage and crit chance, 20s); under Unleashed Doom it adds Blinded
//   (-30% their hit chance, 3s).
// - Soul Fracture (a2): Fractured Soul (-50% damage resistance and -30%
//   physical and magical resistance, 8s), which is an effective 95% more
//   damage on the target; under Unleashed Doom it adds Shattered Soul
//   (-30% more for 5s).
// - Life Carve (a3): lifesteal plus Lingering Darkness (a 6s DoT); under
//   Unleashed Doom it becomes Necrotic Warmth, a HoT for 5s.
// - Doom Spikes (a4): Spiked (-15% the target's haste and dodge, 8s), cannot
//   miss; under Unleashed Doom it adds Skewered (-15% more and a 1s stun).
// - Unleash Doom (a5): 120% damage, Decay (no non-lifesteal healing, 3s), and
//   the class's engine — at 10 stacks of Doom it spends them for Unleashed
//   Doom (8s, +100% outgoing and +50% haste, no further Doom gain), and it
//   gathers Darkness on the way in, which the next skill turns into Cataclysm,
//   Veil of Darkness or Demise.
// - Passives: Doom's All Around (every skill except the auto grants 1 Doom,
//   to 10; +10% crit at rank 10), Inner Darkness (+15% hit and haste),
//   DoomKnight Armor (+50% END and damage resistance).
//
// The loop is the wiki's own shape: a2 to open, a4 and a3 for their debuffs
// and sustain while Doom banks, a5 at ten. The one choice the kit asks for is
// which skill spends the gathered Darkness. Demise (+50% outgoing damage,
// 15s) is the damage answer and outlasts the window it is spent in; Veil of
// Darkness (+50% damage resistance, 15s) is the survival answer and is taken
// off the same stack when the bar, not the clock, is what decides. Cataclysm
// (+50% crit chance and crit damage) is the third option and the one this
// file does not take: on a Lucky build the crit chance it adds is worth less
// than Demise's multiplier on every press.
//
// Mana comes from hits and from being hit, and a5 is only 8 against a 5-cost
// pair and a 10-cost a4. `s.usable` folds readiness and cost, so a starved
// tick slides down the list instead of stalling on the next press.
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

  const doom = me.aura("Doom");
  const stacks = doom ? doom.stacks : 0;
  const unleashed = me.aura("Unleashed Doom");
  // The stack the opening press leaves behind; nothing else grants it.
  const darkness = me.aura("Gathered Darkness") || me.aura("Darkness");
  const hurt = me.hpPct < 60;

  // Ten stacks buy 8s of double damage and +50% haste, and the press that buys
  // them also gathers the Darkness the next skill spends. Nothing on the bar
  // is worth delaying that window.
  if (!unleashed && stacks >= 10 && s.usable("Unleash Doom")) {
    return "Unleash Doom";
  }

  // Spend the Darkness on the empowered effect worth most: Demise while the
  // fight can take it, Veil of Darkness when the heal and its resistance are
  // what keep the bar up. Cataclysm is the option this file passes on.
  if (darkness) {
    if (hurt && s.usable("Life Carve")) return "Life Carve";
    if (s.usable("Doom Spikes")) return "Doom Spikes";
  }

  // The lifesteal is the class's only heal off cooldown; under the window it
  // also turns into a HoT.
  if (hurt && s.usable("Life Carve")) return "Life Carve";

  // Fractured Soul is where the damage comes from. Add Shattered Soul under the
  // window by pressing it there, but keep the base debuff standing either way.
  const fractured = target.aura("Fractured Soul");
  if ((!fractured || fractured.remainingMs < 2000) && s.usable("Soul Fracture")) {
    return "Soul Fracture";
  }

  // Spiked cuts the haste and dodge that make the long-range presses miss, and
  // it cannot miss itself, so it also keeps the Doom stack moving on a dodgy
  // target.
  const spiked = target.aura("Spiked");
  if ((!spiked || spiked.remainingMs < 2000) && s.usable("Doom Spikes")) {
    return "Doom Spikes";
  }

  // 120% unavoidable damage and Decay on a 10s cooldown: every press outside a
  // window is a stack toward the next one.
  if (s.usable("Unleash Doom")) return "Unleash Doom";

  // Fillers in cost order: the 5-mana pair, then a4 at 10.
  if (s.usable("Soul Fracture")) return "Soul Fracture";
  if (s.usable("Life Carve")) return "Life Carve";
  if (s.usable("Doom Spikes")) return "Doom Spikes";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
