/// name: Arcana Invoker - Card 21
/// desc: The World's Voyage (85491): ten Darkon materials x22, merged at 2434 in arcana. Needs the Elegy of Madness saga finished.

const CARD = 85491;
const CARD_NAME = "21 - The World's Voyage";
const NEED = 22;

// Every errand is a repeatable quest paying one material per turn-in, and every
// requirement is a temp item from one screen. The screens come from the
// "Endless Beginning, Final Ends" bot by CCC; the ids from the quest data.
type Errand = { quest: number; reward: number; leg: Leg };
type Leg = { item: number; qty: number; map: string; cell: string; temp: boolean };

const ERRANDS: Errand[] = [
  // Darkon's Receipt sits second in its reward list; the banana leg is a
  // backpack item, not a temp one, and it comes off the Gorillaphant ledge in
  // arcangrove — the only place the reference farms it.
  { quest: 7324, reward: 52927, leg: { item: 52924, qty: 22, map: "arcangrove", cell: "LeftBack", temp: false } },
  { quest: 7780, reward: 57328, leg: { item: 57331, qty: 28, map: "eridani", cell: "r10a", temp: false } },
  { quest: 8001, reward: 60198, leg: { item: 60196, qty: 20, map: "astravia", cell: "r8", temp: true } },
  { quest: 8257, reward: 63032, leg: { item: 63029, qty: 10, map: "astraviacastle", cell: "r3", temp: true } },
  { quest: 8396, reward: 65373, leg: { item: 65370, qty: 10, map: "astraviajudge", cell: "r3", temp: true } },
  { quest: 8531, reward: 68205, leg: { item: 68202, qty: 12, map: "eridanipast", cell: "r2", temp: true } },
  { quest: 8602, reward: 69244, leg: { item: 69243, qty: 8, map: "astraviapast", cell: "r4", temp: true } },
  { quest: 8641, reward: 69754, leg: { item: 69751, qty: 6, map: "firstobservatory", cell: "r7", temp: true } },
  { quest: 8688, reward: 70412, leg: { item: 70409, qty: 7, map: "genesisgarden", cell: "r6", temp: true } },
];

// The errands above want more than one screen each; these are the rest, walked
// in the order the map needs them.
const SECOND_LEG: Record<number, Leg> = {
  7780: { item: 57332, qty: 4, map: "eridani", cell: "r11", temp: false },
  8001: { item: 60197, qty: 5, map: "astravia", cell: "r10", temp: true },
  8257: { item: 63030, qty: 4, map: "astraviacastle", cell: "r6", temp: true },
  8396: { item: 65371, qty: 10, map: "astraviajudge", cell: "r2", temp: true },
  8531: { item: 68204, qty: 12, map: "eridanipast", cell: "r3", temp: true },
  8602: { item: 69240, qty: 1, map: "astraviapast", cell: "r6", temp: true },
  8641: { item: 69752, qty: 12, map: "firstobservatory", cell: "r6", temp: true },
  8688: { item: 70410, qty: 7, map: "genesisgarden", cell: "r9", temp: true },
};

const THIRD_LEG: Record<number, Leg> = {
  8257: { item: 63031, qty: 1, map: "astraviacastle", cell: "r11", temp: true },
  8396: { item: 65372, qty: 1, map: "astraviajudge", cell: "r11", temp: true },
  8531: { item: 68203, qty: 1, map: "eridanipast", cell: "r10", temp: true },
  8602: { item: 69241, qty: 1, map: "astraviapast", cell: "r7", temp: true },
  8641: { item: 69753, qty: 1, map: "firstobservatory", cell: "r10a", temp: true },
  8688: { item: 70411, qty: 7, map: "genesisgarden", cell: "r11", temp: true },
};

const FOURTH_LEG: Record<number, Leg> = {
  8602: { item: 69242, qty: 1, map: "astraviapast", cell: "r8", temp: true },
};

function bag(id: number): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

/// One temp screen: the cell is pinned, so `*` cannot wander into a room the
/// drop does not come from.
function sweep(leg: Leg): void {
  bot.farm({
    item: leg.item,
    qty: leg.qty,
    monster: "*",
    map: leg.map,
    cell: leg.cell,
    source: leg.temp ? "temp" : "inventory",
    noProgressTimeout: 0,
  });
}

/// Hold the errand open, walk its screens, and let the sweep turn it in. The
/// reward count is what ends the loop, so a late turn-in cannot overshoot.
function errand(spec: Errand): void {
  if (bag(spec.reward) >= NEED) return;
  bot.notify("Arcana Invoker: " + CARD_NAME + " material " + spec.reward);
  // `choice` is the reward row's item id, never its index: a row number reads as
  // an id the quest does not have, the server falls back to the first row, and
  // the material this errand exists for never lands.
  bot.quest.register([spec.quest], { choice: spec.reward, interval: 0 });
  let rounds = 0;
  while (bag(spec.reward) < NEED) {
    bot.pickupNow(spec.reward);
    if (bag(spec.reward) >= NEED) break;
    sweep(spec.leg);
    const second = SECOND_LEG[spec.quest];
    if (second) sweep(second);
    const third = THIRD_LEG[spec.quest];
    if (third) sweep(third);
    const fourth = FOURTH_LEG[spec.quest];
    if (fourth) sweep(fourth);
    rounds += 1;
    if (rounds > NEED * 3) {
      bot.quest.unregister([spec.quest]);
      stopRun("arcana invoker: material " + spec.reward + " stuck at " + bag(spec.reward) + "/" + NEED);
    }
  }
  bot.quest.unregister([spec.quest]);
}

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 21 already held");
} else {
  if (!bot.quest(8733).done()) stopRun("arcana invoker: the Elegy of Madness saga is not finished");
  requireLevel("arcana invoker", 80);

  for (const spec of ERRANDS) errand(spec);

  // The last one is not a quest: it is a drop on the saga's own last screen.
  if (bag(70412) < NEED) {
    bot.farm({
      itemName: "Unfinished Musical Score",
      qty: NEED,
      monster: "*",
      map: "theworld",
      cell: "r9",
      timeout: 1800,
      noProgressTimeout: 0,
      notify: "Unfinished Musical Score {held}/{qty}",
    });
  }

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 21 did not merge at 2434");
  bot.notify("Arcana Invoker: card 21 merged");
}
