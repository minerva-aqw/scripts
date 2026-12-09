/// name: Shadow War
/// desc: Complete Shadow War, the opening chapter of the Shadows of War saga: seven quests from the village defence to Malgor.

const WAR = "shadowwar";
const LAST = 6852;

const MEDAL = 48269;
const OIL = 48270;
const MEGA = 48271;
const SAMPLES = 48272;
const CLUE = 48273;
const MALGOR = 48274;

// Slot 304 1-7. Three of the quests pay equipment rows rather than a fixed
// reward, so the turn-in names the first one.
// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Shadow War: already complete (quest " + LAST + ")");
if (!bot.quest(LAST).done()) {
  if (!bot.quest(6846).done()) bot.questPlan(6846,
    {
      "48269": [
        { farm: { item: MEDAL, monster: "Shadowflame Slasher", map: WAR, source: "temp", pickup: MEDAL } },
      ],
    },
    { choice: 0 }
  );

  if (!bot.quest(6847).done()) bot.questPlan(6847,
    {
      "48270": [{ farm: { item: OIL, monster: "Seed Spitter", map: WAR, source: "temp", pickup: OIL } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(6848).done()) bot.questPlan(6848,
    {
      "48271": [
        { farm: { item: MEGA, monster: "Shadowflame Slasher", map: WAR, source: "temp", pickup: MEGA } },
      ],
    },
    { choice: 0 }
  );

  if (!bot.quest(6849).done()) bot.questPlan(6849,
    {
      "48272": [{ farm: { item: SAMPLES, monster: "Umbral Goo", map: WAR, source: "temp", pickup: SAMPLES } }],
    },
    { choice: 0 }
  );

  // Same medal as 6846, off whatever stands in the village's second room.
  if (!bot.quest(6850).done()) bot.questPlan(6850,
    {
      "48269": [
        { farm: { item: MEDAL, monster: "*", cell: "r2", map: WAR, source: "temp", pickup: MEDAL } },
      ],
    },
    { choice: 0 }
  );

  if (!bot.quest(6851).done()) bot.questPlan(6851,
    {
      "48273": [
        { farm: { item: CLUE, monster: "Shadowflame Scout", map: WAR, source: "temp", pickup: CLUE } },
      ],
    },
    { choice: 0 }
  );

  // Malgor is fought without a target lock and the cutscene that follows drops
  // the avatar into a jail cell, so the fight is one long manual kill and a
  // `no_target` report here is the room, not a broken route.
  if (!bot.quest(6852).done()) bot.questPlan(6852, {
    "48274": [
      {
        farm: {
          item: MALGOR,
          monster: "Malgor",
          map: "malgor",
          source: "temp",
          timeout: 900,
          pickup: MALGOR,
        },
      },
    ],
  });

  bot.notify("Shadow War: Malgor down, the saga is open");
}
