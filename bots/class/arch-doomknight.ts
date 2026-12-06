/// name: Arch DoomKnight
/// desc: Quest 6798 once more for the Arch DoomKnight class itself: fills the seven requirements and turns in on the first reward row. Run bots/items/arch-doomknight-helm.ts first; each 6798 reward costs its own run of the list.

const CLASS = 47836;
const UNDERB = "battleunderb";
const ENERGY = 11285;

if (heldQty(CLASS) > 0) {
  bot.notify("Arch DoomKnight already held");
} else {
  if (!bot.quest(6798).done()) {
    stopRun("arch doomknight: quest 6798 is not done; run bots/items/arch-doomknight-helm.ts first");
  }

  // The same seven fills as the helm file. The class is the first reward row;
  // the helm file takes the third, which is why this is a second run.
  bot.questPlan(
    6798,
    {
      "8543": [{ farm: { item: 8543, monster: "Skeletal Fire Mage", map: "shadowfallwar" } }],
      "11285": [{ farm: { item: ENERGY, monster: "*", map: UNDERB, noProgressTimeout: 0 } }],
      "30618": [
        { farm: { item: 30618, monster: "Ultra Vordred", map: "epicvordred", timeout: 1800 } },
      ],
      "30628": [
        { farm: { item: 30628, monster: "ULTRA Sepulchure", map: "sepulchurebattle", timeout: 1800 } },
      ],
      "38357": [{ farm: { item: 38357, monster: "Dark Sepulchure", map: "sepulchure", timeout: 900 } }],
      "47833": [{ farm: { item: 47833, monster: "Reaper", map: "thevoid", timeout: 900 } }],
      "47834": [
        { farm: { item: 47834, monster: "Desolich", map: "desolich", timeout: 900 } },
      ],
    },
    { choice: 0 }
  );

  if (heldQty(CLASS) < 1) stopRun("arch doomknight: 6798 turned in without the class in the bag");
  bot.notify("Arch DoomKnight obtained");
}
