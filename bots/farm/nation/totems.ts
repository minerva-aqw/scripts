/// name: Totem of Nulgath
/// desc: Turn Totem of Nulgath (726) in from 25 Essence of Nulgath and one Taro's Manslayer a totem: Dark Makai and the Taro Blademaster in tercessuinotlim.

const QUEST = 726;
const TOTEM = 5357;
// Quest 8820 Acheron wants sixty of these.
const WANT = 60;
const CHOICE = 0;

const MAP = "tercessuinotlim";
const DARK_MAKAI = "Dark Makai";
const ESSENCE_CELL = "m2";
const ESSENCE = 5356;
const ESSENCE_NEED = 25;

const MAN_SLAYER = 538;
const TARO = "Taro Blademaster";

// The Dark Makai only spawn once Contract With the Abyss is done, and that link
// sits inside the Tercessuinotlim map chain rather than in a file of its own.
const UNLOCK = 9541;
const UNLOCK_ROUTE =
  "quest 9540 (Death's Head Demolished, citadel/Death's Head) then 9541, walked by refs/skua-scripts/Story/Nation/Tercessuinotlim.cs — this tree has no tercessuinotlim story bot yet";

// The member route buys Taro's Manslayer off quest 1111 (Gem of Nulgath plus a
// Dark Makai Rune) and is faster; it also needs the Gem front, so this bot
// hunts the blademaster by hand the way the reference does without the class.
function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function totems(): void {
  let have = heldOf(TOTEM);
  while (!bot.ShouldExit && have < WANT) {
    // The essence goes one turn-in at a time: its stack holds four of these
    // rounds and the count reads live, so a partly filled bag costs no kill.
    bot.farm({
      item: ESSENCE,
      qty: ESSENCE_NEED,
      pickup: [ESSENCE],
      monster: DARK_MAKAI,
      map: MAP,
      cell: ESSENCE_CELL,
      notify: "essence of nulgath {held}/{qty}",
    });

    bot.farm({
      item: MAN_SLAYER,
      qty: 1,
      pickup: [MAN_SLAYER],
      monster: TARO,
      map: MAP,
      timeout: 900,
    });

    bot.questPlan(QUEST, {}, { choice: CHOICE });

    // The essence and the manslayer leave whether the totem lands or not, so a
    // turn-in that grows nothing is a refused or gated hand-in.
    const after = heldOf(TOTEM);
    if (after <= have) {
      stopRun(
        "totems: quest " +
          QUEST +
          " turned in at " +
          after +
          "/" +
          WANT +
          " without a Totem of Nulgath, held essence " +
          heldOf(ESSENCE) +
          "/" +
          ESSENCE_NEED +
          " and manslayer " +
          heldOf(MAN_SLAYER) +
          "/1"
      );
    }
    have = after;
  }
}

if (heldOf(TOTEM) >= WANT) {
  bot.notify("Totem of Nulgath x" + WANT + " already held");
} else {
  if (!bot.quest(UNLOCK).done()) {
    stopRun("totems: quest " + UNLOCK + " is not done — " + UNLOCK_ROUTE);
  }

  totems();
  // A stop the player asked for is a safe place to stop, not a failed count.
  if (!bot.ShouldExit && heldOf(TOTEM) < WANT) {
    stopRun(
      "totems: " +
        heldOf(TOTEM) +
        "/" +
        WANT +
        " after the loop ran out — the essence or the manslayer was not in the bag it read"
    );
  }
  bot.notify("Totem of Nulgath: " + heldOf(TOTEM) + "/" + WANT + " held");
}
