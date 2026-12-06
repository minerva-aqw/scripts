/// name: Glacera - the town
/// desc: Complete the Glacera town chapter of the saga: the landing, the fortress key, the boulders and the Scythe of Vengeance (3947-3950).

const SLOT = 187;
const TOWN = "glacera";

function behind(value: number): boolean {
  return (bot.questValue(SLOT) as number) >= value;
}

// A Frosty Welcome: the landing marker is the quest.
if (!behind(7)) {
  bot.questPlan(3947, { "27358": [{ gather: { id: 3048, map: TOWN } }] });
}

// Key to the Fortress
if (!behind(8)) {
  bot.questPlan(3948, {
    "27359": [{ farm: { item: 27359, monster: "Frost Invader", map: TOWN, source: "temp" } }],
  });
}

// Breaking Boulders
if (!behind(9)) {
  bot.questPlan(3949, { "27360": [{ gather: { id: 3049, map: TOWN } }] });
}

// The Scythe of Vengeance: the weapon on the map is the quest, and holding it
// is what unlocks the Frozen Ruins encore.
if (!behind(10)) {
  bot.questPlan(3950, { "27361": [{ gather: { id: 3047, map: TOWN } }] });
}

if (behind(10)) bot.notify("Glacera: the town is cleared and the Scythe is in hand");
