/// name: Verus DoomKnight - The Class
/// desc: Buy the class from the Termina Temple merge shop once the eight quests are done.

const TEMPLE = "terminatemple";
const SHOP = 2343;
const CLASS = "Verus DoomKnight";

const owned = bot.itemState(CLASS) as { presence: string; qty: number };

if (owned.presence === "present" && owned.qty > 0) {
  bot.notify("Verus DoomKnight already owned");
} else if (!bot.quest(9419).done()) {
  stopRun("verus doomknight: quest 9419 Unleash Doom is not finished, the shop has nothing to sell");
} else {
  // A shop answers only in its own map.
  bot.travel(TEMPLE);
  const bought = bot.buyItemState(SHOP, CLASS, 1) as { ok: boolean; status: string };
  if (!bought.ok) throw new Error("buy " + CLASS + " at shop " + SHOP + ": " + bought.status);
  bot.notify("Verus DoomKnight unlocked");
}
