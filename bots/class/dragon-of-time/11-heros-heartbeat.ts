/// name: Dragon of Time - Hero's Heartbeat
/// desc: Quest 7724: the Mysterious Egg, a Conquered Past, one hundred Slugbutter trophies and Icewing's laurel — the class reward.

const QUEST = 7724;
const CLASS = 56722;
const MORPH = 56725;

// 7724 turns the Blade of Awe in, so the museum chain has to be finished first.
const BLADE_OF_AWE = 17585;

const EGG = 42497;
const EGG_QUEST = 6171;
// `choice` is the reward row's *item id*, not its row number. 6171 offers eleven
// rows of Elemental DragonSlayer gear with the egg last, so naming 42497 is the
// only thing that picks it; a row index reads as an item id the quest does not
// have and the hand-in quietly pays row one instead.
const EGG_CHOICE = EGG;
const PRIDE = 40630;
const GLUTTONY = 40631;
const GREED = 40691;
const SLOTH = 40712;
const LUST = 40901;
const ENVY = 40975;
const WRATH = 42116;

// 5944 Protective Gear Required pays the HazMat Suit from two map objects, and
// that suit is temporary: it does not survive the travel away from Sloth.
const SUIT_QUEST = 5944;
const SUIT_NAME = "Hazmat Suit (Temp)";
const SUIT_OBJECT = 5381;
const HELMET_OBJECT = 5380;
const SLOTH_MAP = "sloth";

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

function owned(id: number | string): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

function inTemp(item: string): boolean {
  return (bot.tempState(item) as { presence: string }).presence === "present";
}

/// Build the suit in the Sloth room and wear it: the room is what spawns
/// Phlegnn, and a suit built anywhere else is gone by the time the plan travels.
function hazmatSuit(): void {
  if (inTemp(SUIT_NAME)) {
    bot.equip(SUIT_NAME) as { ok: boolean; status: string };
    return;
  }

  bot.travel(SLOTH_MAP);
  const quest = bot.quest(SUIT_QUEST);
  if (!quest.active()) quest.accept();
  for (const id of [SUIT_OBJECT, HELMET_OBJECT]) bot.gatherState(id, SLOTH_MAP, 1, SUIT_QUEST);
  bot.questPlan(SUIT_QUEST, {}, { choice: 0 });

  if (!inTemp(SUIT_NAME)) {
    stopRun("dragon of time: 5944 Protective Gear Required did not pay the " + SUIT_NAME + ", and Sloth will not spawn Phlegnn without it");
  }
  bot.equip(SUIT_NAME) as { ok: boolean; status: string };
}

if (owned(CLASS) || owned(MORPH)) {
  bot.notify("Dragon of Time already owned");
} else {
  if (!owned(BLADE_OF_AWE)) {
    stopRun("dragon of time: 7724 turns in the Blade of Awe, run bots/items/blade-of-awe first");
  }

  if (!owned(EGG)) {
    openQuestSlot("dragon of time heros heartbeat", ENVY_SLOT, ENVY_VALUE);

    // Six keys are plain rooms. Sloth is held back for the suit, so this pass
    // fills the other six and leaves the hand-in to the second call.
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
      [String(LUST)]: [{ farm: { item: LUST, monster: "Lascivia", map: "lust" } }],
      [String(ENVY)]: [{ farm: { item: ENVY, monster: "Maloth", map: "maloth" } }],
      [String(WRATH)]: [{ farm: { item: WRATH, monster: "Gorgorath", map: "wrath" } }],
    }, { turnIn: false });

    hazmatSuit();

    bot.questPlan(EGG_QUEST, {
      [String(SLOTH)]: [{ farm: { item: SLOTH, monster: "Phlegnn", map: SLOTH_MAP } }],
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
    // A read of -1 is "no record", not a value to write back.
    if (chaosBefore >= 0) bot.setQuestValue(CHAOS_SLOT, chaosBefore);
  }

  if (!owned(CLASS) && !owned(MORPH)) stopRun("dragon of time: 7724 Hero's Heartbeat did not pay the class");
  bot.notify("Dragon of Time unlocked");
}
