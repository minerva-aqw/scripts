/// name: Chaos Saga - Iadoa
/// desc: Complete the Iadoa chapter of the Chaos Saga.

const LAST = 2519;

if (!bot.quest(LAST).done()) {
  // The six notes are not in the order the reference script lists its map ids:
  // each map item grants a fixed requirement of its own, so the pairing was
  // read live, one getMapItem at a time (see the note under this plan). Getting
  // it from the ids' order instead cost the run a 34s timeout per attempt, with
  // the wrong requirement filling and the bound one never moving.
  bot.questPlan(2239, {
    "13232": [{ gather: { id: 1359, map: "thespan" } }],
    "13233": [{ gather: { id: 1362, map: "thespan" } }],
    "13234": [{ gather: { id: 1360, map: "thespan" } }],
    "13235": [{ gather: { id: 1361, map: "thespan" } }],
    "13230": [{ gather: { id: 1363, map: "thespan" } }],
    "13231": [{ gather: { id: 1358, map: "thespan" } }],
  });
  bot.questPlan(2240, {
    "13236": [{ farm: { item: 13236, monster: "Sneak", map: "timelibrary", source: "temp" } }],
    "13237": [{ farm: { item: 13237, monster: "Tog", map: "timelibrary", source: "temp" } }],
    "13238": [{ farm: { item: 13238, monster: "Shadowscythe", map: "timelibrary", source: "temp" } }],
  });
  bot.questPlan(2241, {
    "13240": [{ farm: { item: 13240, monster: "Moglin Ghost", map: "timelibrary", source: "temp" } }],
    "13241": [{ gather: { id: 1365, map: "timelibrary" } }],
    "13239": [{ farm: { item: 13239, monster: "Undead Knight", map: "timelibrary", source: "temp" } }],
  });
  bot.questPlan(2242, {
    "13248": [{ farm: { item: 13248, monster: "Tog", map: "timelibrary", source: "temp" } }],
    "13249": [{ gather: { id: 1366, map: "timelibrary" } }],
    "13242": [{ farm: { item: 13242, monster: "Tog", map: "timelibrary", source: "temp" } }],
  });
  bot.questPlan(2243, {
    "13250": [{ farm: { item: 13250, monster: "Shadowscythe", map: "timelibrary", source: "temp" } }],
    "13251": [{ farm: { item: 13251, monster: "Training Globe", map: "timelibrary", source: "temp" } }],
    "13252": [{ gather: { id: 1367, map: "timelibrary" } }],
  });
  bot.questPlan(2244, {
    "13256": [{ gather: { id: 1368, map: "timelibrary" } }],
    "13253": [{ farm: { item: 13253, monster: "Queen's Recruit", map: "timelibrary", source: "temp" } }],
    "13254": [{ farm: { item: 13254, monster: "Queen's Recruit", map: "timelibrary", source: "temp" } }],
    "13255": [{ farm: { item: 13255, monster: "Queen's Knight", map: "timelibrary", source: "temp" } }],
  });
  bot.questPlan(2253, {
    "13467": [{ farm: { item: 13467, monster: "Ephemerite", map: "timevoid", source: "temp" } }],
  });
  bot.questPlan(2254, {
    "13468": [{ gather: { id: 1438, map: "timevoid" } }],
    "13469": [{ farm: { item: 13469, monster: "Time-Travel Fairy", map: "timevoid", source: "temp" } }],
    "13470": [{ farm: { item: 13470, monster: "Time-Travel Fairy", map: "timevoid", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(2255, {
    "13472": [{ gather: { id: 1439, map: "timevoid" } }],
    "13467": [{ farm: { item: 13467, monster: "Ephemerite", map: "timevoid", source: "temp" } }],
    "13470": [{ farm: { item: 13470, monster: "Time-Travel Fairy", map: "timevoid", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(2256, {
    "13480": [{ farm: { item: 13480, monster: "Time-Travel Fairy", map: "timevoid", source: "temp" } }],
    "13474": [{ farm: { item: 13474, monster: "Void Phoenix", map: "timevoid", source: "temp" } }],
  });
  bot.questPlan(2257, {
    "13475": [{ gather: { id: 1440, map: "timevoid" } }],
    "13476": [{ gather: { id: 1441, map: "timevoid" } }],
    "13477": [{ gather: { id: 1442, map: "timevoid" } }],
    "13478": [{ gather: { id: 1443, map: "timevoid" } }],
  });
  bot.questPlan(2258, {
    "13479": [{ farm: { item: 13479, monster: "Unending Avatar", map: "timevoid", source: "temp" } }],
  });
  bot.questPlan(2376, {
    "13689": [{ gather: { id: 1467, map: "aqlesson" } }],
  });
  bot.questPlan(2377, {
    "13690": [{ farm: { item: 13690, monster: "Ninja", map: "aqlesson", source: "temp" } }],
  });
  bot.questPlan(2378, {
    "13691": [{ gather: { id: 1468, map: "aqlesson" } }],
    "13692": [{ gather: { id: 1469, map: "aqlesson" } }],
  });
  bot.questPlan(2379, {
    "13696": [{ farm: { item: 13696, monster: "Eternite Ore", map: "aqlesson", source: "temp" } }],
    "13693": [{ gather: { id: 1470, map: "aqlesson" } }],
    "13694": [{ gather: { id: 1471, map: "aqlesson" } }],
    "13695": [{ farm: { item: 13695, monster: "Water Elemental", map: "aqlesson", source: "temp" } }],
  });
  bot.questPlan(2380, {
    "13697": [{ farm: { item: 13697, monster: "Ice Elemental", map: "aqlesson", source: "temp" } }],
    "13698": [{ farm: { item: 13698, monster: "Fire Elemental", map: "aqlesson", source: "temp" } }],
    // Read live: 1472 grants 13699 and 1473 grants 13700, the other way round
    // from the ids' order.
    "13699": [{ gather: { id: 1472, map: "aqlesson" } }],
    "13700": [{ gather: { id: 1473, map: "aqlesson" } }],
  });
  bot.questPlan(2381, {
    "13701": [{ farm: { item: 13701, monster: "Void Dragon", map: "aqlesson", source: "temp" } }],
  });
  bot.questPlan(2382, {
    "13703": [{ farm: { item: 13703, monster: "Firezard", map: "aqlesson", source: "temp" } }],
  });
  bot.questPlan(2383, {
    "13704": [{ farm: { item: 13704, monster: "Ice Elemental", map: "aqlesson", source: "temp" } }],
  });
  bot.questPlan(2384, {
    "13705": [{ gather: { id: 1474, map: "thespan" } }],
  });
  bot.questPlan(2385, {
    "13706": [{ farm: { item: 13706, monster: "Akriloth", map: "aqlesson", source: "temp" } }],
  });
  bot.questPlan(2386, {
    "13707": [{ farm: { item: 13707, monster: "Carnax", map: "aqlesson", source: "temp" } }],
  });
  bot.questPlan(2470, {
    "14660": [{ gather: { id: 1549, map: "dflesson" } }],
  });
  bot.questPlan(2471, {
    "14661": [{ farm: { item: 14661, monster: "Fire Elemental", map: "dflesson", source: "temp" } }],
    "14662": [{ farm: { item: 14662, monster: "Fire Elemental", map: "dflesson", source: "temp" } }],
  });
  bot.questPlan(2472, {
    "14664": [{ farm: { item: 14664, monster: "Lava Slime", map: "dflesson", source: "temp" } }],
    "14665": [{ farm: { item: 14665, monster: "Fire Elemental", map: "dflesson", source: "temp" } }],
    "14663": [{ farm: { item: 14663, monster: "Fire Elemental", map: "dflesson", source: "temp" } }],
  });
  bot.questPlan(2473, {
    "14666": [{ farm: { item: 14666, monster: "Tog", map: "dflesson", source: "temp" } }],
    "14667": [{ farm: { item: 14667, monster: "Agitated Orb", map: "dflesson", source: "temp" } }],
    "14668": [{ farm: { item: 14668, monster: "Agitated Orb", map: "dflesson", source: "temp" } }],
  });
  bot.questPlan(2474, {
    "14669": [{ farm: { item: 14669, monster: "Vultragon", map: "dflesson", source: "temp" } }],
  });
  bot.questPlan(2475, {
    "14670": [{ farm: { item: 14670, monster: "Chaos Sp-Eye", map: "dflesson", source: "temp" } }],
  });
  bot.questPlan(2476, {
    "14671": [{ farm: { item: 14671, monster: "Chaorrupted Evil Soldier", map: "dflesson", source: "temp" } }],
  });
  bot.questPlan(2477, {
    "14672": [{ farm: { item: 14672, monster: "Lava Golem", map: "dflesson", source: "temp" } }],
    "14673": [{ farm: { item: 14673, monster: "Fire Elemental", map: "dflesson", source: "temp" } }],
  });
  bot.questPlan(2478, {
    "14674": [{ farm: { item: 14674, monster: "Chaotic Horcboar", map: "dflesson", source: "temp" } }],
    "14675": [{ farm: { item: 14675, monster: "Chaotic Chicken", map: "dflesson", source: "temp" } }],
  });
  bot.questPlan(2479, {
    "14676": [{ farm: { item: 14676, monster: "Fluffy the Dracolich", map: "dflesson", source: "temp" } }],
  });
  bot.questPlan(2504, {
    "15015": [{ gather: { id: 1580, map: "mqlesson" } }],
  }, { choice: 0 });
  bot.questPlan(2505, {
    "15016": [{ farm: { item: 15016, monster: "Asteroid", map: "mqlesson", source: "temp" } }],
  });
  bot.questPlan(2506, {
    "15017": [{ gather: { id: 1581, map: "mqlesson" } }],
  });
  bot.questPlan(2507, {
    "15018": [{ farm: { item: 15018, monster: "MystRaven Student", map: "mqlesson", source: "temp" } }],
  });
  bot.questPlan(2508, {
    "15019": [{ farm: { item: 15019, monster: "Training Globe", map: "mqlesson", source: "temp" } }],
  });
  bot.questPlan(2509, {
    "15020": [{ farm: { item: 15020, monster: "MystRaven Student", map: "mqlesson", source: "temp" } }],
  });
  bot.questPlan(2510, {
    "15021": [{ farm: { item: 15021, monster: "Chaos Shadowscythe", map: "mqlesson", source: "temp" } }],
  });
  bot.questPlan(2511, {
    "15022": [{ farm: { item: 15022, monster: "Chaos Shadowscythe", map: "mqlesson", source: "temp" } }],
    "15023": [{ farm: { item: 15023, monster: "Chaos Shadowscythe", map: "mqlesson", source: "temp" } }],
  });
  bot.questPlan(2512, {
    "15024": [{ farm: { item: 15024, monster: "Dragonoid", map: "mqlesson", source: "temp" } }],
  });
  bot.questPlan(2513, {
    "15165": [{ farm: { item: 15165, monster: "Chaotic Merdrac", map: "deepchaos", source: "temp" } }],
  });
  bot.questPlan(2515, {
    "15166": [{ farm: { item: 15166, monster: "Chaos Angler", map: "deepchaos", source: "temp" } }],
  });
  bot.questPlan(2516, {
    "15169": [{ gather: { id: 1582, map: "deepchaos" } }],
  });
  bot.questPlan(2517, {
    "15167": [{ farm: { item: 15167, monster: "Kathool", map: "deepchaos", source: "temp" } }],
  });
  bot.questPlan(2518, {
    "15168": [{ farm: { item: 15168, monster: "Astral Ephemerite", map: "timespace", source: "temp" } }],
  });
  bot.questPlan(2519, {
    "15170": [{ farm: { item: 15170, monster: "Chaos Lord Iadoa", map: "timespace", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Iadoa complete");
} else {
  bot.notify("Chaos Saga - Iadoa already complete");
}
