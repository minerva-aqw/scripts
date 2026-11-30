/// name: Kathool Adept farm
/// desc: Madness by the auto, Feeding to five before each Frenzied Feast, Tidal on cooldown, and Call of Kathool whenever the pool can pay for it.
/// autoload: Kathool Adept

// Kathool Adept (AQW 18th birthday class, reward from the 'Call of Kathool'
// quest in /callofkathool, no AC price). Bar, costs and cooldowns from
// aqwwiki.wikidot.com/kathool-adept and artix.com's class preview: a1
// Nightmare Gaze (0/2s, the default attack), a2 Tentacle Slam (7/3s), a3
// Tidal (15/6s), a4 Frenzied Feast (25/1.5s), a5 Call of Kathool! (50/18s).
// Stat model: Defensive Caster — mana comes from hits landed, especially
// crits, scaled off your own HP. Every attack here is infinite range and
// hits 3 targets, so the whole bar is AoE and a farm never has to close.
// - Nightmare Gaze (a1): the auto. Applies Madness, -10% crit chance and
//   dodge, -0.8% per stack, 10s, to 50 stacks. Each hit adds a stack and
//   every other skill reads it: Tidal's Red Tide and Call of Kathool!'s
//   payoff both scale off it. It is why the 0-mana lane is never wasted.
// - Tentacle Slam (a2): 50-150% magical. Applies Feeding, +5% damage
//   resistance, 10s, to 10 stacks. At 5 stacks you also hold Writhe (+25%
//   physical/magical resistance and healing power) — the defence half of
//   the class, and the reason 5 is the floor this file never goes under.
// - Tidal (a3): 50% magical but always a crit, plus Red Tide (-10% damage
//   resistance, -1% more per Madness stack on them, 10s). The crit is what
//   Frenzied Feast's +100% crit damage is bought for, and Red Tide is worth
//   more the longer a1 has been running.
// - Frenzied Feast (a4): eats 5 Feeding for +100% crit damage and +100%
//   Tentacle Slam damage, 5s, stacks to 2 (so two casts are one 10s window),
//   and Nightmare Gaze adds a second Madness stack each hit while it holds.
//   Below 5 Feeding it does not do that: it applies Bottom Feeder, +100%
//   Feeding gain but -200% crit damage for 3s, which is a paid debuff. That
//   is the one mistake this file exists to avoid.
// - Call of Kathool! (a5): 50 mana, 18s, the nuke. Unavoidable crit, and the
//   debuff tier is chosen by Madness when it lands: 5 stacks -25% resist,
//   20 stacks -50% outgoing damage and haste, 50 stacks a DoT and -100% hit
//   chance, all 15s. In a farm the damage is the point, so it goes out as
//   soon as the pool affords it; a boss file would hold it for 50.
// - Passives: Risen (+30% END, +15% damage resistance), Lord of the Depths
//   (+20% INT and hit chance).
//
// The guide's shorthand (solarisaqw.lol) is 4 -> 2 -> 3 -> 2 -> 2 -> 4 -> 5
// -> 3: open the Feast window, rebuild Feeding under it, close with the
// nuke, Tidal into the window. Written as a ladder, that is the five rules
// below — the two a4 presses fall out of "Feeding is back to 5 and the
// window still has a stack left", and the a2 spam is just the Feeding floor
// being rebuilt, so no loop counter is needed. Its two warnings are kept as
// gates: never a4 under 5 Feeding, and Feeding is rebuilt before anything
// else is pressed.
//
// Mana: only a5 (50), a4 (25), a3 (15) and a2 (7) cost anything against a
// pool that refills from hits. `s.usable` already folds readiness and cost,
// so a starved tick slides down the ladder instead of stalling on the nuke.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target) return null;

  const feeding = me.aura("Feeding");
  const fed = feeding && feeding.stacks ? feeding.stacks : 0;
  const feast = me.aura("Frenzied Feast");
  const feastStacks = feast && feast.stacks ? feast.stacks : 0;

  // The nuke: an always-crit AoE on an 18s cooldown. Its damage does not
  // care about Madness, only its debuff tier does, so a farm spends it now
  // and takes whatever tier the stacks have reached.
  if (s.usable("Call of Kathool!")) return "Call of Kathool!";

  // The crit window. Five Feeding is the price and Writhe's floor, and the
  // second cast lands only while the window still has a stack free — that is
  // the guide's pair of 4s, paid for by the 2s in between.
  if (fed >= 5 && feastStacks < 2 && s.usable("Frenzied Feast")) {
    return "Frenzied Feast";
  }

  // The crit hit, inside the window when it can be. Red Tide makes the rest
  // of the lap hit harder, so it never waits for a better moment.
  if (s.usable("Tidal")) return "Tidal";

  // Rebuild Feeding to the top before anything else: the next Frenzied
  // Feast needs 5, and 10 is Writhe plus the whole resistance ladder. Under
  // a window this is also +100% damage from Frenzied Feast's own clause.
  if (fed < 10 && s.usable("Tentacle Slam")) return "Tentacle Slam";

  // The auto: 0 mana, stacks Madness (two stacks under a window) and pays
  // back the mana the rest of the lap spent.
  if (s.usable("Nightmare Gaze")) return "Nightmare Gaze";
  if (s.usable("Auto Attack")) return "Auto Attack";
  return null;
}
