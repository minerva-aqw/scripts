/// name: Forge weapon enhancement
/// desc: Unlock the Forge weapon enhancement with the four Chaos Lord helms.

const QUEST = 8738;
const LEVEL = 30;
const RANK = 4;

const HELMS = [1173, 1763, 2242, 4853];

function bagHelms(): void {
  for (const helm of HELMS) bot.ensureItemState(helm, 1);
}

function unlock(): void {
  bagHelms();

  openQuestSlot("forge weapon", 22, 35);
  openQuestSlot("forge weapon", 25, 22);
  openQuestSlot("forge weapon", 26, 23);

  bot.notify("Forge weapon: Kitsune, Vath, Escherion, Wolfwing");
  bot.questPlan(QUEST, {
    "1173": [
      {
        farm: {
          item: 1173,
          monster: "Escherion",
          cell: "Boss",
          map: "escherion",
          blockers: "Staff of Inversion",
          notify: "Forge weapon: 1st Lord of Chaos Helm",
        },
      },
    ],
    "1763": [
      {
        farm: {
          item: 1763,
          monster: "Vath",
          cell: "r2",
          map: "stalagbite",
          blockers: "Stalagbite",
          notify: "Forge weapon: Chaos Dragonlord Helm",
        },
      },
    ],

    "2242": [
      {
        farm: {
          item: 2242,
          monster: "Kitsune",
          cell: "Boss",
          map: "kitsune",
          notify: "Forge weapon: Chaos Shogun Helmet",
        },
      },
    ],
    "4853": [
      {
        farm: {
          item: 4853,
          monster: "Wolfwing",
          cell: "Boss",
          map: "wolfwing",
          notify: "Forge weapon: Wolfwing Mask",
        },
      },
    ],
  });
  bot.notify("Forge weapon enhancement unlocked");
}

if (bot.quest(QUEST).done()) {
  bot.notify("Forge weapon enhancement is already unlocked");
} else {
  requireLevel("forge weapon", LEVEL);
  requireRank("forge weapon", "Blacksmithing", RANK);
  unlock();
}
