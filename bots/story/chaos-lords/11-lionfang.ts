/// name: Chaos Saga - Lionfang
/// desc: Complete the Lionfang chapter of the Chaos Saga.

const LAST = 2814;

if (!bot.quest(LAST).done()) {
  bot.questPlan(2612, {
    "15707": [{ farm: { item: 15707, monster: "Restless Undead", map: "blackhorn", source: "temp" } }],
  });
  bot.questPlan(2613, {
    "15708": [{ gather: { id: 1615, map: "blackhorn" } }],
  });
  bot.questPlan(2614, {
    "15709": [{ farm: { item: 15709, monster: "Tomb Spider", map: "blackhorn", source: "temp" } }],
  });
  bot.questPlan(2615, {
    "15712": [{ gather: { id: 1616, map: "blackhorn" } }],
    "15710": [{ farm: { item: 15710, monster: "Restless Undead", map: "blackhorn", source: "temp" } }],
    "15711": [{ farm: { item: 15711, monster: "Tomb Spider", map: "blackhorn", source: "temp" } }],
  });
  bot.questPlan(2616, {
    "15713": [{ gather: { id: 1617, map: "blackhorn" } }],
  });
  bot.questPlan(2617, {
    "15714": [{ farm: { item: 15714, monster: "Bonefeeder Spider", map: "blackhorn", source: "temp" } }],
  });
  bot.questPlan(2618, {
    "15715": [{ gather: { id: 1618, map: "blackhorn" } }],
  });
  bot.questPlan(2619, {
    "15716": [{ farm: { item: 15716, monster: "Tomb Spider", map: "blackhorn", source: "temp" } }],
  });
  bot.questPlan(2620, {
    "15717": [{ farm: { item: 15717, monster: "Restless Undead", map: "blackhorn", source: "temp" } }],
  });
  bot.questPlan(2621, {
    "15718": [{ gather: { id: 1619, map: "blackhorn" } }],
  });
  bot.questPlan(2622, {
    // Read live: the first item grants the last row, so the pairing runs one
    // place round - 1620 grants 15751, 1621 grants 15752, and so on.
    "15752": [{ gather: { id: 1621, map: "onslaughttower" } }],
    "15753": [{ gather: { id: 1622, map: "onslaughttower" } }],
    "15754": [{ gather: { id: 1623, map: "onslaughttower" } }],
    "15751": [{ gather: { id: 1620, map: "onslaughttower" } }],
  });
  bot.questPlan(2623, {
    "15755": [{ farm: { item: 15755, monster: "Golden Caster", map: "onslaughttower", source: "temp" } }],
  });
  bot.questPlan(2624, {
    "15756": [{ farm: { item: 15756, monster: "Golden Caster", map: "onslaughttower", source: "temp" } }],
  });
  bot.questPlan(2625, {
    "15757": [{ gather: { id: 1624, map: "onslaughttower" } }],
  });
  bot.questPlan(2626, {
    "15758": [{ gather: { id: 1625, map: "onslaughttower" } }],
  });
  bot.questPlan(2627, {
    "15759": [{ gather: { id: 1626, map: "onslaughttower" } }],
  });
  bot.questPlan(2628, {
    "15760": [{ farm: { item: 15760, monster: "Golden Caster", map: "onslaughttower", source: "temp" } }],
  });
  bot.questPlan(2629, {
    "15761": [{ gather: { id: 1627, map: "onslaughttower" } }],
  });
  bot.questPlan(2630, {
    "15762": [{ farm: { item: 15762, monster: "Maximillian Lionfang", map: "onslaughttower", source: "temp" } }],
  });
  bot.questPlan(2666, {
    "15884": [{ farm: { item: 15884, monster: "Chaonslaught Caster", map: "falguard", source: "temp" } }],
  });
  bot.questPlan(2667, {
    "15885": [{ gather: { id: 1628, map: "falguard" } }],
  });
  bot.questPlan(2668, {
    "15886": [{ farm: { item: 15886, monster: "Chaonslaught Warrior", map: "falguard", source: "temp" } }],
    "15887": [{ farm: { item: 15887, monster: "Chaonslaught Cavalry", map: "falguard", source: "temp" } }],
  });
  bot.questPlan(2669, {
    "15888": [{ gather: { id: 1629, map: "falguard" } }],
  });
  bot.questPlan(2670, {
    "15889": [{ farm: { item: 15889, monster: "Chaonslaught Warrior", map: "falguard", source: "temp" } }],
  });
  bot.questPlan(2671, {
    "15890": [{ gather: { id: 1630, map: "falguard" } }],
  });
  bot.questPlan(2672, {
    "15891": [{ gather: { id: 1631, map: "falguard" } }],
  });
  bot.questPlan(2673, {
    "15892": [{ farm: { item: 15892, monster: "Chaonslaught Caster", map: "falguard", source: "temp" } }],
  });
  bot.questPlan(2674, {
    "15893": [{ gather: { id: 1632, map: "falguard" } }],
  });
  bot.questPlan(2675, {
    "15894": [{ farm: { item: 15894, monster: "Primarch", map: "falguard", source: "temp" } }],
  });
  bot.questPlan(2720, {
    "16439": [{ farm: { item: 16439, monster: "Rotting Darkblood", map: "deathpits", source: "temp" } }],
  });
  bot.questPlan(2721, {
    "16440": [{ gather: { id: 1691, map: "deathpits" } }],
  });
  bot.questPlan(2722, {
    "16441": [{ farm: { item: 16441, monster: "Rotting Darkblood", map: "deathpits", source: "temp" } }],
  });
  bot.questPlan(2723, {
    "16442": [{ farm: { item: 16442, monster: "Rotting Darkblood", map: "deathpits", source: "temp" } }],
  });
  bot.questPlan(2724, {
    "16443": [{ farm: { item: 16443, monster: "Ghastly Darkblood", map: "deathpits", source: "temp" } }],
  });
  bot.questPlan(2725, {
    "16444": [{ farm: { item: 16444, monster: "Ghastly Darkblood", map: "deathpits", source: "temp" } }],
  });
  bot.questPlan(2726, {
    "16445": [{ gather: { id: 1692, map: "deathpits" } }],
  });
  bot.questPlan(2727, {
    "16447": [{ farm: { item: 16447, monster: "Rotting Darkblood", map: "deathpits", source: "temp" } }],
  });
  bot.questPlan(2728, {
    "16446": [{ farm: { item: 16446, monster: "Ghastly Darkblood", map: "deathpits", source: "temp" } }],
  });
  bot.questPlan(2729, {
    "16448": [{ farm: { item: 16448, monster: "Sundered Darkblood", map: "deathpits", source: "temp" } }],
  });
  bot.questPlan(2730, {
    "16449": [{ gather: { id: 1693, map: "deathpits" } }],
  });
  bot.questPlan(2731, {
    "16450": [{ farm: { item: 16450, monster: "Sundered Darkblood", map: "deathpits", source: "temp" } }],
    "16451": [{ farm: { item: 16451, monster: "Rotting Darkblood", map: "deathpits", source: "temp" } }],
    "16452": [{ farm: { item: 16452, monster: "Ghastly Darkblood", map: "deathpits", source: "temp" } }],
  });
  bot.questPlan(2732, {
    "16453": [{ gather: { id: 1694, map: "deathpits" } }],
  });
  bot.questPlan(2740, {
    "16454": [{ farm: { item: 16454, monster: "Wrathful Vestis", map: "deathpits", source: "temp" } }],
    "16455": [{ gather: { id: 1695, map: "deathpits" } }],
  });
  bot.questPlan(2792, {
    "16713": [{ gather: { id: 1724, map: "venomvaults" } }],
  });
  bot.questPlan(2793, {
    "16714": [{ farm: { item: 16714, monster: "Chaonslaught Warrior", map: "venomvaults", source: "temp" } }],
  });
  bot.questPlan(2794, {
    "16715": [{ gather: { id: 1725, map: "venomvaults" } }],
  });
  bot.questPlan(2796, {
    "16716": [{ gather: { id: 1726, map: "venomvaults" } }],
  });
  bot.questPlan(2797, {
    "16717": [{ farm: { item: 16717, monster: "Chaonslaught Caster", map: "venomvaults", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(2798, {
    "16718": [{ gather: { id: 1727, map: "venomvaults" } }],
  });
  bot.questPlan(2799, {
    "16719": [{ farm: { item: 16719, monster: "Chaonslaught Caster", map: "venomvaults", source: "temp" } }],
  });
  bot.questPlan(2800, {
    "16720": [{ farm: { item: 16720, monster: "Chaonslaught Warrior", map: "venomvaults", source: "temp" } }],
  });
  bot.questPlan(2801, {
    "16721": [{ farm: { item: 16721, monster: "Chaonslaught Caster", map: "venomvaults", source: "temp" } }],
  });
  bot.questPlan(2802, {
    "16722": [{ gather: { id: 1728, map: "venomvaults" } }],
  });
  bot.questPlan(2803, {
    "16723": [{ farm: { item: 16723, monster: "Chaonslaught Caster", map: "venomvaults", source: "temp" } }],
  });
  bot.questPlan(2804, {
    "16724": [{ farm: { item: 16724, monster: "Manticore", map: "venomvaults", source: "temp" } }],
  });
  bot.questPlan(2805, {
    "16782": [{ gather: { id: 1729, map: "stormtemple" } }],
  });
  bot.questPlan(2806, {
    "16783": [{ farm: { item: 16783, monster: "*", map: "stormtemple", cell: "r1", source: "temp" } }],
  });
  bot.questPlan(2807, {
    "16784": [{ farm: { item: 16784, monster: "Chaonslaught Caster", map: "stormtemple", source: "temp" } }],
  });
  bot.questPlan(2808, {
    "16785": [{ farm: { item: 16785, monster: "Chaonslaught Caster", map: "stormtemple", source: "temp" } }],
  });
  bot.questPlan(2809, {
    "16786": [{ gather: { id: 1730, map: "stormtemple" } }],
  });
  bot.questPlan(2810, {
    "16787": [{ farm: { item: 16787, monster: "Chaonslaught Caster", map: "stormtemple", source: "temp" } }],
  });
  bot.questPlan(2811, {
    "16788": [{ gather: { id: 1731, map: "stormtemple" } }],
  });
  bot.questPlan(2812, {
    "16789": [{ farm: { item: 16789, monster: "Chaonslaught Cavalry", map: "stormtemple", source: "temp" } }],
  });
  bot.questPlan(2813, {
    "16790": [{ gather: { id: 1732, map: "stormtemple" } }],
  });
  bot.questPlan(2814, {
    "16791": [{ farm: { item: 16791, monster: "Chaos Lord Lionfang", map: "stormtemple", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Lionfang complete");
} else {
  bot.notify("Chaos Saga - Lionfang already complete");
}
