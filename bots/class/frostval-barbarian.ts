/// name: Frostval Barbarian
/// desc: The Frostvale class: six pieces into one quest, and the Crypto Token daily that gates the Infernal Ice Heart.

const CLASS = 46249;
const QUEST = 6649;
// "Unleash the Frostvale Barbarian" pays the class first, then the five
// cosmetics, so the class is row 0 of its choose-one group.
const CLASS_ROW = 0;

// What the quest eats, each one its own errand.
const SWORD = 15296; // straight off shop 520
const HELM = 32669; // quest 2570
const FUR = 46605; // quest 1513
const HOLLY = 46606; // quest 6132
const KEY = 46607; // quest 3971
const HEART = 46608; // the curio merge: five Frozen Orbs and five Crypto Tokens

// The Crypto Token daily: one a day, so this is a five-day gate.
const TOKEN = 42657;
const TOKEN_QUEST = 6187;
const TOKEN_WANT = 5;
const METAL_ORE = 42658;
// The ore is mined in boxes; curio is only where the token is spent.
const TOKEN_MAP = "boxes";
const TOKEN_CELL = "Closet";
const TOKEN_PAD = "Center";
const SNEVIL = "Sneevil";

const HELM_QUEST = 2570;
// Mana for the Magi pays a Sub-Zero Axe, a Reindeer Shag, then the helm.
const HELM_ROW = 2;
const SLIME = 15406;

const FUR_QUEST = 1513;
const WENDIGO = 10375;

const HOLLY_QUEST = 6132;
const ELEMENTAL_ICE = 42316;
const FROSTVALE_HOLLY = 42317;
const HOLLY_MAP_ITEM = 5557;
const HOLLY_MAP = "coldwindvalley";

const KEY_QUEST = 3971;
const KAROK_DEFEATED = 27373;

const ORB = "Frozen Orb";
const WARGOTH = "Wargoth the Frozen";
const ORB_MAP = "frostvalfuture";
const ORB_WANT = 5;
const HEART_SHOP = 1539;
const HEART_SHOP_MAP = "curio";
const SWORD_SHOP = 520;
const SWORD_SHOP_MAP = "frostdeep";

// The two chain rungs the errands sit on: Karok in the Northstar chapter, and
// Holly and Ice in the Frostvale story.
const GLACERA_SLOT = 187;
const GLACERA_RUNG = 23;
const FROSTVALE_SLOT = 258;
const FROSTVALE_RUNG = 11;

function count(id: number): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

// Owned is bag or bank: every piece here is a quest requirement, and a banked
// one still opens it.
function owns(idOrName: number | string): boolean {
  const record = bot.itemState(idOrName) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

function one(req: number, steps: PlanStep[]): QuestPlanHandlers {
  const handlers: QuestPlanHandlers = {};
  handlers[String(req)] = steps;
  return handlers;
}

if (owns(CLASS)) {
  bot.notify("Frostval Barbarian: already in the bag");
} else {
  const glacera = bot.questValue(GLACERA_SLOT) as number;
  if (!(glacera >= GLACERA_RUNG)) {
    stopRun(
      "Frostval Barbarian: the Glaceran Key wants the Northstar chapter done (slot " +
        GLACERA_SLOT +
        " is rung " +
        glacera +
        ", the key is rung " +
        GLACERA_RUNG +
        ") — run bots/story/glacera/04-northstar.ts first"
    );
  }
  const frostvale = bot.questValue(FROSTVALE_SLOT) as number;
  if (!(frostvale >= FROSTVALE_RUNG)) {
    stopRun(
      "Frostval Barbarian: Icy Holly is the Frostvale story at rung " +
        FROSTVALE_RUNG +
        " and slot " +
        FROSTVALE_SLOT +
        " is rung " +
        frostvale +
        " — the Frostvale story has to be done up to Holly and Ice"
    );
  }

  // The Heart is five Frozen Orbs and five Crypto Tokens, and the token is a
  // daily: without it there is nothing to farm today, so the count is named and
  // the run ends instead of killing one Sneevil and stopping without a word.
  if (!owns(HEART) && count(TOKEN) < TOKEN_WANT) {
    bot.questPlan(
      TOKEN_QUEST,
      one(METAL_ORE, [
        {
          farm: {
            item: METAL_ORE,
            monster: SNEVIL,
            map: TOKEN_MAP,
            cell: TOKEN_CELL,
            pad: TOKEN_PAD,
            source: "temp",
          },
        },
      ]),
      { choice: 0 }
    );
    const tokens = count(TOKEN);
    if (tokens < TOKEN_WANT) {
      stopRun(
        "Frostval Barbarian: " +
          tokens +
          "/" +
          TOKEN_WANT +
          " Crypto Tokens and the daily pays one a day — run this again tomorrow"
      );
    }
  }

  // The sword is a shop row, no farming at all.
  if (!owns(SWORD)) {
    bot.travel(SWORD_SHOP_MAP);
    const trade = bot.buyItemState(SWORD_SHOP, SWORD, 1) as { ok: boolean; status: string };
    if (!trade.ok || !owns(SWORD)) {
      stopRun("Frostval Barbarian: shop " + SWORD_SHOP + " in " + SWORD_SHOP_MAP + " would not sell the Sword Of Hope (" + trade.status + ")");
    }
  }

  // Sassafras' War Helm: six dried slimes off the newbie Slime.
  if (!owns(HELM)) {
    bot.questPlan(
      HELM_QUEST,
      one(SLIME, [{ farm: { item: SLIME, monster: "Slime", map: "newbie", source: "temp" } }]),
      { choice: HELM_ROW }
    );
    if (!owns(HELM)) stopRun("Frostval Barbarian: quest " + HELM_QUEST + " turned in without the helm in row " + HELM_ROW);
  }

  // Fur Tuft: the Wendigo in alpine, one kill and one hand-in.
  if (!owns(FUR)) {
    bot.questPlan(
      FUR_QUEST,
      one(WENDIGO, [{ farm: { item: WENDIGO, monster: "Wendigo", map: "alpine", source: "temp", timeout: 900 } }]),
      { choice: 0 }
    );
    if (!owns(FUR)) stopRun("Frostval Barbarian: quest " + FUR_QUEST + " turned in without a Fur Tuft");
  }

  // Icy Holly: five Elemental Ice off the Snow Golem and eight map items in the
  // same valley — the map item is clicked, not farmed, so it is its own step.
  if (!owns(HOLLY)) {
    bot.questPlan(
      HOLLY_QUEST,
      {
        [String(ELEMENTAL_ICE)]: [{ farm: { item: ELEMENTAL_ICE, monster: "Snow Golem", map: HOLLY_MAP, source: "temp" } }],
        [String(FROSTVALE_HOLLY)]: [{ gather: { id: HOLLY_MAP_ITEM, map: HOLLY_MAP } }],
      },
      { choice: 0 }
    );
    if (!owns(HOLLY)) stopRun("Frostval Barbarian: quest " + HOLLY_QUEST + " turned in without the Icy Holly");
  }

  // Glaceran Key: Karok the Fallen in northstar, one kill.
  if (!owns(KEY)) {
    bot.questPlan(
      KEY_QUEST,
      one(KAROK_DEFEATED, [
        { farm: { item: KAROK_DEFEATED, monster: "Karok The Fallen", map: "northstar", source: "temp", timeout: 1800 } },
      ]),
      { choice: 0 }
    );
    if (!owns(KEY)) stopRun("Frostval Barbarian: quest " + KEY_QUEST + " turned in without the Glaceran Key");
  }

  // Infernal Ice Heart: five frozen orbs off Wargoth the Frozen, then the curio
  // merge. The orb is asked for by name: no quest or shop row carries its id.
  if (!owns(HEART)) {
    bot.farm({
      itemName: ORB,
      qty: ORB_WANT,
      monster: WARGOTH,
      map: ORB_MAP,
      timeout: 1800,
      noProgressTimeout: 0,
    });
    if (count(TOKEN) < TOKEN_WANT) {
      stopRun(
        "Frostval Barbarian: the Heart merges with " +
          TOKEN_WANT +
          " Crypto Tokens and this character holds " +
          count(TOKEN) +
          " — the daily pays one a day"
      );
    }
    bot.travel(HEART_SHOP_MAP);
    const merge = bot.buyItemState(HEART_SHOP, HEART, 1) as { ok: boolean; status: string };
    if (!merge.ok || !owns(HEART)) {
      stopRun(
        "Frostval Barbarian: shop " + HEART_SHOP + " in " + HEART_SHOP_MAP + " would not merge the Infernal Ice Heart (" + merge.status + ")"
      );
    }
  }

  // One quest, six permanent pieces: the plan only has to hand it in.
  bot.questPlan(QUEST, {}, { choice: CLASS_ROW });
  if (!owns(CLASS)) stopRun("Frostval Barbarian: quest " + QUEST + " turned in without the class");
  bot.notify("Frostval Barbarian: the class is in the bag");
}
