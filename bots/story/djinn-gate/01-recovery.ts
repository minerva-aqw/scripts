/// name: Djinn Gate - Recovery
/// desc: Djinn Gate saga: recover the five relic sets, quests 6153-6157.

const SLOT = 260;

// Slot 260 walks values 1-9 through the saga, so a finished quest is a
// no-op and an interrupted run resumes where it was.
function runChainQuest(value: number, quest: number, handlers: QuestPlanHandlers, opts?: QuestPlanOpts): void {
  if ((bot.questValue(SLOT) as number) >= value) return;
  bot.questPlan(quest, handlers, opts);
}

// Recovering the Fangs of the Lion.
runChainQuest(1, 6153, {
  "42425": [{ farm: { item: 42425, monster: "Slugfit", map: "mobius", cell: "Slugfit" } }],
  "42428": [{ farm: { item: 42428, monster: "Cyclops Warlord", map: "mobius", cell: "Slugfit" } }],
  "42426": [{ farm: { item: 42426, monster: "*", map: "faerie", cell: "TopRock" } }],
  "42427": [{ farm: { item: 42427, monster: "*", map: "faerie", cell: "Side4" } }],
  "42429": [{ farm: { item: 42429, monster: "*", map: "cornelis", cell: "Side1" } }],
}, { choice: 0 });

// Recovering the Claws of the Daeva.
runChainQuest(2, 6154, {
  "42430": [{ farm: { item: 42430, monster: "*", map: "arcangrove", cell: "Left" } }],
  "42431": [{ farm: { item: 42431, monster: "*", map: "cloister", cell: "r8" } }],
  "42432": [{ farm: { item: 42432, monster: "Bubblin", map: "gilead", cell: "Fail" } }],
  "42433": [{ farm: { item: 42433, monster: "Merdraconian", map: "natatorium", cell: "r3" } }],
  "42434": [{ farm: { item: 42434, monster: "*", map: "mafic", cell: "r2" } }],
}, { choice: 0 });

// Recovering the Light of the Serpent.
runChainQuest(3, 6155, {
  "42435": [{ farm: { item: 42435, monster: "*", map: "mythsong", cell: "Hill" } }],
  "42436": [{ farm: { item: 42436, monster: "Rock Lobster", map: "palooza" } }],
  "42437": [{ farm: { item: 42437, monster: "Stinger", map: "palooza" } }],
  "42438": [{ farm: { item: 42438, monster: "Killer Queen Bee", map: "beehive" } }],
  "42439": [{ farm: { item: 42439, monster: "Mozard", map: "palooza" } }],
}, { choice: 0 });

// Recovering the Pike of the Shimmering Sands.
runChainQuest(4, 6156, {
  "42440": [{ farm: { item: 42440, monster: "*", map: "forestchaos", cell: "Boss" } }],
  "42441": [{ farm: { item: 42441, monster: "*", map: "guru", cell: "Field2" } }],
  "42442": [{ farm: { item: 42442, monster: "Dark Witch", map: "marsh", cell: "Forest3" } }],
  "42443": [{ farm: { item: 42443, monster: "Spider", map: "marsh", cell: "Forest3" } }],
  "42444": [{ farm: { item: 42444, monster: "Soulseeker", map: "marsh2", cell: "End" } }],
}, { choice: 0 });

// Recovering the Reavers of the Gilded Sun.
runChainQuest(5, 6157, {
  "42445": [{ farm: { item: 42445, monster: "Shark Bait", map: "pirates", cell: "End" } }],
  "42449": [{ farm: { item: 42449, monster: "Fishwing", map: "pirates", cell: "End" } }],
  "42446": [{ farm: { item: 42446, monster: "Kappa Ninja", map: "yokairiver", cell: "r2" } }],
  "42447": [{ farm: { item: 42447, monster: "*", map: "bamboo", cell: "Enter" } }],
  "42448": [{ farm: { item: 42448, monster: "Samurai Nopperabo", map: "yokaiwar", cell: "War2" } }],
}, { choice: 0 });

bot.notify("Djinn Gate recovery complete");
