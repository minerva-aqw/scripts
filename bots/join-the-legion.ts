/// name: Join the Legion
/// desc: Buy the Undead Warrior, walk the five initiation quests and buy the Undead Champion that makes the character Legion.

const SLOT = 31;
const LAST = 5;

const UNDERWORLD = "underworld";
const ARMOR_SHOP = 215;
const CHAMPION_SHOP = 216;

// Quest 792 "Player vs Power" takes 200 Combat Trophies, which no kill loop
// grants: a trophy is the Bludrut Brawl's reward for a won round.
// `bots/farm/combat-thropy.ts` farms them.
const TROPHY = 4889;
const TROPHIES = 200;

// The reference script asks whether to sell the Undead Warrior back once the
// Champion is owned, because that refunds the ACs it was bought with. A script
// cannot ask, so this file answers yes, the reference's own default; set it to
// false to keep the armor. The sale is part of the joining run, so a finished
// chain is left alone by a re-run.
const SELL_BACK = true;

function chainQuest(value: number, quest: number, handlers: QuestPlanHandlers): void {
  if ((bot.questValue(SLOT) as number) >= value) return;
  bot.questPlan(quest, handlers);
}

// The requirement items and the drops share an id only where the data says the
// item sits in the backpack. 5547 (Ravaged Champion Soul, 80 of them) and 4889
// are real items, so their handlers count the bag, not the temp inventory.
const INITIATION: QuestPlanHandlers = {
  "5541": [{ farm: { item: 5541, monster: "Black Knight", map: "greenguardwest", source: "temp" } }],
};
const SOLDIERS: QuestPlanHandlers = {
  "5542": [{ farm: { item: 5542, monster: "Skeletal Soldier", map: "swordhavenundead", source: "temp" } }],
  "5544": [{ farm: { item: 5544, monster: "Chaos Drow", map: "dwarfhold", source: "temp" } }],
  "5545": [{ farm: { item: 5545, monster: "Fishman Soldier", map: "pirates", source: "temp" } }],
  "5546": [{ farm: { item: 5546, monster: "Dwakel Soldier", map: "willowcreek", source: "temp" } }],
};
const CHAMPIONS: QuestPlanHandlers = {
  "5547": [{ farm: { item: 5547, monster: "Undead Champion", map: "battleunderb" } }],
};
const KINGS_GUARD: QuestPlanHandlers = {
  "5548": [{ farm: { item: 5548, monster: "King Alteon's Knight", map: "prison", source: "temp" } }],
};

// The Undead Warrior is the entry fee and the armor quest 792 is accepted in;
// it is also the piece Skua offers to sell back for the AC refund, which this
// keeps. A shop answers only in its own map.
function buyWarrior(): void {
  bot.travel(UNDERWORLD);
  const trade = bot.buyItemState(ARMOR_SHOP, "Undead Warrior", 1) as {
    status: string;
    moved: number;
  };
  if (trade.moved < 1) {
    stopRun("join the legion: shop " + ARMOR_SHOP + " answered " + trade.status + " for the Undead Warrior");
  }
}

// Buying it is what makes the character Legion. A resume that already bought it
// reads `gated` (the shop will not sell a second copy), so that answer is the
// owned case, not a failure.
function buyChampion(): void {
  bot.travel(UNDERWORLD);
  const trade = bot.buyItemState(CHAMPION_SHOP, "Undead Champion", 1) as {
    status: string;
    moved: number;
  };
  if (trade.moved < 1 && trade.status !== "gated") {
    stopRun("join the legion: shop " + CHAMPION_SHOP + " answered " + trade.status + " for the Undead Champion");
  }
}

function sellWarriorBack(): void {
  const trade = bot.sellItemState("Undead Warrior", 1) as { status: string; moved: number };
  if (trade.moved < 1) {
    stopRun("join the legion: the Undead Warrior sale answered " + trade.status);
  }
}

if ((bot.questValue(SLOT) as number) >= LAST) {
  bot.notify("Join the Legion: the chain is already done, nothing bought");
} else {
  if ((bot.questValue(SLOT) as number) < 4) {
    const held = (bot.itemState(TROPHY) as { qty: number }).qty;
    if (held < TROPHIES) {
      stopRun(
        "join the legion: quest 792 wants " + TROPHIES + " Combat Trophies and this character holds " +
          held + "; run bots/farm/combat-thropy.ts first",
      );
    }
    buyWarrior();
  }

  chainQuest(1, 789, INITIATION);
  chainQuest(2, 790, SOLDIERS);
  chainQuest(3, 791, CHAMPIONS);
  chainQuest(4, 792, {});
  chainQuest(5, 793, KINGS_GUARD);

  buyChampion();
  if (SELL_BACK) sellWarriorBack();
  bot.notify("Join the Legion: Hail Dage");
}
