/// name: Bloody Chaos
/// desc: Farm Bloody Chaos (7816) for Blood Gem of the Archfiend: Escherion's Helm, Vath's sword and two hundred Hydra scales a turn-in.

const QUEST = 7816;
const LEVEL = 80;
const GEM = 22332;
// Two turn-ins: Nulgath Demands Work wants two of these a fragment, and its own
// default is three fragments.
const WANT = 6;

const HELM = 1172;
const ESCHERION = "escherion";
const BOSS_CELL = "Boss";

const SWORD = 1757;
const VATH = "Vath";
const STALAG = "stalagbite";
const STALAG_CELL = "r2";

const SCALE = 43797;
const SCALE_NEED = 200;
const HYDRA = "Hydra Head 85";
const HYDRA_MAP = "hydrachallenge";

function held(id: number): number {
  return (bot.itemState(id) as { qty: number }).qty;
}

// Bloody Chaos pays its two rows at the same rate, so whether they are one roll
// or a choose-one pair is the client's answer: `rewards` names the group size
// and the turn-in takes the first row when there is one.
const REWARDS = (bot.quest(QUEST).info() as { rewards?: number }).rewards ?? 0;
const CHOICE = REWARDS > 0 ? 0 : -1;

let have = held(GEM);
if (have >= WANT) {
  bot.notify("Bloody Chaos: already " + have + "/" + WANT);
} else {
  requireLevel("bloody chaos", LEVEL);
  bot.notify("Bloody Chaos: " + (WANT - have) + " Blood Gem of the Archfiend");

  while (!bot.ShouldExit && have < WANT) {
    const before = have;
    bot.questPlan(
      QUEST,
      {
        "1172": [
          {
            farm: {
              item: HELM,
              monster: "Escherion",
              map: ESCHERION,
              cell: BOSS_CELL,
              blockers: "Staff of Inversion",
              pickup: HELM,
            },
          },
        ],
        "1757": [
          {
            farm: {
              item: SWORD,
              monster: VATH,
              map: STALAG,
              cell: STALAG_CELL,
              blockers: "Stalagbite",
              pickup: SWORD,
            },
          },
        ],
        "43797": [
          {
            farm: {
              item: SCALE,
              qty: SCALE_NEED,
              monster: HYDRA,
              map: HYDRA_MAP,
              timeout: 900,
              pickup: SCALE,
            },
          },
        ],
      },
      { choice: CHOICE }
    );

    // A turn-in that paid no gem is a refused hand-in, not a farm to keep
    // spending Hydra scales on.
    have = held(GEM);
    if (have <= before) {
      stopRun("bloody chaos: quest " + QUEST + " turned in at " + have + "/" + WANT + " Blood Gems");
    }
    bot.notify("Bloody Chaos: " + have + "/" + WANT);
  }

  bot.notify("Bloody Chaos: " + have + "/" + WANT + " Blood Gems of the Archfiend");
}
