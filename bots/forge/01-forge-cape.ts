/// name: Forge cape enhancement
/// desc: Unlock the Forge cape enhancement with the four Infernal wings.

const QUEST = 8758;
const LEVEL = 30;
const RANK = 4;

const WINGS = [31040, 31044, 36468, 36473];

function bagWings(): void {
  for (const wing of WINGS) bot.ensureItemState(wing, 1);
}

function unlock(): void {
  bagWings();

  bot.notify("Forge cape: Diabolical Warlord, Malxas, Infernal Warlord, Azkorath");
  bot.questPlan(QUEST, {
    "31040": [
      {
        farm: {
          item: 31040,
          monster: "Diabolical Warlord",
          cell: "r7",
          map: "lostruinswar",
          notify: "Forge cape: Prismatic Celestial Wings",
        },
      },
    ],
    "36473": [
      {
        farm: {
          item: 36473,
          monster: "Malxas",
          cell: "r21a",
          map: "infernalspire",
          notify: "Forge cape: Wings Of Destruction",
        },
      },
    ],
    "31044": [
      {
        farm: {
          item: 31044,
          monster: "Infernal Warlord",
          cell: "r7",
          map: "lostruins",
          notify: "Forge cape: Broken Wings",
        },
      },
    ],
    "36468": [
      {
        farm: {
          item: 36468,
          monster: "Azkorath",
          cell: "r16",
          map: "infernalspire",
          notify: "Forge cape: Shadow's Wings",
        },
      },
    ],
  });
  bot.notify("Forge cape enhancement unlocked");
}

if (bot.quest(QUEST).done()) {
  bot.notify("Forge cape enhancement is already unlocked");
} else {
  requireLevel("forge cape", LEVEL);
  requireRank("forge cape", "Blacksmithing", RANK);
  unlock();
}
