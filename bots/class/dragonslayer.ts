/// name: Dragonslayer
/// desc: Unlock the Dragonslayer class: the Lair chain, then Galanoth's shop.

const MAP = "lair";
const SHOP = 38;
const CLASS = 582;

// Quests 165-168 are repeatable and share slot 18 (values 1-4), so the slot
// says which floor is next; each quest's own done() reads the whole chain.
const SLOT = 18;

const CHAIN = [
  { quest: 165, value: 1, medal: 766, monster: "Wyvern" },
  { quest: 166, value: 2, medal: 767, monster: "Bronze Draconian" },
  { quest: 167, value: 3, medal: 768, monster: "Dark Draconian" },
  { quest: 168, value: 4, medal: 769, monster: "Red Dragon" },
];

function owned(): boolean {
  if ((bot.me() as { class: string }).class === "Dragonslayer") return true;
  return (bot.itemState(CLASS) as { presence: string }).presence === "present";
}

if (owned()) {
  bot.notify("Dragonslayer already owned");
} else {
  for (const step of CHAIN) {
    if ((bot.questValue(SLOT) as number) >= step.value) continue;
    bot.questPlan(step.quest, {
      [String(step.medal)]: [
        { farm: { item: step.medal, monster: step.monster, map: MAP, source: "temp" } },
      ],
    });
  }

  bot.travel(MAP);
  const bought = bot.buyItemState(SHOP, CLASS, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    const gold = (bot.me() as { gold: number }).gold;
    throw new Error(
      "Dragonslayer at shop " + SHOP + " in " + MAP + ": " + bought.status + ", gold " + gold
    );
  }
  bot.notify("Dragonslayer unlocked");
}
