/// name: Shadows of War - 12 Tyndarius
/// desc: Walk the wartraining and fireavatar chapters of the Shadows of War saga through Avatar Tyndarius, the bot that opens the fireavatar shop and the Tyndarius insignia.

const WAR = "wartraining";
const AVATAR = "fireavatar";
const LAST = 8243;

// Slot 412, values 1–22. Only Warfury Training pays a row, so only it takes a
// choice; Avatar of Fire pays nothing.
type Leg = {
  item: number;
  qty: number;
  monster?: string;
  map?: string;
  cell?: string;
  gather?: number;
  timeout?: number;
};
type Step = { quest: number; legs: Leg[]; reward?: boolean };

const SOLDIER = "Warfury Soldier";

const STEPS: Step[] = [
  { quest: 8193, legs: [{ item: 62503, qty: 6, monster: "Simulated Shadefire", map: WAR }] },
  { quest: 8194, legs: [{ item: 62504, qty: 4, gather: 8746, map: WAR }] },
  { quest: 8195, legs: [{ item: 62505, qty: 6, monster: "Simulated Major", map: WAR }] },
  {
    quest: 8196,
    legs: [{ item: 62506, qty: 1, monster: "Simulated Elius", map: WAR, timeout: 900 }],
  },
  { quest: 8197, legs: [{ item: 62507, qty: 6, monster: "Simulated Fire", map: WAR }] },
  { quest: 8198, legs: [{ item: 62508, qty: 6, monster: "Simulated Elemental", map: WAR }] },
  { quest: 8199, legs: [{ item: 62509, qty: 10, monster: "Simulated Fire", map: WAR }] },
  {
    quest: 8200,
    legs: [{ item: 62510, qty: 1, monster: "Fire Champion", map: WAR, timeout: 1800 }],
  },
  { quest: 8201, legs: [{ item: 62511, qty: 10, monster: SOLDIER, map: WAR }] },
  { quest: 8202, legs: [{ item: 62512, qty: 10, monster: "Warfury Elite", map: WAR }] },
  {
    quest: 8203,
    legs: [{ item: 62513, qty: 1, monster: "Varga", map: WAR, timeout: 1800 }],
  },
  {
    // Warfury Training is the only link here that pays: one Warfury Emblem.
    quest: 8204,
    reward: true,
    legs: [{ item: 62514, qty: 30, monster: SOLDIER, map: WAR }],
  },
  { quest: 8233, legs: [{ item: 62848, qty: 6, monster: "Shadefire Colonel", map: AVATAR }] },
  { quest: 8234, legs: [{ item: 62849, qty: 6, monster: "Shadefire Major", map: AVATAR }] },
  { quest: 8235, legs: [{ item: 62850, qty: 4, gather: 8859, map: AVATAR }] },
  { quest: 8236, legs: [{ item: 62851, qty: 6, monster: "Shadefire Cavalry", map: AVATAR }] },
  { quest: 8237, legs: [{ item: 62852, qty: 10, monster: "Shadefire Colonel", map: AVATAR }] },
  {
    quest: 8238,
    legs: [{ item: 62853, qty: 1, monster: "Elius", map: AVATAR, timeout: 900 }],
  },
  { quest: 8239, legs: [{ item: 62854, qty: 5, monster: "Living Shadowflame", map: AVATAR }] },
  { quest: 8240, legs: [{ item: 62855, qty: 5, monster: "Shadefire Elemental", map: AVATAR }] },
  {
    // The reference pins both rooms: the lava only spawns at r8, the living
    // shadowflame at r7.
    quest: 8241,
    legs: [{ item: 62856, qty: 8, monster: "Shadow Lava", map: AVATAR, cell: "r8" }],
  },
  {
    quest: 8242,
    legs: [{ item: 62857, qty: 10, monster: "Living Shadowflame", map: AVATAR, cell: "r7" }],
  },
  {
    // Avatar of Fire: the two orbs first, then the avatar himself.
    quest: 8243,
    legs: [
      { item: 62908, qty: 2, monster: "Fire Orb", map: AVATAR, timeout: 900 },
      { item: 62858, qty: 1, monster: "Avatar Tyndarius", map: AVATAR, timeout: 1800 },
    ],
  },
];

// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Shadows of War - 12 Tyndarius: already complete (quest " + LAST + ")");

if (!bot.quest(LAST).done()) {
  for (const step of STEPS) {
    if (bot.quest(step.quest).done()) continue;

    const handlers: QuestPlanHandlers = {};
    for (const leg of step.legs) {
      handlers[String(leg.item)] = [
        leg.gather !== undefined
          ? { gather: { id: leg.gather, map: leg.map ?? WAR, qty: leg.qty } }
          : {
              farm: {
                item: leg.item,
                monster: leg.monster,
                map: leg.map ?? WAR,
                cell: leg.cell,
                source: "temp",
                timeout: leg.timeout,
              },
            },
      ];
    }

    if (step.reward) bot.questPlan(step.quest, handlers, { choice: 0 });
    else bot.questPlan(step.quest, handlers);
  }

  if (!bot.quest(LAST).done()) {
    stopRun(
      "tyndarius: chapter walked and quest " +
        LAST +
        " is not done — its two legs are the Fire Orbs and Avatar Tyndarius in " +
        AVATAR
    );
  }
  bot.notify("Shadows of War: Tyndarius complete, fireavatar's shop and the Tyndarius insignia are open");
}
