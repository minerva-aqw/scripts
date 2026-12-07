/// name: Chaos Saga - Vath
/// desc: Complete the Vath chapter of the Chaos Saga.

const LAST = 363;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(319).done()) bot.questPlan(319, {
    "1592": [{ gather: { id: 56, map: "tavern" } }],
  });
  if (!bot.quest(320).done()) bot.questPlan(320, {
    "1593": [{ farm: { item: 1593, monster: "Pine Grizzly", map: "pines", source: "temp" } }],
  });
  if (!bot.quest(321).done()) bot.questPlan(321, {
    "1594": [{ farm: { item: 1594, monster: "Red Shell Turtle", map: "pines", source: "temp" } }],
  });
  if (!bot.quest(322).done()) bot.questPlan(322, {
    "1595": [{ farm: { item: 1595, monster: "Twistedtooth", map: "pines", source: "temp" } }],
  });
  if (!bot.quest(324).done()) bot.questPlan(324, {
    "1597": [{ farm: { item: 1597, monster: "Red Shell Turtle", map: "pines", source: "temp" } }],
  });
  if (!bot.quest(325).done()) bot.questPlan(325, {
    "15952": [{ farm: { item: 15952, monster: "Pine Grizzly", map: "pines", source: "temp" } }],
  });
  if (!bot.quest(326).done()) bot.questPlan(326, {
    "1599": [{ farm: { item: 1599, monster: "LeatherWing", map: "pines", source: "temp" } }],
  });
  if (!bot.quest(327).done()) bot.questPlan(327, {
    "1600": [{ farm: { item: 1600, monster: "Pine Troll", map: "pines", source: "temp" } }],
  }, { choice: 0 });
  if (!bot.quest(323).done()) bot.questPlan(323, {});
  if (!bot.quest(344).done()) bot.questPlan(344, {
    "1646": [{ gather: { id: 60, map: "dwarfhold" } }],
  });
  if (!bot.quest(331).done()) bot.questPlan(331, {
    "1627": [{ farm: { item: 1627, monster: "Ore Balboa", map: "mountainpath", source: "temp" } }],
  });
  if (!bot.quest(332).done()) bot.questPlan(332, {
    "1628": [{ farm: { item: 1628, monster: "Vultragon", map: "mountainpath", source: "temp" } }],
  });
  if (!bot.quest(333).done()) bot.questPlan(333, {
    "1629": [{ farm: { item: 1629, monster: "Chaos Drow", map: "dwarfhold", source: "temp" } }],
  });
  if (!bot.quest(334).done()) bot.questPlan(334, {
    "1630": [{ farm: { item: 1630, monster: "Glow Worm", map: "dwarfhold", source: "temp" } }],
  });
  if (!bot.quest(335).done()) bot.questPlan(335, {
    "1631": [{ farm: { item: 1631, monster: "Albino Bat", map: "dwarfhold", source: "temp" } }],
  });
  if (!bot.quest(336).done()) bot.questPlan(336, {
    "1632": [{ farm: { item: 1632, monster: "Chaotic Draconian", map: "dwarfhold", source: "temp" } }],
  });
  if (!bot.quest(337).done()) bot.questPlan(337, {
    "1633": [{ gather: { id: 59, map: "dwarfhold" } }],
  });
  if (!bot.quest(338).done()) bot.questPlan(338, {
    "1634": [{ farm: { item: 1634, monster: "Chaos Drow", map: "dwarfhold", source: "temp" } }],
  });
  if (!bot.quest(339).done()) bot.questPlan(339, {
    "1635": [{ farm: { item: 1635, monster: "Chaotic Draconian", map: "dwarfhold", source: "temp" } }],
  });
  if (!bot.quest(340).done()) bot.questPlan(340, {
    "1636": [{ farm: { item: 1636, monster: "Albino Bat", map: "dwarfhold", source: "temp" } }],
  }, { choice: 0 });
  if (!bot.quest(343).done()) bot.questPlan(343, {});
  if (!bot.quest(341).done()) bot.questPlan(341, {
    "1637": [{ farm: { item: 1637, monster: "Amadeus", map: "dwarfhold", source: "temp" } }],
  });
  if (!bot.quest(346).done()) bot.questPlan(346, {
    "1648": [{ gather: { id: 61, map: "uppercity" } }],
  });
  if (!bot.quest(347).done()) bot.questPlan(347, {
    "1649": [{ farm: { item: 1649, monster: "Drow Assassin", map: "uppercity", source: "temp" } }],
  });
  if (!bot.quest(348).done()) bot.questPlan(348, {
    "1650": [{ farm: { item: 1650, monster: "Chaotic Draconian", map: "uppercity", source: "temp" } }],
  });
  if (!bot.quest(349).done()) bot.questPlan(349, {
    "1651": [{ farm: { item: 1651, monster: "Chaos Egg", map: "uppercity", source: "temp" } }],
  });
  if (!bot.quest(350).done()) bot.questPlan(350, {
    "1652": [{ farm: { item: 1652, monster: "Terradactyl", map: "uppercity", source: "temp" } }],
  });
  if (!bot.quest(351).done()) bot.questPlan(351, {
    "1654": [{ farm: { item: 1654, monster: "Rhino Beetle", map: "uppercity", source: "temp" } }],
  });
  if (!bot.quest(352).done()) bot.questPlan(352, {
    "1655": [{ farm: { item: 1655, monster: "Cave Lizard", map: "uppercity", source: "temp" } }],
  });
  if (!bot.quest(353).done()) bot.questPlan(353, {
    "1696": [{ farm: { item: 1696, monster: "Albino Bat", map: "dwarfprison", source: "temp" } }],
    "1697": [{ farm: { item: 1697, monster: "Chaos Drow", map: "dwarfprison", source: "temp" } }],
    "1695": [{ farm: { item: 1695, monster: "Balboa", map: "dwarfprison", source: "temp" } }],
  }, { choice: 0 });
  // Like Butter: the cutscene is entered from Vath and completed in the prison.
  bot.travel("vath", "CutCap", "Left");
  bot.quest(354).accept();
  bot.travel("dwarfprison", "Enter", "Right");
  if (!bot.quest(354).done()) bot.questPlan(354, {});
  if (!bot.quest(355).done()) bot.questPlan(355, {
    "1699": [{ farm: { item: 1699, monster: "Warden Elfis", map: "dwarfprison", source: "temp" } }],
  });
  if (!bot.quest(356).done()) bot.questPlan(356, {
    "1700": [{ farm: { item: 1700, monster: "Albino Bat", map: "dwarfprison", source: "temp" } }],
    "1701": [{ farm: { item: 1701, monster: "Chaos Drow", map: "dwarfprison", source: "temp" } }],
    "1702": [{ farm: { item: 1702, monster: "Balboa", map: "dwarfprison", source: "temp" } }],
  }, { choice: 0 });
  if (!bot.quest(357).done()) bot.questPlan(357, {});
  if (!bot.quest(362).done()) bot.questPlan(362, {
    "1753": [{ gather: { id: 62, map: "roc" } }],
  });
  if (!bot.quest(363).done()) bot.questPlan(363, {
    "1758": [{ gather: { id: 63, map: "stalagbite" } }],
  });
  bot.notify("Chaos Saga - Vath complete");
} else {
  bot.notify("Chaos Saga - Vath already complete");
}
