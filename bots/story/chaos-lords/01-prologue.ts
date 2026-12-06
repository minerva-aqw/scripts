/// name: Chaos Saga - Prologue
/// desc: Complete the Prologue chapter that opens the Chaos Saga.

const LAST = 6219;

if (!bot.quest(LAST).done()) {
  bot.questPlan(183, {
    "869": [{ farm: { item: 869, monster: "Skeletal Fire Mage", map: "battleundera", source: "temp" } }],
  });
  bot.questPlan(176, {
    "828": [{ farm: { item: 828, monster: "Skeletal Soldier", map: "swordhavenundead", source: "temp" } }],
  });
  bot.questPlan(177, {
    "829": [{ farm: { item: 829, monster: "Skeletal Ice Mage", map: "swordhavenundead", source: "temp" } }],
  });
  bot.questPlan(178, {
    "830": [{ farm: { item: 830, monster: "Undead Giant", map: "swordhavenundead", source: "temp" } }],
  });
  bot.questPlan(179, {
    "831": [{ gather: { id: 38, map: "castleundead" } }],
  });
  bot.questPlan(180, {
    "832": [{ farm: { item: 832, monster: "Skeletal Viking", map: "castleundead", source: "temp" } }],
  });
  bot.travel("castleundead", "King2", "Center");
  bot.travel("shadowfall");
  bot.questPlan(195, {});
  bot.questPlan(196, {
    "900": [{ farm: { item: 900, monster: "Chaorrupted Armor", map: "chaoscrypt", source: "temp" } }],
  });
  // Unlife Insurance. Once it is done the slot has already moved past it, so
  // re-running the accept and the prison click only burns their timeouts.
  if (!bot.quest(6216).done()) {
    bot.quest(6216).accept();
    bot.travel("prison");
    bot.gatherState(39, "prison", 5, 6216);
    bot.buyItemState(1559, 42993);
    bot.questPlan(6216, {});
  }
  bot.questPlan(6217, {
    "42994": [{ gather: { id: 5662, map: "chaoscrypt" } }],
  });
  bot.questPlan(6218, {
    "901": [{ farm: { item: 901, monster: "Chaorrupted Knight", map: "chaoscrypt", source: "temp" } }],
  });
  bot.questPlan(6219, {
    "42996": [{ farm: { item: 42996, monster: "Chaorrupted Bear", map: "forestchaos", source: "temp" } }],
    "42995": [{ farm: { item: 42995, monster: "Chaorrupted Wolf", map: "forestchaos", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Prologue complete");
} else {
  bot.notify("Chaos Saga - Prologue already complete");
}
