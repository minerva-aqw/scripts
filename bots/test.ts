/// name: Soak test
/// desc: Run the boss-blocker and multi-requirement quest legs of the live soak.

bot.notify("soak: travelling to escherion");
bot.travel("escherion", "Boss", "Left");

bot.notify("soak: killing Escherion");
bot.kill({
  monster: "Escherion",
  blockers: ["Staff"],
  count: 1,
});

const hitJob = bot.quest(92);
if (!hitJob.done()) {
  if (!hitJob.active()) hitJob.accept();

  bot.travel("greenguardwest");
  let cell = findMonsterCell("Breken the Vile", "greenguardwest");
  bot.farm({
    item: 42649,
    monster: "Breken the Vile",
    map: "greenguardwest",
    cell,
    source: "temp",
  });

  cell = findMonsterCell("Ogug Stoneaxe", "greenguardwest");
  bot.farm({
    item: 42650,
    monster: "Ogug Stoneaxe",
    map: "greenguardwest",
    cell,
    source: "temp",
  });

  hitJob.turnIn();
}

bot.notify("soak: boss and Hit Job done");
