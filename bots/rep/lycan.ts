/// name: Lycan reputation
/// desc: Farm the repeatable Sanguine quest until Lycan reputation reaches rank 10.

const QUEST = 537;
const MASK = 3750;
const TARGET = 10;

let rank = bot.rep("Lycan").rank;
if (rank < TARGET && !bot.quest(QUEST).done()) {
  throw new Error(
    "Lycan reputation needs the Wolfwing storyline through quest 537 (Sanguine)"
  );
}

let cell = "";
if (rank < TARGET) {
  bot.travel("lycan");
  cell = findMonsterCell("Sanguine", "lycan");
  bot.cell(cell);
}

while (rank < TARGET) {
  const quest = bot.quest(QUEST);
  if (!quest.active()) quest.accept();

  bot.farm({
    item: MASK,
    monster: "Sanguine",
    map: "lycan",
    cell,
    source: "temp",
  });

  quest.turnIn();
  rank = bot.rep("Lycan").rank;
}

bot.notify("Lycan reputation reached rank " + rank);
