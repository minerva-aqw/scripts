/// name: Dragonslayer General
/// desc: Unlock the Dragonslayer General class: the Dracolich materials, then the Dragontown shop.

const MAP = "dragontown";
const SHOP = 1286;
const CLASS = 35996;
const DRAGONSLAYER = 582;

// Quest 5294 is the class quest: its record requires the Dragonslayer class at
// rank 10 (302,500 points) and pays one Enchanted Scale per 12 Dracolich kills.
const QUEST = 5294;
const SCALE = 35957;
const CLAW = 35997;
const DRACOLICH = "Tempest Dracolich";
const SCALES = 75;
const CLAWS = 100;
const GOLD = 30000;

function held(id: number): number {
  return (bot.itemState(id) as { qty: number }).qty;
}

function owned(id: number): boolean {
  return (bot.itemState(id) as { presence: string }).presence === "present";
}

if (owned(CLASS) || (bot.me() as { class: string }).class === "Dragonslayer General") {
  bot.notify("Dragonslayer General already owned");
} else {
  if (!owned(DRAGONSLAYER)) {
    stopRun("dragonslayer general: the Dragonslayer class is required; run bots/class/dragonslayer.ts first");
  }
  bot.ensureItemState(DRAGONSLAYER, 1);
  const worn = bot.equip(DRAGONSLAYER) as { status: string };
  if (worn.status !== "equipped" && worn.status !== "already") {
    stopRun("dragonslayer general: could not equip Dragonslayer: " + worn.status);
  }

  // The rank and the gold are guards, not farms: quest 5294 will not accept
  // below rank 10, and the shop row wants its own gold before the long farm.
  const me = bot.me() as { classRank: number; classPoints: number; gold: number };
  if (me.classRank < 10) {
    stopRun(
      "dragonslayer general: quest 5294 needs Dragonslayer rank 10, this character is rank " +
        me.classRank +
        " at " +
        me.classPoints +
        " points"
    );
  }
  if (me.gold < GOLD) {
    stopRun("dragonslayer general: the class costs " + GOLD + " gold, this character has " + me.gold);
  }

  if (held(SCALE) < SCALES) {
    bot.quest.register([QUEST], { choice: 0, interval: 0 });
    bot.farm({
      item: SCALE,
      qty: SCALES,
      monster: DRACOLICH,
      map: MAP,
      cell: "r4",
      pad: "Right",
    });
    bot.quest.unregister([QUEST]);
  }

  if (held(CLAW) < CLAWS) {
    bot.farm({
      item: CLAW,
      qty: CLAWS,
      monster: DRACOLICH,
      map: MAP,
      cell: "r4",
      pad: "Right",
    });
  }

  bot.travel(MAP);
  const bought = bot.buyItemState(SHOP, CLASS, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    throw new Error("Dragonslayer General at shop " + SHOP + " in " + MAP + ": " + bought.status);
  }
  bot.notify("Dragonslayer General unlocked");
}
