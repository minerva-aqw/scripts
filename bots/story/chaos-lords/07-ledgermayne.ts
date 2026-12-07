/// name: Chaos Saga - Ledgermayne
/// desc: Complete the Ledgermayne chapter of the Chaos Saga.

const LAST = 847;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(805).done()) bot.questPlan(805, {
    "5600": [{ gather: { id: 139, map: "arcangrove" } }],
  });
  if (!bot.quest(806).done()) bot.questPlan(806, {
    "5622": [{ gather: { id: 142, map: "cloister" } }],
  });
  if (!bot.quest(807).done()) bot.questPlan(807, {
    "5601": [{ gather: { id: 140, map: "cloister" } }],
  });
  if (!bot.quest(808).done()) bot.questPlan(808, {
    "5602": [{ farm: { item: 5602, monster: "Acornent", map: "cloister", source: "temp" } }],
  });
  if (!bot.quest(809).done()) bot.questPlan(809, {
    "5603": [{ farm: { item: 5603, monster: "Karasu", map: "cloister", source: "temp" } }],
  });
  // It's A Bough-t Time: the potion is sold at Embersea, the bough is a map item.
  bot.quest(810).accept();
  bot.travel("embersea");
  bot.sellItemState(43280);
  bot.buyItemState(1100, 5572);
  if (!bot.quest(810).done()) bot.questPlan(810, {
    "5604": [{ gather: { id: 141, map: "cloister" } }],
  });
  if (!bot.quest(811).done()) bot.questPlan(811, {
    "5621": [{ farm: { item: 5621, monster: "Wendigo", map: "cloister", source: "temp" } }],
  });
  if (!bot.quest(813).done()) bot.questPlan(813, {
    "5623": [{ gather: { id: 143, map: "mudluk" } }],
  });
  if (!bot.quest(814).done()) bot.questPlan(814, {
    "5624": [{ farm: { item: 5624, monster: "Swamp Lurker", map: "mudluk", source: "temp" } }],
  });
  if (!bot.quest(815).done()) bot.questPlan(815, {
    "5625": [{ farm: { item: 5625, monster: "Swamp Lurker", map: "mudluk", source: "temp" } }],
  });
  if (!bot.quest(816).done()) bot.questPlan(816, {
    "5626": [{ farm: { item: 5626, monster: "Gorillaphant", map: "arcangrove", source: "temp" } }],
  });
  if (!bot.quest(817).done()) bot.questPlan(817, {
    "5627": [{ farm: { item: 5627, monster: "Swamp Frogdrake", map: "mudluk", source: "temp" } }],
  });
  if (!bot.quest(818).done()) bot.questPlan(818, {
    "5628": [{ farm: { item: 5628, monster: "Tiger Leech", map: "mudluk", source: "temp" } }],
  });
  if (!bot.quest(825).done()) bot.questPlan(825, {
    "5710": [{ gather: { id: 144, map: "natatorium" } }],
  });
  if (!bot.quest(826).done()) bot.questPlan(826, {
    "5711": [{ gather: { id: 145, map: "natatorium" } }],
  });
  if (!bot.quest(827).done()) bot.questPlan(827, {
    "5712": [{ farm: { item: 5712, monster: "Anglerfish", map: "natatorium", source: "temp" } }],
  });
  if (!bot.quest(828).done()) bot.questPlan(828, {
    "5713": [{ farm: { item: 5713, monster: "Merdraconian", map: "natatorium", source: "temp" } }],
  });
  if (!bot.quest(829).done()) bot.questPlan(829, {
    "5720": [{ farm: { item: 5720, monster: "Wendigo", map: "cloister", source: "temp" } }],
    "5721": [{ farm: { item: 5721, monster: "Swamp Frogdrake", map: "mudluk", source: "temp" } }],
    "5717": [{ farm: { item: 5717, monster: "Seed Spitter", map: "arcangrove", source: "temp" } }],
    "5718": [{ farm: { item: 5718, monster: "Acornent", map: "cloister", source: "temp" } }],
    "5719": [{ farm: { item: 5719, monster: "Karasu", map: "cloister", source: "temp" } }],
  });
  if (!bot.quest(830).done()) bot.questPlan(830, {
    "5722": [{ farm: { item: 5722, monster: "Nessie", map: "natatorium", source: "temp" } }],
  });
  if (!bot.quest(831).done()) bot.questPlan(831, {
    "5729": [{ gather: { id: 146, map: "gilead" } }],
  });
  if (!bot.quest(832).done()) bot.questPlan(832, {
    "5730": [{ farm: { item: 5730, monster: "Earth Elemental", map: "gilead", source: "temp" } }],
    "5731": [{ farm: { item: 5731, monster: "Seed Spitter", map: "arcangrove", source: "temp" } }],
  });
  if (!bot.quest(833).done()) bot.questPlan(833, {
    "5732": [{ farm: { item: 5732, monster: "Water Elemental", map: "gilead", source: "temp" } }],
    "5733": [{ farm: { item: 5733, monster: "Merdraconian", map: "natatorium", source: "temp" } }],
  });
  if (!bot.quest(834).done()) bot.questPlan(834, {
    "5734": [{ farm: { item: 5734, monster: "Wind Elemental", map: "gilead", source: "temp" } }],
    "5735": [{ farm: { item: 5735, monster: "Karasu", map: "cloister", source: "temp" } }],
  });
  if (!bot.quest(835).done()) bot.questPlan(835, {
    "5736": [{ farm: { item: 5736, monster: "Fire Elemental", map: "gilead", source: "temp" } }],
    "5737": [{ farm: { item: 5737, monster: "Swamp Frogdrake", map: "mudluk", source: "temp" } }],
  });
  if (!bot.quest(836).done()) bot.questPlan(836, {
    "5738": [{ farm: { item: 5738, monster: "Mana Elemental", map: "gilead", source: "temp" } }],
  });
  if (!bot.quest(838).done()) bot.questPlan(838, {
    "5780": [{ gather: { id: 147, map: "mafic" } }],
  });
  if (!bot.quest(839).done()) bot.questPlan(839, {
    "5781": [{ farm: { item: 5781, monster: "Volcanic Maggot", map: "mafic", source: "temp" } }],
  });
  if (!bot.quest(840).done()) bot.questPlan(840, {
    "5782": [{ farm: { item: 5782, monster: "Scoria Serpent", map: "mafic", source: "temp" } }],
  });
  if (!bot.quest(841).done()) bot.questPlan(841, {
    "5783": [{ farm: { item: 5783, monster: "Living Fire", map: "mafic", source: "temp" } }],
  });
  if (!bot.quest(842).done()) bot.questPlan(842, {
    "5784": [{ farm: { item: 5784, monster: "Mafic Dragon", map: "mafic", source: "temp" } }],
  });
  if (!bot.quest(843).done()) bot.questPlan(843, {
    "6122": [{ farm: { item: 6122, monster: "Mana Imp", map: "elemental", source: "temp" } }],
  });
  if (!bot.quest(844).done()) bot.questPlan(844, {
    "6123": [{ farm: { item: 6123, monster: "Mana Falcon", map: "elemental", source: "temp" } }],
  });
  if (!bot.quest(845).done()) bot.questPlan(845, {
    "6128": [{ farm: { item: 6128, monster: "Mafic Dragon", map: "mafic", source: "temp" } }],
    "6124": [{ farm: { item: 6124, monster: "Wendigo", map: "cloister", source: "temp" } }],
    "6125": [{ farm: { item: 6125, monster: "Tiger Leech", map: "mudluk", source: "temp" } }],
    "6126": [{ farm: { item: 6126, monster: "Nessie", map: "natatorium", source: "temp" } }],
    "6127": [{ farm: { item: 6127, monster: "Mana Elemental", map: "gilead", source: "temp" } }],
  });
  if (!bot.quest(846).done()) bot.questPlan(846, {
    "6129": [{ farm: { item: 6129, monster: "Mana Golem", map: "elemental", source: "temp" } }],
  });
  if (!bot.quest(847).done()) bot.questPlan(847, {
    "6239": [{ farm: { item: 6239, monster: "Ledgermayne", map: "ledgermayne", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Ledgermayne complete");
} else {
  bot.notify("Chaos Saga - Ledgermayne already complete");
}
