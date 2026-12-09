/// name: Granite Cove
/// desc: Complete Granite Cove, the fourth chapter of the Shadows of War saga: the disguise, the scavenger hunt and Pirate Queen Teja.

const COVE = "granitecove";
const LAST = 6883;

const ARMOR = 48508;
const PAGE = 48521;
const BEANS = 48522;
const OIL = 48523;
const SUGAR = 48524;
const PIRATES = 48526;
const BILL = 48527;
const TEJA = 48528;

// Slot 304 20-30. Every quest but the disguise is a named drop on this one map;
// 6875 and 6880 read three and ten map objects.
// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Granite Cove: already complete (quest " + LAST + ")");
if (!bot.quest(LAST).done()) {
  if (!bot.quest(6873).done()) bot.questPlan(6873, {
    "48508": [
      { farm: { item: ARMOR, monster: "Blacksea Pirate", map: COVE, source: "temp", pickup: ARMOR } },
    ],
  });

  if (!bot.quest(6874).done()) bot.questPlan(6874,
    {
      "48509": [{ gather: { id: 6433, map: COVE } }],
    },
    { choice: 0 }
  );

  // Read live: 6434 grants 48510, 6435 grants 48511 and 6436 grants 48512, so
  // the pairing runs one place round from the row order.
  if (!bot.quest(6875).done()) bot.questPlan(6875, {
    "48510": [{ gather: { id: 6434, map: COVE } }],
    "48511": [{ gather: { id: 6435, map: COVE } }],
    "48512": [{ gather: { id: 6436, map: COVE } }],
  });

  if (!bot.quest(6876).done()) bot.questPlan(6876, {
    "48521": [
      { farm: { item: PAGE, monster: "Jungle Treeant", map: COVE, source: "temp", pickup: PAGE } },
    ],
  });

  if (!bot.quest(6877).done()) bot.questPlan(6877, {
    "48522": [
      { farm: { item: BEANS, monster: "Island Monkey", map: COVE, source: "temp", pickup: BEANS } },
    ],
  });

  if (!bot.quest(6878).done()) bot.questPlan(6878, {
    "48523": [
      { farm: { item: OIL, monster: "Jungle Treeant", map: COVE, source: "temp", pickup: OIL } },
    ],
  });

  if (!bot.quest(6879).done()) bot.questPlan(6879, {
    "48524": [
      { farm: { item: SUGAR, monster: "Blacksea Pirate", map: COVE, source: "temp", pickup: SUGAR } },
    ],
  });

  if (!bot.quest(6880).done()) bot.questPlan(6880, {
    "48525": [{ gather: { id: 6438, qty: 10, map: COVE } }],
  });

  if (!bot.quest(6881).done()) bot.questPlan(6881, {
    "48526": [
      { farm: { item: PIRATES, monster: "Tattersail Pirate", map: COVE, source: "temp", pickup: PIRATES } },
    ],
  });

  if (!bot.quest(6882).done()) bot.questPlan(6882, {
    "48527": [{ farm: { item: BILL, monster: "Blacktooth Bill", map: COVE, source: "temp", pickup: BILL } }],
  });

  if (!bot.quest(6883).done()) bot.questPlan(6883, {
    "48528": [
      { farm: { item: TEJA, monster: "Pirate Queen Teja", map: COVE, source: "temp", pickup: TEJA } },
    ],
  });

  bot.notify("Granite Cove: Teja down");
}
