/// name: Valoth's Cannon of Doom
/// desc: Trade four earthstorm chips for the Rainbow Moonstone (7291), turn in 7290 for the Floozer, buy the Broken Cannon and Peanut, and turn in Cannon Restoration (8043).

const MOONSTONE = 52585;
const FLOOZER = 52651;
const BROKEN = 60686;
const PEANUT = 17078;
const CANNON = 60685;
const CANNON_NAME = "Valoth's Cannon of Doom";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function owns(name: string): boolean {
  const record = bot.itemState(name) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

if (owns(CANNON_NAME)) {
  bot.notify("Valoth's Cannon of Doom: already in the bag");
} else {
  if (heldOf(FLOOZER) < 1) {
    if (heldOf(MOONSTONE) < 1) {
      bot.questPlan(
        7291,
        {
          "52584": [{ farm: { item: 52584, monster: "Sapphire Golem", map: "earthstorm" } }],
          "52583": [{ farm: { item: 52583, monster: "Ruby Golem", map: "earthstorm" } }],
          "52582": [{ farm: { item: 52582, monster: "Emerald Golem", map: "earthstorm" } }],
          "52581": [{ farm: { item: 52581, monster: "Diamond Golem", map: "earthstorm" } }],
        },
        { choice: 0 }
      );
      // The moonstone can land on the floor instead of the bag.
      bot.pickupNow(MOONSTONE);
      if (heldOf(MOONSTONE) < 1) {
        stopRun("valoth's cannon: quest 7291 turned in without the Rainbow Moonstone; pick it up off the floor and run again");
      }
    }

    // Two reward rows; the Floozer is the second, named by its own id — a row
    // number is not an id the quest has, and the hand-in would pay row one.
    bot.questPlan(7290, {}, { choice: FLOOZER });
    bot.pickupNow(FLOOZER);
    if (heldOf(FLOOZER) < 1) {
      stopRun("valoth's cannon: quest 7290 turned in without the Floozer; pick it up off the floor and run again");
    }
  }

  if (heldOf(BROKEN) < 1) {
    buyStock(1212, "crashruins", BROKEN, "Valoth's Broken Cannon", 1);
    if (heldOf(BROKEN) < 1) {
      stopRun("valoth's cannon: shop 1212 in crashruins did not hand over Valoth's Broken Cannon");
    }
  }
  if (heldOf(PEANUT) < 1) {
    buyStock(603, "hyperspace", PEANUT, "Peanut", 1);
    if (heldOf(PEANUT) < 1) {
      stopRun("valoth's cannon: shop 603 in hyperspace did not hand over the Peanut");
    }
  }

  // Every requirement is held and unbanked, so the plan has nothing to fill.
  // The cannon can land on the floor instead of the bag.
  bot.questPlan(8043, {}, { choice: 0 });
  bot.pickupNow(CANNON);
  if (!owns(CANNON_NAME)) {
    stopRun("valoth's cannon: quest 8043 turned in without " + CANNON_NAME + "; pick it up off the floor and run again");
  }
  bot.notify("Valoth's Cannon of Doom: in the bag");
}
