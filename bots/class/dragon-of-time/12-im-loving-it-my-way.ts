/// name: Dragon of Time - I'm Loving It My Way
/// desc: Quest 7725: the three horn and wing rows, one Borgar bought in Borgars per turn-in.

const QUEST = 7725;
const SHOP = 1884;
const BORGAR = 54650;

// 7522 Burglinster's Revenge closes the Borgars chapter, which is what puts the
// Borgar on the shop's counter.
const BORGARS_LAST = 7522;

// Reward rows: 0 horns, 1 horns + ponytail, 2 wings + tail.
const EXTRAS: [number, number][] = [
  [0, 56728],
  [1, 56729],
  [2, 56789],
];

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

// A filter() callback cannot suspend, so the rows are walked instead: `owned`
// reads the client's item record.
const short: [number, number][] = [];
for (const extra of EXTRAS) {
  if (!owned(extra[1])) short.push(extra);
}

if (short.length === 0) {
  bot.notify("Dragon of Time: the horns and wings are already held");
} else {
  if (!(bot.quest(BORGARS_LAST).done() as boolean)) {
    stopRun("dragon of time: 7725 needs a Borgar from shop 1884 in borgars, which opens when Burglinster's Revenge 7522 closes the Borgars chapter (no bot covers it yet)");
  }

  for (const extra of short) {
    if (heldQty(BORGAR) < 1) buyStock(SHOP, "borgars", BORGAR, "Borgar", 1);
    // The row is the whole requirement, so the plan only has to turn it in.
    bot.questPlan(QUEST, {}, { choice: extra[0] });
    if (!owned(extra[1])) stopRun("dragon of time: 7725 did not pay row " + extra[0] + " (item " + extra[1] + ")");
  }

  bot.notify("Dragon of Time: horns and wings done");
}
