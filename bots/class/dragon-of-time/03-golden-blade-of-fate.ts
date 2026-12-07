/// name: Dragon of Time - Golden Blade of Fate
/// desc: The eleven-quest forge chain that pays the Golden Blade of Fate, 7718's first blade turn-in.

const BLADE = 38356;
const LAST = 5679;

const FRAGMENTS = 38345;
const COIN = 38346;
const FEATHER = 38347;
const ARMOR_FRAGMENT = 38348;
const SCALES = 38349;
const SCENT = 38350;
const SHARD = 38351;
const SKULL = 38352;
const DUST = 38353;
const DARK_SPIRIT = 38354;
const STRANGER = 38355;

// Map objects are the ids the maps pass to their own getMapItem; the handler key
// above each gather is the requirement item, a different number.
const ORCPATH_OBJECT = 5143;
const WELL_OBJECT = 5144;
const YULGAR_OBJECT = 5145;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

if (owned(BLADE)) {
  bot.notify("Dragon of Time: Golden Blade of Fate already held");
} else {
  if (!bot.quest(5669).done()) bot.questPlan(5669, {
    [String(FRAGMENTS)]: [
      { farm: { item: FRAGMENTS, monster: "Horc Tutor Trainer", map: "tutor", source: "temp" } },
    ],
  });

  if (!bot.quest(5670).done()) bot.questPlan(5670, {
    [String(COIN)]: [{ farm: { item: COIN, monster: "Piggy Drake", map: "prison", source: "temp" } }],
  });

  if (!bot.quest(5671).done()) bot.questPlan(5671, {
    [String(FEATHER)]: [{ farm: { item: FEATHER, monster: "Phedra", map: "lavarun", source: "temp" } }],
  });

  if (!bot.quest(5672).done()) bot.questPlan(5672, {
    [String(ARMOR_FRAGMENT)]: [
      {
        farm: {
          item: ARMOR_FRAGMENT,
          monster: "Chaorrupted Armor",
          map: "chaoscrypt",
          source: "temp",
        },
      },
    ],
  });

  if (!bot.quest(5673).done()) bot.questPlan(5673, {
    [String(SCALES)]: [{ farm: { item: SCALES, monster: "Sketchy Frogzard", map: "j6" } }],
  });

  if (!bot.quest(5674).done()) bot.questPlan(5674, {
    [String(SCENT)]: [{ gather: { id: ORCPATH_OBJECT, map: "orcpath" } }],
  });

  if (!bot.quest(5675).done()) bot.questPlan(5675, {
    [String(SHARD)]: [{ farm: { item: SHARD, monster: "Red Dragon", map: "lair", source: "temp" } }],
  });

  if (!bot.quest(5676).done()) bot.questPlan(5676, {
    [String(SKULL)]: [{ gather: { id: WELL_OBJECT, map: "well" } }],
  });

  if (!bot.quest(5677).done()) bot.questPlan(5677, {
    [String(DUST)]: [{ farm: { item: DUST, monster: "GreenRat", map: "cellar" } }],
  });

  if (!bot.quest(5678).done()) bot.questPlan(5678, {
    [String(DARK_SPIRIT)]: [
      {
        farm: {
          item: DARK_SPIRIT,
          monster: "Dark Sepulchure",
          map: "sepulchure",
          source: "temp",
          timeout: 1800,
        },
      },
    ],
  });

  // The last step is one yulgar map object, and the blade is the quest's reward.
  // 5679 is repeatable and its slot reads the chain rather than the blade, so it
  // runs whenever the bag is short instead of trusting done().
  if (!bot.quest(LAST).done()) bot.questPlan(LAST,
    { [String(STRANGER)]: [{ gather: { id: YULGAR_OBJECT, map: "yulgar" } }] },
    { choice: 0 }
  );

  if (!owned(BLADE)) stopRun("dragon of time: 5679 The Mysterious Reward did not pay the Golden Blade of Fate");
  bot.notify("Dragon of Time: Golden Blade of Fate obtained");
}
