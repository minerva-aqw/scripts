/// name: Chaos Saga - Vath
/// desc: Complete the Vath chapter of the Chaos Saga.

const LAST = 363;

if (!bot.quest(LAST).done()) {
  bot.questPlan(319, {
    "1592": [{ gather: { id: 56, map: "tavern" } }],
  });
  bot.questPlan(320, {
    "1593": [{ farm: { item: 1593, monster: "Pine Grizzly", map: "pines", source: "temp" } }],
  });
  bot.questPlan(321, {
    "1594": [{ farm: { item: 1594, monster: "Red Shell Turtle", map: "pines", source: "temp" } }],
  });
  bot.questPlan(322, {
    "1595": [{ farm: { item: 1595, monster: "Twistedtooth", map: "pines", source: "temp" } }],
  });
  bot.questPlan(324, {
    "1597": [{ farm: { item: 1597, monster: "Red Shell Turtle", map: "pines", source: "temp" } }],
  });
  bot.questPlan(325, {
    "15952": [{ farm: { item: 15952, monster: "Pine Grizzly", map: "pines", source: "temp" } }],
  });
  bot.questPlan(326, {
    "1599": [{ farm: { item: 1599, monster: "LeatherWing", map: "pines", source: "temp" } }],
  });
  bot.questPlan(327, {
    "1600": [{ farm: { item: 1600, monster: "Pine Troll", map: "pines", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(323, {});
  bot.questPlan(344, {
    "1646": [{ gather: { id: 60, map: "dwarfhold" } }],
  });
  bot.questPlan(331, {
    "1627": [{ farm: { item: 1627, monster: "Ore Balboa", map: "mountainpath", source: "temp" } }],
  });
  bot.questPlan(332, {
    "1628": [{ farm: { item: 1628, monster: "Vultragon", map: "mountainpath", source: "temp" } }],
  });
  bot.questPlan(333, {
    "1629": [{ farm: { item: 1629, monster: "Chaos Drow", map: "dwarfhold", source: "temp" } }],
  });
  bot.questPlan(334, {
    "1630": [{ farm: { item: 1630, monster: "Glow Worm", map: "dwarfhold", source: "temp" } }],
  });
  bot.questPlan(335, {
    "1631": [{ farm: { item: 1631, monster: "Albino Bat", map: "dwarfhold", source: "temp" } }],
  });
  bot.questPlan(336, {
    "1632": [{ farm: { item: 1632, monster: "Chaotic Draconian", map: "dwarfhold", source: "temp" } }],
  });
  bot.questPlan(337, {
    "1633": [{ gather: { id: 59, map: "dwarfhold" } }],
  });
  bot.questPlan(338, {
    "1634": [{ farm: { item: 1634, monster: "Chaos Drow", map: "dwarfhold", source: "temp" } }],
  });
  bot.questPlan(339, {
    "1635": [{ farm: { item: 1635, monster: "Chaotic Draconian", map: "dwarfhold", source: "temp" } }],
  });
  bot.questPlan(340, {
    "1636": [{ farm: { item: 1636, monster: "Albino Bat", map: "dwarfhold", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(343, {});
  bot.questPlan(341, {
    "1637": [{ farm: { item: 1637, monster: "Amadeus", map: "dwarfhold", source: "temp" } }],
  });
  bot.questPlan(346, {
    "1648": [{ gather: { id: 61, map: "uppercity" } }],
  });
  bot.questPlan(347, {
    "1649": [{ farm: { item: 1649, monster: "Drow Assassin", map: "uppercity", source: "temp" } }],
  });
  bot.questPlan(348, {
    "1650": [{ farm: { item: 1650, monster: "Chaotic Draconian", map: "uppercity", source: "temp" } }],
  });
  bot.questPlan(349, {
    "1651": [{ farm: { item: 1651, monster: "Chaos Egg", map: "uppercity", source: "temp" } }],
  });
  bot.questPlan(350, {
    "1652": [{ farm: { item: 1652, monster: "Terradactyl", map: "uppercity", source: "temp" } }],
  });
  bot.questPlan(351, {
    "1654": [{ farm: { item: 1654, monster: "Rhino Beetle", map: "uppercity", source: "temp" } }],
  });
  bot.questPlan(352, {
    "1655": [{ farm: { item: 1655, monster: "Cave Lizard", map: "uppercity", source: "temp" } }],
  });
  bot.questPlan(353, {
    "1696": [{ farm: { item: 1696, monster: "Albino Bat", map: "dwarfprison", source: "temp" } }],
    "1697": [{ farm: { item: 1697, monster: "Chaos Drow", map: "dwarfprison", source: "temp" } }],
    "1695": [{ farm: { item: 1695, monster: "Balboa", map: "dwarfprison", source: "temp" } }],
  }, { choice: 0 });
  // Like Butter: the cutscene is entered from Vath and completed in the prison.
  bot.travel("vath", "CutCap", "Left");
  bot.quest(354).accept();
  bot.travel("dwarfprison", "Enter", "Right");
  bot.questPlan(354, {});
  bot.questPlan(355, {
    "1699": [{ farm: { item: 1699, monster: "Warden Elfis", map: "dwarfprison", source: "temp" } }],
  });
  bot.questPlan(356, {
    "1700": [{ farm: { item: 1700, monster: "Albino Bat", map: "dwarfprison", source: "temp" } }],
    "1701": [{ farm: { item: 1701, monster: "Chaos Drow", map: "dwarfprison", source: "temp" } }],
    "1702": [{ farm: { item: 1702, monster: "Balboa", map: "dwarfprison", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(357, {});
  bot.questPlan(362, {
    "1753": [{ gather: { id: 62, map: "roc" } }],
  });
  bot.questPlan(363, {
    "1758": [{ gather: { id: 63, map: "stalagbite" } }],
  });
  bot.notify("Chaos Saga - Vath complete");
} else {
  bot.notify("Chaos Saga - Vath already complete");
}
