/// name: Indulgence
/// desc: Turn Circles of Fate (7978) in for Indulgence: 25 Souls of Limbo and one essence each of Luxuria, Gluttony and Avarice a turn-in, from the Seven Circles.

const QUEST = 7978;
const INDULGENCE = 59992;
// Quest 8745 Avarice wants fifty of these.
const WANT = 50;
const CHOICE = 0;

const CIRCLES = "sevencircles";
const LIMBO = 59991;
const LUXURIA = 59934;
const GLUTTONY = 59989;
const AVARICE = 59990;

const CIRCLES_ROUTE =
  "run bots/farm/01-seven-circles-war-gold-exp.ts first, it walks the sevencircles chain this quest sits behind";

if (heldQty(INDULGENCE) >= WANT) {
  bot.notify("Indulgence x" + WANT + " already held");
} else {
  if (!bot.quest(QUEST).available()) stopRun("indulgence: quest " + QUEST + " is not open — " + CIRCLES_ROUTE);

  // One leg a requirement: the souls come off the Limbo Guard and each essence
  // off its own boss, three rooms apart in the same map.
  farmQuestMaterial(QUEST, INDULGENCE, WANT, CHOICE, [
    { monster: "Limbo Guard", map: CIRCLES, cell: "r2", count: 25, item: LIMBO },
    { monster: "Luxuria", map: CIRCLES, cell: "r4", count: 1, item: LUXURIA },
    { monster: "Gluttony", map: CIRCLES, cell: "r6", count: 1, item: GLUTTONY },
    { monster: "Avarice", map: CIRCLES, cell: "r8", count: 1, item: AVARICE },
  ]);

  bot.notify("Indulgence: " + heldQty(INDULGENCE) + "/" + WANT + " held");
}
