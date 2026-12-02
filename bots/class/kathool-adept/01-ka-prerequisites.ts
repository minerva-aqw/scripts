/// name: Kathool Adept - prerequisites
/// desc: Gates for the class quests: level 80, the Sea Voice chapter, Somnia rank 10 and Fishing rank 10.

const CLASS_ITEM = 104429;
const SAGA_END = 9348;
const SOMNIA = 10;
const FISHING = 10;
const LEVEL = 80;

if ((bot.itemState(CLASS_ITEM) as { presence: string }).presence === "present") {
  bot.notify("Kathool Adept already owned");
} else {
  requireLevel("kathool adept", LEVEL);

  // /callofkathool opens on the Sea Voice chapter, and that is where the class
  // quests are. The accept can still be closed past 9348's own chain value when
  // Shadows of War's ManaCradle has not been run, so its value is named here
  // rather than assumed away.
  if (!bot.quest(SAGA_END).done()) {
    const open = bot.quest(SAGA_END).available();
    stopRun(
      "kathool adept: quest 9348 Dead Sea is not finished, run bots/story/age-of-ruin/09-sea-voice" +
        (open ? "" : " (its accept is closed: finish Age of Ruin through 9339, then ManaCradle 9116-9127)")
    );
  }

  // 10918's own record: Somnia rank 10 on faction 62.
  requireRank("kathool adept", "Somnia", SOMNIA);
  // Johnnyfish (104533) is a Fishing rank 10 stock item at shop 363.
  requireRank("kathool adept", "Fishing", FISHING);

  bot.notify("Kathool Adept: level, Sea Voice, Somnia and Fishing are ready");
}
