/// name: Arcana Invoker - The Class
/// desc: The five Arcana Particle quests 9693-9697 and the class at shop 2436 in arcana. Needs every card merged first.

const SHOP = 2436;
const CLASS = "Arcana Invoker";

// The 21 merged cards, in quest order. Card 0 is the fool's drop and belongs to
// quest 9693's own handler below, so it is not part of this check.
const CARDS: [number, string][] = [
  [85452, "1 - The Magician's Desire"],
  [85453, "2 - The High Priestess' Intuition"],
  [85455, "3 - The Empress' Initiative"],
  [85457, "4 - The Emperor's Authority"],
  [85459, "5 - The Hierophant's Servitude"],
  [85461, "6 - The Lovers' Embrace"],
  [85463, "7 - The Chariot's Triumph"],
  [85465, "8 - Justice's Righteousness"],
  [85467, "9 - The Hermit's Solitude"],
  [85469, "10 - Wheel of Fortune's Destiny"],
  [85471, "11 - Strength's Fortitude"],
  [85473, "12 - The Hanged Man's Discernment"],
  [85475, "13 - Death's Mortality"],
  [85477, "14 - Temperance's Frugality"],
  [85479, "15 - Devilish Temptation"],
  [85481, "16 - The Tower's Upheaval"],
  [85483, "17 - The Star's Hope"],
  [85485, "18 - The Moon's Illusion"],
  [85487, "19 - The Sun's Optimism"],
  [85489, "20 - Judgement's Absolution"],
  [85491, "21 - The World's Voyage"],
];

const FOOL = 85450;

if ((bot.itemState(CLASS) as { presence: string }).presence === "present") {
  bot.notify("Arcana Invoker already owned");
} else {
  if (!bot.quest(9697).done()) {
    // A plan cannot fill a card it has no handler for, so say which cards are
    // still short instead of letting the turn-in fail on the first quest.
    const short: string[] = [];
    for (const card of CARDS) {
      if (heldQty(card[0]) < 1) short.push(card[1]);
    }
    if (short.length > 0) {
      stopRun("arcana invoker: " + short.length + " cards are not merged yet: " + short.join(", "));
    }

    if (!bot.quest(9693).done()) bot.questPlan(9693, {
      [String(FOOL)]: [{ farm: { item: FOOL, monster: "Undead Infantry", map: "oaklore", cell: "r1" } }],
    });
    if (!bot.quest(9694).done()) bot.questPlan(9694, {});
    if (!bot.quest(9695).done()) bot.questPlan(9695, {});
    if (!bot.quest(9696).done()) bot.questPlan(9696, {});
    if (!bot.quest(9697).done()) bot.questPlan(9697, {});
  }

  if (!bot.quest(9697).done()) stopRun("arcana invoker: quest 9697 is not finished, the shop has nothing to sell");

  bot.travel("arcana");
  const bought = bot.buyItemState(SHOP, CLASS, 1) as { ok: boolean; status: string };
  if (!bought.ok) throw new Error("buy " + CLASS + " at shop " + SHOP + " in arcana: " + bought.status);
  bot.notify("Arcana Invoker unlocked");
}
