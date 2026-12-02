/// name: Kathool Adept - Kathool Acolyte
/// desc: The one accept armor that is a drop instead of a merge: Kathool himself in deepchaos.

const ARMOR = 78276;
const MAP = "deepchaos";

function held(): boolean {
  return (bot.itemState(ARMOR) as { presence: string }).presence === "present";
}

if (held()) {
  bot.notify("Kathool Adept: Kathool Acolyte already held");
} else {
  // A solo boss: the default 180s fight ceiling is not enough for the gear-less
  // attempt, and the drop is not a fast one, so the progress window is off.
  bot.farm({ item: ARMOR, monster: "Kathool", map: MAP, timeout: 900, noProgressTimeout: 0 });
  if (!held()) stopRun("kathool adept: Kathool Acolyte did not drop from Kathool in " + MAP);
  bot.notify("Kathool Adept: Kathool Acolyte in the bag");
}
