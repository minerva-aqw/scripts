/// name: Necrotic Chronomancer farm
/// desc: Four Chaos Rifts into ShadowScythe's Past, Bleeding Time rebuilding them; ShadowScythe's Future is the heal, the debuff and the Passage of Time purge.
/// autoload: Necrotic Chronomancer

// Necrotic Chronomancer (Nechronomancer; HeroMart calendar class, Power
// Melee, Lucky). Bar, costs and auras from
// aqwwiki.wikidot.com/necrotic-chronomancer; the Nechronomancer page lists
// the same kit. aa Mortification (0/2s), a1 Bleeding Time (0/2s),
// a2 Temporal Reanimation (13/5s), a3 ShadowScythe's Past (13/20s),
// a4 ShadowScythe's Future (13/2.5s).
// - Mortification (aa): 3 targets, and the only Necrosis source. Necrosis is
//   a 5s DoT stacking to 25, and a3's hit scales with it.
// - Bleeding Time (a1): 0 mana, 3 targets. +1 Chaos Rift (self, 30s, to 4),
//   Eternal Frenzy (+12% outgoing damage, 8s, to 8) and Passage of Time
//   (self-damage while in Frenzy, to 100). The rift is what a3 and a4 spend.
// - Temporal Reanimation (a2): the buff, +30% haste and +20% crit a stack
//   (to 3) for 8s on a 5s cooldown, so it is refreshed rather than timed.
// - ShadowScythe's Past (a3): the nuke. Spends every Chaos Rift; the primary
//   target then takes the damage dealt in the last 10s under the rifts,
//   multiplied by the stacks spent. Unleashing Doom locks rift application
//   for 1s after it.
// - ShadowScythe's Future (a4): spends Chaos Rift for the heal, and always
//   applies Debilitated (-20% hit/dodge/crit, 12s) and Flow of Time (+20%
//   HoT/DoT, and it wipes Passage of Time). The purge is why it is pressed
//   when no heal is needed.
//
// The loop is a rift cycle, not a fixed order: a1 builds to four, a3 spends
// them, a1 rebuilds. a4 is the wildcard in the middle of it, so it is gated
// rather than sequenced - the heal only at low hp, the purge only once
// Passage of Time has piled up, and the free debuff only while no rift is
// banked (it has nothing to spend then).
//
// Mana: a2, a3 and a4 are 13 each against a Power Melee pool fed by hits and
// crits. `s.usable` folds readiness and cost, so a starved tick falls through
// to the 0-mana buttons instead of stalling.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;
  if (!target || !target.alive) return null;

  const rift = me.aura("Chaos Rift");
  const rifts = rift ? rift.stacks : 0;
  const passage = me.aura("Passage of Time");

  // The only heal on the bar, paid with the nuke's rifts: worth it only
  // when the bar is actually low.
  if (me.hpPct < 45 && rifts > 0 && s.usable("ShadowScythe's Future")) return "ShadowScythe's Future";

  // Haste and crit, 8s on a 5s cooldown. Either half means the window is
  // still up, so it is refreshed as soon as both are gone.
  const buff = me.aura("Traveling Through Time") || me.aura("Foreseeable Future");
  if (!buff && s.usable("Temporal Reanimation")) return "Temporal Reanimation";

  // Full stack: spend it. The multiplier is per rift, so this press waits
  // for the fourth.
  if (rifts >= 4 && s.usable("ShadowScythe's Past")) return "ShadowScythe's Past";

  // Rebuild. Unleashing Doom swallows the application for 1s after the
  // nuke, so a1 waits it out instead of burning its cooldown for nothing.
  if (!me.aura("Unleashing Doom") && !target.aura("Unleashing Doom") && s.usable("Bleeding Time")) return "Bleeding Time";

  // Passage of Time is the self-damage half of Frenzy; Flow of Time is the
  // only press that wipes it, so a high stack outranks holding rifts.
  if (passage && passage.stacks >= 30 && s.usable("ShadowScythe's Future")) return "ShadowScythe's Future";

  // Nothing banked: the heal half is wasted, but Debilitated and the DoT
  // boost are not.
  if (rifts === 0 && !target.aura("Debilitated") && s.usable("ShadowScythe's Future")) return "ShadowScythe's Future";

  if (s.usable("Auto Attack")) return "Auto Attack";
  return null;
}
