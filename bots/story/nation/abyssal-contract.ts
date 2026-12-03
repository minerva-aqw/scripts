/// name: Abyssal Contract
/// desc: The two links that open tercessuinotlim's own quests: Beyond the Portal's Death's Head in citadel, then Contract With the Abyss.

// 9541 has no requirements and pays one Unidentified 13; 9540 pays nothing and
// wants one drop, so only the second link has a reward row to choose.
const PORTAL = 9540;
const CONTRACT = 9541;
const PORTAL_CHOICE = -1;
const CONTRACT_CHOICE = 0;

const BESTED = 82985;
const MAP = "citadel";
const CELL = "m22";
const PAD = "Left";
const DEATH_HEAD = "Death's Head";

const GATE_ROUTE =
  "the Tercessuinotlim NPCs stay shut until Beyond the Portal is done, and the quest needs citadel's m22 open — run bots/story/nation/tercessuinotlim.ts first, its A Little Fiendly Sparring link is the same Death's Head";

// The reference fights Death's Head on a solo class and names the type, not a
// class, so there is no name to port: this fights on what is worn.
if (!bot.quest(CONTRACT).done()) {
  if (!bot.quest(PORTAL).done()) {
    if (!bot.quest(PORTAL).available()) {
      stopRun("abyssal contract: quest " + PORTAL + " is not open — " + GATE_ROUTE);
    }

    bot.questPlan(
      PORTAL,
      {
        [String(BESTED)]: [
          {
            farm: {
              item: BESTED,
              monster: DEATH_HEAD,
              map: MAP,
              cell: CELL,
              pad: PAD,
              source: "temp",
              timeout: 900,
            },
          },
        ],
      },
      { choice: PORTAL_CHOICE }
    );
  }

  // One row, and it is the Unidentified 13.
  bot.questPlan(CONTRACT, {}, { choice: CONTRACT_CHOICE });

  if (!bot.quest(CONTRACT).done()) {
    stopRun(
      "abyssal contract: quest " +
        CONTRACT +
        " did not land — Beyond the Portal " +
        (bot.quest(PORTAL).done() ? "is done" : "is still open") +
        ", so the hand-in itself is the step to re-read"
    );
  }
  bot.notify("Abyssal Contract: tercessuinotlim's quests are open");
} else {
  bot.notify("Abyssal Contract: Contract With the Abyss is already done");
}
