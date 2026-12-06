/// name: Djinn Gate - Keys
/// desc: Djinn Gate saga: the twelve elemental keys, quests 7301-7312.

const SLOT = 340;

type Key = { quest: number; value: number; item: number; monster: string; map: string };

const KEYS: Key[] = [
  { quest: 7301, value: 1, item: 52735, monster: "Smoldur", map: "ashfallcamp" },
  { quest: 7302, value: 2, item: 52736, monster: "Phedra", map: "lavarun" },
  { quest: 7303, value: 3, item: 52737, monster: "Dark Witch", map: "marsh" },
  { quest: 7304, value: 4, item: 52738, monster: "Energy Tornado", map: "airstorm" },
  { quest: 7305, value: 5, item: 52739, monster: "Moganth", map: "dragonplane" },
  { quest: 7306, value: 6, item: 52740, monster: "Balboa", map: "mountainpath" },
  { quest: 7307, value: 7, item: 52741, monster: "Marianus", map: "natatorium" },
  { quest: 7308, value: 8, item: 52742, monster: "Frostblade", map: "iceplane" },
  { quest: 7309, value: 9, item: 52743, monster: "Mummy", map: "pyramid" },
  { quest: 7310, value: 10, item: 52744, monster: "Dread Space", map: "dreadspace" },
  { quest: 7311, value: 11, item: 52745, monster: "Ancient Doomknight", map: "shadowvault" },
  { quest: 7312, value: 12, item: 52746, monster: "Queen of Hope", map: "celestialarenad" },
];

// Slot 340 walks values 1-12 through the keys, so a finished key is a no-op
// and an interrupted run resumes where it was. No quest has rewards, so none
// takes a choice.
for (const key of KEYS) {
  if ((bot.questValue(SLOT) as number) >= key.value) continue;
  const handlers: Record<string, unknown> = {};
  handlers[String(key.item)] = [
    { farm: { item: key.item, monster: key.monster, map: key.map, timeout: 900 } },
  ];
  bot.questPlan(key.quest, handlers);
}

bot.notify("Djinn Gate keys complete");
