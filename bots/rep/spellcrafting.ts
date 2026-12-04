/// name: SpellCrafting reputation
/// desc: Farm SpellCrafting reputation to rank 10 with the ink scroll quests.

const FACTION = "SpellCrafting";
const TARGET = 10;
const EMBER_TARGET = 4;

const TOWN = "dragonrune";
const SHOP = 549;
const BATCH = 50;

const QUILL = 15973;
const PARCHMENT = 15974;
const EMBER = 13280;
const HALLOW = 13285;

const INTRO = 2260;
const EMBER_QUEST = 2299;
const HALLOW_QUEST = 2322;

// One shop batch in Skua: 10 quills buy 50 Ember Ink, 10 parchments 50 Hallow.
const QUILL_QTY = 10;
const PARCHMENT_QTY = 10;

type Trade = {
  ok: boolean;
  status: string;
  limit: number | null;
  before: number;
  after: number;
};

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function rankNow(): number {
  const faction = bot.rep(FACTION) as { found: boolean; rank: number };
  return faction.found ? faction.rank : 0;
}

function count(id: number): number {
  return (bot.itemState(id) as { qty: number }).qty;
}

function repKey(): string {
  const faction = bot.rep(FACTION) as { found: boolean; rank: number; rep: number };
  return faction.found ? faction.rank + ":" + faction.rep : "0:0";
}

function stockInk(ink: number, name: string): void {
  bot.travel(TOWN);
  let trade = bot.buyItemState(SHOP, ink, BATCH) as Trade;
  if (!trade.ok && typeof trade.limit === "number" && trade.limit > 0 && trade.limit !== BATCH) {
    trade = bot.buyItemState(SHOP, ink, trade.limit) as Trade;
  }
  if (!trade.ok || trade.after <= trade.before) {
    throw new Error(
      "spellcrafting: " + name + " at shop " + SHOP + " in " + TOWN + ": " + trade.status +
        " (bag " + trade.before + "->" + trade.after + ", limit " + trade.limit + ")"
    );
  }
}

let rank = rankNow();

function refresh(): void {
  const next = rankNow();
  if (next !== rank) {
    rank = next;
    bot.notify("SpellCrafting: rank " + rank + "/" + TARGET);
  }
}

// Ten turn-ins with the same rank and rep means the quest pays no reputation;
// stop instead of farming materials around a loop that cannot advance.
let lastKey = "";
let stale = 0;

function turnIn(quest: number): void {
  bot.questPlan(quest, {}, { choice: 0 });
  const key = repKey();
  if (key === lastKey) {
    stale += 1;
    if (stale >= 10) {
      throw new Error(
        "spellcrafting: " + stale + " turn-ins of quest " + quest + " paid no reputation at " + key
      );
    }
  } else {
    stale = 0;
    lastKey = key;
  }
}

if (rank >= TARGET) {
  bot.notify("SpellCrafting is already rank " + rank);
} else {
  if (rank === 0) {
    bot.questPlan(
      INTRO,
      {
        "18872": [{ gather: { id: 1920, map: TOWN } }],
        "18871": [
          { farm: { item: 18871, monster: "Skeletal Warrior", map: "castleundead", source: "temp" } },
        ],
      },
      { choice: 0 }
    );
  }

  while (rank < EMBER_TARGET) {
    if (count(EMBER) === 0) {
      bot.farm({
        item: QUILL,
        qty: QUILL_QTY,
        monster: "Slugfit",
        map: "mobius",
        cell: "Slugfit",
        pad: "Bottom",
      });
      stockInk(EMBER, "Ember Ink");
    }
    turnIn(EMBER_QUEST);
    refresh();
  }

  while (rank < TARGET) {
    if (count(HALLOW) === 0) {
      bot.farm({
        item: PARCHMENT,
        qty: PARCHMENT_QTY,
        monster: "Skull Warrior",
        map: "underworld",
      });
      stockInk(HALLOW, "Hallow Ink");
    }
    turnIn(HALLOW_QUEST);
    refresh();
  }
}

bot.notify("SpellCrafting reputation: rank " + rankNow());
