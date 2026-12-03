/// name: Dragon of Time - prerequisites
/// desc: The two gates the class sits behind: level 75 and Loremaster rank 4 for the librarium shop.

const CLASS = 56722;
const LEVEL = 75;
const LORE = 4;

if ((bot.itemState(CLASS) as { presence: string }).presence === "present") {
  bot.notify("Dragon of Time already owned");
} else {
  // The chain's levels climb 31-40-60-65-70-75 and 7724 Hero's Heartbeat is the
  // class quest, so the top of it is the one gate worth stopping on.
  requireLevel("dragon of time", LEVEL);

  // librarium shop 651 sells Myths of Lore, 7716 Acquiring Ancient Secrets'
  // turn-in, and the reference script raises Loremaster to 4 before it buys.
  requireRank("dragon of time", "Loremaster", LORE);

  bot.notify("Dragon of Time: level 75 and Loremaster 4 are in place");
}
