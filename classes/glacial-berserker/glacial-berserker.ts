/// name: Glacial Berserker combo
/// desc: Ancestral Rage stacks, Fists of Frost to chill, then Shout, Calm Before the Storm and Glacial Storm down the Ancestral chain.
/// autoload: Glacial Berserker

// Glacial Berserker (Glacera rep 10 / Frostval 2016, Power Melee; the 0 AC,
// non-AC and AC versions are one kit). Bar, costs, cooldowns and aura names
// from aqwwiki.wikidot.com/glacial-berserker-class-0-ac:
// aa Ancestral Rage (0/3.8s), a1 Fists of Frost (15/8s), a2 Shout of the
// Ancients (25/20s), a3 Calm Before the Storm (35/22s), a4 Glacial Storm
// (45/30s).
// - Ancestral Rage (aa): 200%, short range. Applies Ancestral Rage, +10%
//   haste a stack to 5 for 8s, and Curse of The Ancestors, -5% hit for 4s.
//   The curse is the key: every chill below only lands on a cursed caster.
// - Fists of Frost (a1): +10% crit chance a cast, 30% at three, 10s. While
//   cursed it also leaves Ancestral Presence on the target, -10% its haste a
//   stack, and that debuff is what the rest of the bar converts.
// - Shout of the Ancients (a2): the payoff hit. Spends the Ancestral Rage
//   stacks as Rage Activated haste for 8s instead of letting them lapse.
// - Calm Before the Storm (a3): a 6s HoT that also shuts the curse off, and
//   Ancestral Presence becomes Ancestral Cold, +60% damage taken for 10s.
//   Can't miss.
// - Glacial Storm (a4): +50% crit damage for 10s and -50% the target's hit
//   chance, and Ancestral Cold becomes Ancestral Shock, -80% its damage done
//   for 10s. The class's defensiveness is this chain, not the passives.
// - Passives: Ancestral Strength (+15% Str), Frozen Skin (+10% END, -10%
//   damage taken), Berserker's Hatred (+10% crit chance and damage).
//
// The chain runs one way: auto attack to curse, Fists of Frost for presence,
// Calm Before the Storm for cold, Glacial Storm for shock. That is why Calm
// and Storm are gated on the debuff in front of them rather than pressed the
// tick their cooldown clears.
//
// Mana comes from hits and crits against the user's own HP total, and the
// bar costs 15/25/35/45. `s.usable` folds readiness and cost, so a starved
// tick slides to the next press and then to the auto attack.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  if (!me || !me.alive) return null;

  const target = s.target;
  if (!target) return null;

  const presence = target.aura("Ancestral Presence");
  const cold = target.aura("Ancestral Cold");
  const storm = me.aura("Glacial Storm");

  // HoT and the +60% damage taken, which only exists while the target still
  // carries Fists of Frost's chill. Under 60% hp the heal is worth the cast
  // on its own.
  if ((presence || me.hpPct < 60) && s.usable("Calm Before the Storm")) {
    return "Calm Before the Storm";
  }

  // The -80% damage debuff needs the cold in front of it; the +50% crit
  // damage is worth a press on its own once the buff has lapsed.
  if ((cold || !storm) && s.usable("Glacial Storm")) return "Glacial Storm";

  // One stack per auto attack at 3.8s and a stack lives 8s, so a 20s
  // cooldown meets three or four. Three is the floor worth spending: the
  // hit itself pays for the mana when the stack is still building.
  const rage = me.aura("Ancestral Rage");
  if ((!rage || rage.stacks >= 3) && s.usable("Shout of the Ancients")) {
    return "Shout of the Ancients";
  }

  // 10% crit chance a cast, 30% at three stacks, 10s. Refresh inside the
  // last few seconds so the crit line never drops.
  const fist = me.aura("Frosted Fist");
  if ((!fist || fist.remainingMs < 3500) && s.usable("Fists of Frost")) {
    return "Fists of Frost";
  }

  // Nothing is gated shut: any ready press beats standing still, and the
  // auto attack last also keeps the curse and the rage stacks coming.
  if (s.usable("Shout of the Ancients")) return "Shout of the Ancients";
  if (s.usable("Calm Before the Storm")) return "Calm Before the Storm";
  if (s.usable("Fists of Frost")) return "Fists of Frost";
  if (s.usable("Glacial Storm")) return "Glacial Storm";
  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
