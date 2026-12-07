/// name: Yokai Pirate
/// desc: Complete the Yokai Pirate chapter of the Dragons of Yokai saga.

const MAP = "yokaipirate";
const DISGUISED = "Disguised Pirate";
const SERPENT = "Serpent Warrior";
const OWL = "Noble Owl";

if (!bot.quest(9387).done()) {

  if (!bot.quest(9378).done()) bot.questPlan(9378, {
    "79844": [{ gather: { id: 12133, map: MAP } }],
    "79845": [{ gather: { id: 12134, map: MAP } }],
    "79846": [{ gather: { id: 12135, map: MAP } }],
  });

  if (!bot.quest(9379).done()) bot.questPlan(9379, {
    "79847": [{ farm: { item: 79847, monster: DISGUISED, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9380).done()) bot.questPlan(9380, {
    "79848": [{ gather: { id: 12136, map: MAP } }],
    "79849": [{ gather: { id: 12137, map: MAP } }],
    "79850": [{ farm: { item: 79850, monster: SERPENT, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9381).done()) bot.questPlan(9381, {
    "79851": [{ farm: { item: 79851, monster: DISGUISED, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9382).done()) bot.questPlan(9382, {
    "79852": [{ farm: { item: 79852, monster: OWL, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9383).done()) bot.questPlan(9383, {
    "79853": [{ gather: { id: 12138, map: MAP, qty: 7 } }],
  });

  if (!bot.quest(9384).done()) bot.questPlan(9384, {
    "79856": [{ farm: { item: 79856, monster: SERPENT, map: MAP, source: "temp" } }],
    "79854": [{ gather: { id: 12139, map: MAP } }],
    "79855": [{ farm: { item: 79855, monster: DISGUISED, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9385).done()) bot.questPlan(9385, {
    "79857": [{ farm: { item: 79857, monster: OWL, map: MAP, source: "temp" } }],
  });

  if (!bot.quest(9386).done()) bot.questPlan(9386, {
    "79858": [{ farm: { item: 79858, monster: "Neverglades", map: MAP, cell: "Enter", source: "temp" } }],
  });

  if (!bot.quest(9387).done()) bot.questPlan(9387, {
    "79859": [{ farm: { item: 79859, id: 11, monster: "Lord Brentan", map: MAP, cell: "r6", source: "temp" } }],
  });
}
