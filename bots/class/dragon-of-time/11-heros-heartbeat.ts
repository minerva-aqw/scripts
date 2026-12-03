/// name: Dragon of Time - Hero's Heartbeat
/// desc: Quest 7724: the Mysterious Egg, a Conquered Past, one hundred Slugbutter trophies and Icewing's laurel — the class reward.

const QUEST = 7724;
const CLASS = 56722;
const MORPH = 56725;

// 7724 turns the Blade of Awe in, so the museum chain has to be finished first.
const BLADE_OF_AWE = 17585;

const EGG = 42497;
const EGG_QUEST = 6171;
// 6171 offers eleven rows; the egg is the last, so the choice is not the default.
const EGG_CHOICE = 10;
const PRIDE = 40630;
const GLUTTONY = 40631;
const GREED = 40691;
const SLOTH = 40712;
const LUST = 40901;
const ENVY = 40975;
const WRATH = 42116;

// 5944 pays the Hazmat Suit the Sloth room needs to spawn Phlegnn.
const SUIT_QUEST = 5944;
const SUIT = 40664;
const HELMET = 40665;
const SUIT_OBJECT = 5381;
const HELMET_OBJECT = 5380;

// /chaoslord reads slot 182, /maloth reads slot 246 on their entry frames.
const CHAOS_SLOT = 182;
const CHAOS_VALUE = 6;
const ENVY_SLOT = 246;
const ENVY_VALUE = 18;
// towerofdoom10 reads slot 159 at its own ten.
const DOOM_SLOT = 159;
const DOOM_VALUE = 10;

const CONQUERED = 56826;
const TROPHY = 56827;
const LAUREL = 56828;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

if (owned(CLASS) || owned(MORPH)) {
  bot.notify("Dragon of Time already owned");
} else {
  if (!owned(BLADE_OF_AWE)) {
    stopRun("dragon of time: 7724 turns in the Blade of Awe, run bots/items/blade-of-awe first");
  }

  if (!owned(EGG)) {
    if (!owned(SUIT)) {
      bot.questPlan(SUIT_QUEST, {
        [String(SUIT)]: [{ gather: { id: SUIT_OBJECT, map: "Sloth" } }],
        [String(HELMET)]: [{ gather: { id: HELMET_OBJECT, map: "Sloth" } }],
      }, { choice: 0 });
    }

    openQuestSlot("dragon of time heros heartbeat", ENVY_SLOT, ENVY_VALUE);

    bot.questPlan(EGG_QUEST, {
      [String(PRIDE)]: [
        { farm: { item: PRIDE, monster: "Valsarian", map: "pride", cell: "r13", pad: "Left" } },
      ],
      [String(GLUTTONY)]: [
        {
          farm: {
            item: GLUTTONY,
            monster: "Deflated Glutus",
            map: "gluttony",
            cell: "Enter2",
            pad: "Top",
          },
        },
      ],
      [String(GREED)]: [
        { farm: { item: GREED, monster: "Goregold", map: "greed", cell: "r16", pad: "Left" } },
      ],
      [String(SLOTH)]: [{ farm: { item: SLOTH, monster: "Phlegnn", map: "sloth" } }],
      [String(LUST)]: [{ farm: { item: LUST, monster: "Lascivia", map: "lust" } }],
      [String(ENVY)]: [{ farm: { item: ENVY, monster: "Maloth", map: "maloth" } }],
      [String(WRATH)]: [{ farm: { item: WRATH, monster: "Gorgorath", map: "wrath" } }],
    }, { choice: EGG_CHOICE });

    if (!owned(EGG)) stopRun("dragon of time: 6171 Mysterious Chest did not pay the Mysterious Egg");
  }

  // The chaoslord room is only open at the thirteenth lord's value, and the
  // character's own progress is put back afterwards instead of left raised.
  const chaosBefore = bot.questValue(CHAOS_SLOT) as number;
  openQuestSlot("dragon of time heros heartbeat", CHAOS_SLOT, CHAOS_VALUE);
  try {
    openQuestSlot("dragon of time heros heartbeat", DOOM_SLOT, DOOM_VALUE);

    bot.questPlan(
      QUEST,
      {
        "56826": [
          { farm: { item: CONQUERED, monster: "*", map: "chaoslord", cell: "r2", pad: "Left" } },
        ],
        "56827": [
          {
            farm: {
              item: TROPHY,
              monster: "Slugbutter",
              map: "towerofdoom10",
              timeout: 1800,
              noProgressTimeout: 0,
              notify: "Slugbutter Trophy {held}/{qty}",
            },
          },
        ],
        "56828": [
          {
            farm: { item: LAUREL, monster: "Warlord Icewing", map: "icewing", timeout: 1800 },
          },
        ],
      },
      { choice: 0 }
    );
  } finally {
    bot.setQuestValue(CHAOS_SLOT, chaosBefore);
  }

  if (!owned(CLASS) && !owned(MORPH)) stopRun("dragon of time: 7724 Hero's Heartbeat did not pay the class");
  bot.notify("Dragon of Time unlocked");
}
