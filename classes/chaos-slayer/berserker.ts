/// name: Chaos Slayer Berserker
/// desc: Farm Chaos Slayer: Chaos Blade (the class's own auto, three targets) between Enigma and Pandemonium, Surge as the heal, Chaorruption only on a lone boss.
/// autoload: Chaos Slayer Berserker

// Chaos Slayer (all four forms share the kit).
// Bar, costs and cooldowns from aqwwiki.wikidot.com/chaos-slayer-berserker-0-ac:
// a1 Chaos Blade (0/2.3s), a2 Chaorruption (15/5s), a3 Enigma (13/4s),
// a4 Surge (24/15s), a5 Pandemonium (30/15s). Enmity (+25% END), Ultimate Power
// (+10% outgoing) and Absolute Chaos (+35% magic res; against Chaos monsters
// Enigma always lands its good effects, never Courageous) are the passives.
//
// The class has no separate "Auto Attack" slot: **Chaos Blade is the auto**. It
// costs nothing, it fires on the bar's own 2.3s clock, and it hits three targets,
// which makes it the farm's whole damage line — every buff below only decides what
// sits between its presses.
// - Chaos Blade (a1): 3 targets while normal, 1 while Chaorrupted. Each hit stacks
//   Chaos Affliction (+1% outgoing, 30 stacks, 12s) or, while Chaorrupted, Chaos
//   Blight (+6% outgoing, 15 stacks, 12s).
// - Chaorruption (a2): enters Chaorrupted for 15s (+10% crit and hit) and removes
//   the area of effect from every skill. That trade is for a lone boss only: in a
//   room it would turn the three-target auto into a single-target one.
// - Enigma (a3): no damage, up to four random 10s effects on up to six targets.
//   Anguished (+50% damage taken) is the roll that matters; Courageous is the bad
//   one and Pandemonium is the reason to watch for it.
// - Surge (a4): HoT for 6s plus a 50% chance of a 65% damage-reduction barrier for
//   8s. The only heal, and it scales with the Affliction/Blight stacks.
// - Pandemonium (a5): hits six targets and upgrades active Enigma effects.
//   Courageous upgrades into Paragon (-500% damage resistance to yourself), so it
//   is held while Courageous is up.
//
// Contract: the engine calls `policy(s)` every tick and fires the one skill it
// names (or holds on null). Readiness and mana are the snapshot's own answers
// (`s.usable`), so this function decides by aura and room state only.
function policy(s) {
  const me = s.self;
  if (!me || !me.alive) return null;

  // Surge is the only heal; take it before any damage skill once hurt.
  if (me.hpPct < 65 && s.usable("Surge")) return "Surge";

  const target = s.target;
  if (!target || !target.alive) return null;

  // Chaorruption strips the area of effect from everything, which is a boss
  // button, not a farm one: it is taken only when nothing else is alive.
  const live = s.monsters.filter(function (m) { return m.alive; }).length;
  const corrupted = me.aura("Chaorrupted");
  if (live <= 1
      && s.usable("Chaorruption")
      && (!corrupted || corrupted.remainingMs < 3000)) {
    return "Chaorruption";
  }

  // Enigma first: its 4s cooldown and 10s effects keep Anguished rolling across
  // the six targets, and Pandemonium wants fresh effects to upgrade.
  if (s.usable("Enigma")) return "Enigma";

  // Pandemonium on cooldown, except into Courageous: that upgrade is the one bad
  // outcome. Absolute Chaos blocks Courageous against Chaos monsters.
  if (s.usable("Pandemonium") && !target.aura("Courageous")) {
    return "Pandemonium";
  }

  // The auto attack, named as the bar names it. A free three-target hit every
  // 2.3s is the farm: it is also what keeps Chaos Affliction stacked between
  // cooldowns, and what a policy must fall back to rather than hold on null.
  if (s.usable("Chaos Blade")) return "Chaos Blade";

  return null;
}
