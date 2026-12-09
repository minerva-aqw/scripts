/// name: Enforcer farm
/// desc: Event Horizon kept up for the heal and the Supercharge, Arc Lightning spent on its four targets, Jackhammer as the steady two-target stomp, Plasma Bolt to cash the charge.
/// autoload: Enforcer

// Enforcer (free player class, reward from the Protosartorium Parts quest;
// Full Hybrid stat model — mana comes from all hits landed, crits especially).
// Bar, costs, cooldowns and effects from aqwwiki.wikidot.com/enforcer:
// aa Auto Attack (0/2s), a1 Jackhammer (15/4s), a2 Arc Lightning (20/8s),
// a3 Plasma Bolt (20/10s), a4 Event Horizon (25/20s).
// - Jackhammer (a1): medium range, hits 2 targets, applies Fracture
//   (-20% dodge, 6s). Cannot miss and cannot crit, so it is the flat line
//   rather than the burst button.
// - Arc Lightning (a2): infinite range, hits 4 targets, each bounce bigger.
//   This is the button the class is picked for — it is the only thing on the
//   bar that reaches the whole farm room.
// - Plasma Bolt (a3): one target, bonus damage if the caster is Supercharged,
//   and it spends the charge. Applies Flash Bolt (-20% hit chance, 8s, the
//   wiki notes the debuff itself lasts far longer than the recast).
// - Event Horizon (a4): self, heals over time and applies Event Horizon
//   (damage reduced by a share of Attack Power) for 12s on 20s, and it is
//   what supercharges the armor — so it is both the survivability button and
//   the enabler for Plasma Bolt's bonus.
// - Passives: Quick Like Lightning (+15% haste and hit chance), Grounded
//   (+25% damage resistance). No buttons.
//
// A multi-target farm wants the whole room hit on every clock it can manage:
// Event Horizon first so a pull is taken with the shield up and the charge
// banked, then the four-target Arc Lightning, then the two-target Jackhammer.
// Plasma Bolt is single-target and so it goes last — but it is checked for the
// charge first, because a Supercharged bolt is the biggest number the class
// has. `s.usable` folds readiness and mana, so a starved tick slides down to
// the auto instead of stalling the bar.
//
// Contract: the engine calls `policy(s)` every tick with the live snapshot
// and fires the one skill it names (or holds on null).
function policy(s) {
  const me = s.self;
  const target = s.target;

  if (!me || !me.alive) return null;

  // Event Horizon is the class's only heal and its only supercharger, so it is
  // taken whenever it has lapsed — no HP gate, because on a farm the damage
  // arrives in bursts and the shield wants to be up before the pull, not after.
  const horizon = me.aura("Event Horizon");
  if ((!horizon || horizon.remainingMs < 1500)
      && s.usable("Event Horizon")) return "Event Horizon";

  if (!target) return null;

  // The charge is worth more than a plain bolt: cash it as soon as it stands.
  if (me.aura("Supercharged") && s.usable("Plasma Bolt")) return "Plasma Bolt";

  // The four-target button, on its own clock.
  if (s.usable("Arc Lightning")) return "Arc Lightning";

  // Two targets and a dodge debuff, and it cannot miss.
  if (s.usable("Jackhammer")) return "Jackhammer";

  // Flash Bolt is the hit-chance debuff; refreshed against a fresh target.
  const flash = target.aura("Flash Bolt");
  if ((!flash || flash.remainingMs < 3000) && s.usable("Plasma Bolt")) return "Plasma Bolt";

  return s.usable("Auto Attack") ? "Auto Attack" : null;
}
