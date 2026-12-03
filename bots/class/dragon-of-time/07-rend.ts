/// name: Dragon of Time - Rend
/// desc: Quest 7720: the Dragon Summoner's portals, ten studied slashes and one hundred and twenty-five hydra fangs.

const QUEST = 7720;
const DAGGERS = 56736;
const CLEAVER = 56737;

const PORTAL = 56809;
const SLASH = 56810;
const FANG = 56811;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

if (owned(DAGGERS) || owned(CLEAVER)) {
  bot.notify("Dragon of Time: quest 7720 already taken");
} else {
  bot.questPlan(
    QUEST,
    {
      "56809": [{ farm: { item: PORTAL, monster: "Dragon Summoner", map: "lairdefend" } }],
      "56810": [
        { farm: { item: SLASH, monster: "Grievous Inbunche", map: "bosschallenge", timeout: 1800 } },
      ],
      // The h90 screen is the only floor of the hydra challenge that carries the
      // epic fangs; the maze's own rooms pay the lesser rows.
      "56811": [
        { farm: { item: FANG, monster: "*", map: "hydrachallenge", cell: "h90", pad: "Left" } },
      ],
    },
    { choice: 0 }
  );

  if (!owned(DAGGERS) && !owned(CLEAVER)) stopRun("dragon of time: 7720 Rend did not pay the daggers");
  bot.notify("Dragon of Time: 7720 done");
}
