/// name: Chaos Saga - Wolfwing
/// desc: Complete the Wolfwing chapter of the Chaos Saga.

const LAST = 597;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(494).done()) bot.questPlan(494, {
    "2811": [{ gather: { id: 97, map: "darkoviagrave" } }],
  });
  if (!bot.quest(495).done()) bot.questPlan(495, {
    "2812": [{ farm: { item: 2812, monster: "Skeletal Fire Mage", map: "darkoviagrave", source: "temp" } }],
  });
  if (!bot.quest(496).done()) bot.questPlan(496, {
    "2813": [{ farm: { item: 2813, monster: "Rattlebones", map: "darkoviagrave", source: "temp" } }],
  });
  if (!bot.quest(497).done()) bot.questPlan(497, {
    "2814": [{ farm: { item: 2814, monster: "Albino Bat", map: "darkoviagrave", source: "temp" } }],
  });
  if (!bot.quest(498).done()) bot.questPlan(498, {
    "2815": [{ farm: { item: 2815, monster: "Blightfang", map: "darkoviagrave", source: "temp" } }],
  });
  if (!bot.quest(308).done()) bot.questPlan(308, {
    "1557": [{ farm: { item: 1557, monster: "Wolf", map: "greenguardeast", source: "temp" } }],
  });
  if (!bot.quest(309).done()) bot.questPlan(309, {
    "1558": [{ farm: { item: 1558, monster: "Slime", map: "greenguardwest", source: "temp" } }],
  });
  if (!bot.quest(310).done()) bot.questPlan(310, {
    "1559": [{ farm: { item: 1559, monster: "Frogzard", map: "greenguardwest", source: "temp" } }],
  });
  if (!bot.quest(311).done()) bot.questPlan(311, {
    "1561": [{ farm: { item: 1561, monster: "Spider", map: "greenguardeast", source: "temp" } }],
  });
  if (!bot.quest(515).done()) bot.questPlan(515, {
    "2885": [{ farm: { item: 2885, monster: "Spider", map: "greenguardeast", source: "temp" } }],
    "2886": [{ farm: { item: 2886, monster: "Wolf", map: "greenguardeast", source: "temp" } }],
    "2887": [{ farm: { item: 2887, monster: "Slime", map: "greenguardwest", source: "temp" } }],
    "2888": [{ farm: { item: 2888, monster: "Frogzard", map: "greenguardwest", source: "temp" } }],
    "2889": [{ farm: { item: 2889, monster: "Big Bad Boar", map: "greenguardwest", cell: "West12", source: "temp" } }],
  }, { choice: 0 });
  // 515 pays the axe 514 hands in: settle the floor, then the bank and bag.
  bot.pickupNow(2926);
  bot.ensureItemState(2926, 1);
  if (!bot.quest(514).done()) bot.questPlan(514, {}, { choice: 0 });
  if (!bot.quest(516).done()) bot.questPlan(516, {
    "2890": [{ farm: { item: 2890, monster: "Dire Wolf", map: "darkoviaforest", source: "temp" } }],
  });
  if (!bot.quest(517).done()) bot.questPlan(517, {
    "2891": [{ farm: { item: 2891, monster: "Blood Maggot", map: "darkoviaforest", source: "temp" } }],
    "2892": [{ farm: { item: 2892, monster: "Blood Maggot", map: "darkoviaforest", source: "temp" } }],
    "2893": [{ farm: { item: 2893, monster: "Blood Maggot", map: "darkoviaforest", source: "temp" } }],
  });
  if (!bot.quest(518).done()) bot.questPlan(518, {
    "2894": [{ farm: { item: 2894, monster: "Lich of the Stone", map: "darkoviaforest", source: "temp" } }],
  });
  if (!bot.quest(519).done()) bot.questPlan(519, {
    "2930": [{ farm: { item: 2930, monster: "Blood Maggot", map: "safiria", source: "temp" } }],
  });
  if (!bot.quest(520).done()) bot.questPlan(520, {
    "2931": [{ farm: { item: 2931, monster: "Albino Bat", map: "safiria", source: "temp" } }],
  });
  if (!bot.quest(521).done()) bot.questPlan(521, {
    "2932": [{ farm: { item: 2932, monster: "Chaos Lycan", map: "safiria", source: "temp" } }],
  });
  if (!bot.quest(522).done()) bot.questPlan(522, {
    "2933": [{ farm: { item: 2933, monster: "Twisted Paw", map: "safiria", source: "temp" } }],
  }, { choice: 0 });
  if (!bot.quest(534).done()) bot.questPlan(534, {
    "3746": [{ farm: { item: 3746, monster: "Dire Wolf", map: "lycan", source: "temp" } }],
  });
  if (!bot.quest(535).done()) bot.questPlan(535, {
    "3748": [{ farm: { item: 3748, monster: "Lycan Knight", map: "lycan", source: "temp" } }],
    "3747": [{ farm: { item: 3747, monster: "Lycan", map: "lycan", source: "temp" } }],
  });
  if (!bot.quest(536).done()) bot.questPlan(536, {
    "3749": [{ farm: { item: 3749, monster: "Chaos Vampire Knight", map: "lycan", source: "temp" } }],
  });
  if (!bot.quest(537).done()) bot.questPlan(537, {
    "3750": [{ farm: { item: 3750, monster: "Sanguine", map: "lycan", source: "temp" } }],
  });
  if (!bot.quest(552).done()) bot.questPlan(552, {});
  if (!bot.quest(564).done()) bot.questPlan(564, {
    "4786": [
      { kill: { monster: "Edvard", map: "lycanwar", cell: "Boss" } },
      { gather: { id: 107, map: "chaoscave" } },
    ],
  });
  if (!bot.quest(565).done()) bot.questPlan(565, {
    "4785": [{ farm: { item: 4785, monster: "Werepyre", map: "chaoscave", source: "temp" } }],
  });
  if (!bot.quest(566).done()) bot.questPlan(566, {
    "4787": [{ farm: { item: 4787, monster: "Werepyre", map: "chaoscave", source: "temp" } }],
  });
  if (!bot.quest(567).done()) bot.questPlan(567, {
    "4788": [{ farm: { item: 4788, monster: "DracoWerePyre", map: "chaoscave", source: "temp" } }],
  });
  bot.align("good");
  if (!bot.quest(597).done()) bot.questPlan(597, {});
  bot.notify("Chaos Saga - Wolfwing complete");
} else {
  bot.notify("Chaos Saga - Wolfwing already complete");
}
