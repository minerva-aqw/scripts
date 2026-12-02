/// name: Infernal Arena
/// desc: Walk the Infernal Arena chain through Na'al, which unlocks the arena's merge shop.

const ARENA = "infernalarena";
const LAST = 9377;

// Chain order is the quest's own slot value, and every step needs one temp drop
// from its own boss. The last five are raid-grade fights, so they name their own
// per-fight ceiling instead of the chapter raising it for everything.
type Step = { quest: number; monster: string; item: number; timeout?: number };

const STEPS: Step[] = [
  { quest: 9356, monster: "Infernal Mage", item: 79629 },
  { quest: 9357, monster: "Infernal Revenger", item: 79630 },
  { quest: 9358, monster: "Infernal Harbinger", item: 79631 },
  { quest: 9359, monster: "First Fallen", item: 79632 },
  { quest: 9360, monster: "Fallen Warlord", item: 79633 },
  { quest: 9361, monster: "Malicious Maw", item: 79634 },
  { quest: 9362, monster: "Wicked Rotfinger", item: 79635 },
  { quest: 9363, monster: "Dark Devourax", item: 79636 },
  { quest: 9364, monster: "Corrupt Terror", item: 79637 },
  { quest: 9365, monster: "Infernal Abominator", item: 79638 },
  { quest: 9366, monster: "Twisted Harpy", item: 79639 },
  { quest: 9367, monster: "Infernal Izotz", item: 79640 },
  { quest: 9368, monster: "Infernal Krampus", item: 79641 },
  { quest: 9369, monster: "Destructive Defiler", item: 79642 },
  { quest: 9370, monster: "Infernal Naga", item: 79643 },
  { quest: 9371, monster: "Accursed Agape", item: 79644 },
  { quest: 9372, monster: "Accursed Apephyrx", item: 79645 },
  { quest: 9373, monster: "Deadly Duo", item: 79646, timeout: 900 },
  { quest: 9374, monster: "Cervus Malus", item: 79647, timeout: 900 },
  { quest: 9375, monster: "Key of Sholemoh", item: 79648, timeout: 900 },
  // Azalith's Scythe is fought without a target lock, so a mission on it can
  // report `no_target`; that one is a manual kill, not a broken route.
  { quest: 9376, monster: "Azalith's Scythe", item: 79649, timeout: 900 },
  { quest: 9377, monster: "Na'al", item: 79650, timeout: 1800 },
];

// The arena shop, and the Arcana Invoker card 4 merge that needs it, stay
// locked until the last link is done, so that is the guard.
if (!bot.quest(LAST).done()) {
  for (const step of STEPS) {
    bot.questPlan(step.quest, {
      [String(step.item)]: [
        {
          farm: {
            item: step.item,
            monster: step.monster,
            map: ARENA,
            source: "temp",
            timeout: step.timeout,
          },
        },
      ],
    });
  }

  bot.notify("Infernal Arena: Na'al down, the arena shop is open");
}
