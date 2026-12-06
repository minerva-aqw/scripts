/// name: Cryomancer
/// desc: Buy the Cryomancer class (27525) with 84 Glacera Ice Tokens: the two daily turn-ins pay 12 and 18 off one Dark Ice each, so it is a seven-reset run.

const CLASS = 27525;
const NAME = "Cryomancer";
const TOKEN = 27522;
const DARK = 27520;
const DAILY = 3966; // 12 tokens a reset
const LEGEND = 3965; // 18 tokens a reset, members only
const NEED = 84;
const SHOP = 1056;
const SHOP_MAP = "frozenruins";
const FARM_MAP = "frozentower";

// The class can be equipped, sitting in the bag or in the bank; any of the
// three is owned.
function owned(): boolean {
  if ((bot.me() as { class: string }).class === NAME) return true;
  const record = bot.itemState(NAME) as { presence: string; banked: string };
  return record.presence === "present" || record.banked === "present";
}

// Token count in the bag, a banked stack withdrawn: the shop merges out of the
// bag, so "84 somewhere" is not the same as "84 to spend".
function tokens(): number {
  const ready = bot.ensureItemState(TOKEN, NEED) as { item?: { qty: number } };
  return ready.item ? ready.item.qty : 0;
}

// One daily turn-in: one Dark Ice off the Frost Invaders, and the row that pays
// tokens is the choice.
function daily(quest: number): void {
  if (bot.quest(quest).dailyComplete()) return;
  const handlers: QuestPlanHandlers = {};
  handlers[String(DARK)] = [
    { farm: { item: DARK, monster: "Frost Invader", map: FARM_MAP, source: "temp" } },
  ];
  bot.questPlan(quest, handlers, { choice: TOKEN });
}

if (!owned()) {
  daily(DAILY);
  if ((bot.me() as { upgraded: boolean }).upgraded) daily(LEGEND);

  const held = tokens();
  if (held < NEED) {
    bot.notify(
      "Cryomancer: " +
        held +
        "/" +
        NEED +
        " Glacera Ice Tokens; the next turn-in is after the daily reset"
    );
  } else {
    bot.travel(SHOP_MAP);
    const bought = bot.buyItemState(SHOP, CLASS, 1) as { ok: boolean; status: string };
    if (!bought.ok) {
      stopRun("Cryomancer: shop " + SHOP + " refused the class (" + bought.status + ")");
    }
    if (!owned()) {
      stopRun("Cryomancer: the shop answered and the class is not in the inventory");
    }
    bot.notify("Cryomancer: the class is in the bag");
  }
} else {
  bot.notify("Cryomancer: already owned");
}
