/// name: Penance
/// desc: Merge Penance at shop 1984 in the Seven Circles War: one essence each of Wrath, Violence and Treachery plus 15 Souls of Heresy a Penance.

const SHOP = 1984;
const WAR = "sevencircleswar";
const PENANCE = 60040;
// Quest 8745 Avarice wants fifty of these.
const WANT = 50;
const CHOICE = 0;

const WRATH = 60054;
const VIOLENCE = 60056;
const TREACHERY = 60057;
const SOULS = 60055;

const WRATH_QUEST = 7979;
const WRATH_KILLS = 60042;
const VIOLENCE_QUEST = 7985;
const VIOLENCE_KILLS = 60048;
const TREACHERY_QUEST = 7988;
const TREACHERY_KILLS = 60051;
const SOULS_QUEST = 7983;
const SOULS_KILLS = 60046;

// Souls of Heresy stack to 300 and a Penance spends 15, so a pass buys at most
// twenty before the stack is the ceiling rather than the count.
const SOULS_PER = 15;
const SOULS_MAX_STACK = 300;
const CHUNK = SOULS_MAX_STACK / SOULS_PER;

// Wrath is chain value 11, Heresy 13, Violence 15 and Treachery 18, so the gate
// is the 7988 link: a character at 15 has the first three open and Treachery
// shut, which is what this stop has to say.
const WAR_ROUTE =
  "run bots/farm/01-seven-circles-war-gold-exp.ts first — the sevencircleswar chain has to reach value 18 (Treachery), and it stops short of that on any character walked only to the Violence guards";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function chunk(cap: number): void {
  // A leg a quest, and the kill-count requirement is what caps each leg: one
  // turn-in of twelve guards pays one essence, and four souls.
  farmQuestMaterial(WRATH_QUEST, WRATH, cap, CHOICE, [
    { monster: "*", map: WAR, cell: "Enter", count: 12, item: WRATH_KILLS },
  ]);
  farmQuestMaterial(VIOLENCE_QUEST, VIOLENCE, cap, CHOICE, [
    { monster: "Violence Guard", map: WAR, cell: "r9", count: 12, item: VIOLENCE_KILLS },
  ]);
  farmQuestMaterial(TREACHERY_QUEST, TREACHERY, cap, CHOICE, [
    { monster: "Treachery Guard", map: WAR, cell: "r13", count: 12, item: TREACHERY_KILLS },
  ]);
  farmQuestMaterial(SOULS_QUEST, SOULS, cap * SOULS_PER, CHOICE, [
    { monster: "*", map: WAR, cell: "r7", count: 12, item: SOULS_KILLS },
  ]);

  // A shop answers only in its own map, and the row spends the three essences
  // and the souls whether it lands or not.
  buyStock(SHOP, WAR, PENANCE, "Penance", cap);
}

if (heldOf(PENANCE) >= WANT) {
  bot.notify("Penance x" + WANT + " already held");
} else {
  for (const quest of [WRATH_QUEST, VIOLENCE_QUEST, TREACHERY_QUEST, SOULS_QUEST]) {
    if (bot.quest(quest).available()) continue;
    stopRun("penance: quest " + quest + " is not open — " + WAR_ROUTE);
  }

  while (!bot.ShouldExit && heldOf(PENANCE) < WANT) {
    const before = heldOf(PENANCE);
    chunk(Math.min(WANT - before, CHUNK));

    if (heldOf(PENANCE) <= before) {
      stopRun(
        "penance: shop " +
          SHOP +
          " in " +
          WAR +
          " turned the materials in at " +
          heldOf(PENANCE) +
          "/" +
          WANT +
          " without a Penance"
      );
    }
  }

  bot.notify("Penance: " + heldOf(PENANCE) + "/" + WANT + " held");
}
