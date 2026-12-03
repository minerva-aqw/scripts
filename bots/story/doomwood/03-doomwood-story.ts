/// name: Doomwood - part three
/// desc: The whole of Doomwood part three in one run: Thornsgarde, Stonewood, the Tech Dungeon, Stonewood Deep and the Tech Fortress, quests 7589-7653.

// The first chapter's map is thorngarde; the others follow it.
const THORNS = "thorngarde";
const WOOD = "stonewood";
const DUNGEON = "techdungeon";
const DEEP = "stonewooddeep";
const FORTRESS = "techfortress";

// Thornsgarde, Stonewood and the Tech Dungeon close chain values on slot 361;
// Stonewood Deep and the Tech Fortress on slot 363. All five read Once: true, so
// a finished chapter is a no-op and an interrupted run resumes at the one it
// stopped in.
const THORNS_LAST = 7600;
const WOOD_LAST = 7608;
const DUNGEON_LAST = 7615;
const DEEP_LAST = 7636;
const FORTRESS_LAST = 7653;

function thornsgarde(): void {
  if (bot.quest(THORNS_LAST).done() as boolean) return;

  // 7589 Bullies
  bot.questPlan(7589, {
    "55658": [
      { farm: { item: 55658, monster: "CryptHacker", map: THORNS, source: "temp", pickup: 55658 } },
    ],
    "55659": [{ farm: { item: 55659, monster: "NecroDrone", map: THORNS, source: "temp", pickup: 55659 } }],
    "55660": [{ farm: { item: 55660, monster: "NecroMech", map: THORNS, source: "temp", pickup: 55660 } }],
  });

  // 7590 Free the People: the keys are the mech drop the reference names, so the
  // map object is the villagers.
  bot.questPlan(7590, {
    "55662": [{ gather: { id: 7485, map: THORNS } }],
    "55661": [{ farm: { item: 55661, monster: "NecroMech", map: THORNS, source: "temp", pickup: 55661 } }],
  });

  // 7591 Sample It
  bot.questPlan(7591, {
    "55663": [{ farm: { item: 55663, monster: "NecroMech", map: THORNS, source: "temp", pickup: 55663 } }],
  });

  // 7592 Swat the Flies
  bot.questPlan(7592, {
    "55664": [
      { farm: { item: 55664, monster: "CryptHacker", map: THORNS, source: "temp", pickup: 55664 } },
    ],
  });

  // 7593 Reclaim the Supplies
  bot.questPlan(7593, {
    "55667": [
      { farm: { item: 55667, monster: "CryptHacker", map: THORNS, source: "temp", pickup: 55667 } },
    ],
    "55666": [{ farm: { item: 55666, monster: "NecroMech", map: THORNS, source: "temp", pickup: 55666 } }],
    "55665": [{ farm: { item: 55665, monster: "NecroDrone", map: THORNS, source: "temp", pickup: 55665 } }],
  });

  // 7594 Who's That?
  bot.questPlan(7594, {
    "55668": [{ gather: { id: 7486, map: THORNS } }],
  });

  // 7595 Find my Stuff: the bunny is the drone drop the reference names. The
  // other two objects are both one-of and the reference does not say which pays
  // which, so each requirement gathers both rows instead of guessing a pairing.
  bot.questPlan(7595, {
    "55671": [{ farm: { item: 55671, monster: "NecroDrone", map: THORNS, source: "temp", pickup: 55671 } }],
    "55669": [{ gather: { id: 7487, map: THORNS } }, { gather: { id: 7488, map: THORNS } }],
    "55670": [{ gather: { id: 7487, map: THORNS } }, { gather: { id: 7488, map: THORNS } }],
  });

  // 7596 Save my Friends: same shape for the three freed prisoners.
  bot.questPlan(7596, {
    "55675": [{ farm: { item: 55675, monster: "NecroMech", map: THORNS, source: "temp", pickup: 55675 } }],
    "55672": [
      { gather: { id: 7489, map: THORNS } },
      { gather: { id: 7490, map: THORNS } },
      { gather: { id: 7491, map: THORNS } },
    ],
    "55673": [
      { gather: { id: 7489, map: THORNS } },
      { gather: { id: 7490, map: THORNS } },
      { gather: { id: 7491, map: THORNS } },
    ],
    "55674": [
      { gather: { id: 7489, map: THORNS } },
      { gather: { id: 7490, map: THORNS } },
      { gather: { id: 7491, map: THORNS } },
    ],
  });

  // 7597 Pull the Wires
  bot.questPlan(7597, {
    "55676": [
      { farm: { item: 55676, monster: "CryptHacker", map: THORNS, source: "temp", pickup: 55676 } },
    ],
  });

  // 7598 Dress-up Time!
  bot.questPlan(7598, {
    "55677": [
      { farm: { item: 55677, monster: "CryptHacker", map: THORNS, source: "temp", pickup: 55677 } },
    ],
    "55678": [{ farm: { item: 55678, monster: "NecroDrone", map: THORNS, source: "temp", pickup: 55678 } }],
  });

  // 7599 I Need a Distraction
  bot.questPlan(7599, {
    "55680": [{ farm: { item: 55680, monster: "NecroMech", map: THORNS, source: "temp", pickup: 55680 } }],
    "55681": [
      { farm: { item: 55681, monster: "CryptHacker", map: THORNS, source: "temp", pickup: 55681 } },
    ],
    "55679": [{ farm: { item: 55679, monster: "NecroDrone", map: THORNS, source: "temp", pickup: 55679 } }],
  });

  // 7600 Zyrus is Lost: 7601 Investigate the Tech sits off the chain (slot -1),
  // which reads as already done, so it is not walked here.
  bot.questPlan(7600, {
    "55682": [
      {
        farm: {
          item: 55682,
          monster: "Zyrus the BioKnight",
          map: THORNS,
          source: "temp",
          timeout: 1800,
          pickup: 55682,
        },
      },
    ],
  });

  bot.notify("Doomwood: Thornsgarde complete");
}

function stonewood(): void {
  if (bot.quest(WOOD_LAST).done() as boolean) return;

  // 7603 Defeat the Deadtech
  bot.questPlan(7603, {
    "55713": [{ farm: { item: 55713, monster: "NecroDrone", map: WOOD, source: "temp", pickup: 55713 } }],
  });

  // 7604 Gather Spell Components
  bot.questPlan(7604, {
    "55714": [{ gather: { id: 7510, map: WOOD } }],
    "55715": [
      { farm: { item: 55715, monster: "Doomwood Treeant", map: WOOD, source: "temp", pickup: 55715 } },
    ],
  });

  // 7605 A Few Things More
  bot.questPlan(7605, {
    "55716": [{ farm: { item: 55716, monster: "NecroDrone", map: WOOD, source: "temp", pickup: 55716 } }],
    "55717": [{ farm: { item: 55717, monster: "NecroMech", map: WOOD, source: "temp", pickup: 55717 } }],
  });

  // 7606 Search for the Axe
  bot.questPlan(7606, {
    "55718": [{ gather: { id: 7511, map: WOOD } }],
    "55719": [{ gather: { id: 7512, map: WOOD } }],
  });

  // 7607 Defeat the BioKnight
  bot.questPlan(7607, {
    "55720": [
      {
        farm: {
          item: 55720,
          monster: "BioKnight",
          map: WOOD,
          source: "temp",
          timeout: 1800,
          pickup: 55720,
        },
      },
    ],
  });

  // 7608 Take the Axe!
  bot.questPlan(7608, {
    "55721": [{ gather: { id: 7513, map: WOOD } }],
  });

  bot.notify("Doomwood: Stonewood complete");
}

function techDungeon(): void {
  if (bot.quest(DUNGEON_LAST).done() as boolean) return;

  // 7609 Find the Keys
  bot.questPlan(7609, {
    "55722": [
      { farm: { item: 55722, monster: "NecroMech", map: DUNGEON, source: "temp", pickup: 55722 } },
    ],
  });

  // 7610 Ew, Rats
  bot.questPlan(7610, {
    "55723": [{ gather: { id: 7515, map: DUNGEON } }],
    "55724": [
      { farm: { item: 55724, monster: "Rotting Rat", map: DUNGEON, source: "temp", pickup: 55724 } },
    ],
  });

  // 7611 Grab Their Gear: three rows off the same guard, all in r4.
  bot.questPlan(7611, {
    "55725": [
      {
        farm: {
          item: 55725,
          monster: "DoomBorg Guard",
          map: DUNGEON,
          cell: "r4",
          pad: "Left",
          source: "temp",
          pickup: 55725,
        },
      },
    ],
    "55726": [
      {
        farm: {
          item: 55726,
          monster: "DoomBorg Guard",
          map: DUNGEON,
          cell: "r4",
          pad: "Left",
          source: "temp",
          pickup: 55726,
        },
      },
    ],
    "55727": [
      {
        farm: {
          item: 55727,
          monster: "DoomBorg Guard",
          map: DUNGEON,
          cell: "r4",
          pad: "Left",
          source: "temp",
          pickup: 55727,
        },
      },
    ],
  });

  // 7612 Talk to the Guard
  bot.questPlan(7612, {
    "55728": [{ gather: { id: 7514, map: DUNGEON } }],
  });

  // 7613 Let Them Out!
  bot.questPlan(7613, {
    "55729": [{ gather: { id: 7516, map: DUNGEON } }],
  });

  // 7614 Head on Out
  bot.questPlan(7614, {
    "55731": [{ gather: { id: 7517, map: DUNGEON } }],
    "55730": [
      {
        farm: {
          item: 55730,
          monster: "DoomBorg Guard",
          map: DUNGEON,
          source: "temp",
          pickup: 55730,
        },
      },
    ],
  });

  // 7615 Take Him Down
  bot.questPlan(7615, {
    "55732": [
      {
        farm: {
          item: 55732,
          monster: "Kalron the Cryptborg",
          map: DUNGEON,
          source: "temp",
          timeout: 1800,
          pickup: 55732,
        },
      },
    ],
  });

  bot.notify("Doomwood: Tech Dungeon complete");
}

function stonewoodDeep(): void {
  if (bot.quest(DEEP_LAST).done() as boolean) return;

  // 7623 Cat Ears? The reference waits out the cutscene after the click; this
  // engine pauses on a cutscene by itself, so the gather is the whole step.
  bot.questPlan(7623, {
    "55803": [{ gather: { id: 7528, map: DEEP } }],
  });

  // 7624 EN GARDE!
  bot.questPlan(7624, {
    "55804": [
      {
        farm: {
          item: 55804,
          monster: "Asherion",
          map: DEEP,
          cell: "r2",
          pad: "Right",
          source: "temp",
          timeout: 1800,
          pickup: 55804,
        },
      },
    ],
  });

  // 7625 The Light Of Destiny
  bot.questPlan(7625, {
    "55805": [{ gather: { id: 7529, map: DEEP } }],
  });

  // 7626 Stuff for Dummies
  bot.questPlan(7626, {
    "55806": [
      {
        farm: {
          item: 55806,
          monster: "Doomwood Treeant",
          map: DEEP,
          cell: "r2",
          pad: "Right",
          source: "temp",
          pickup: 55806,
        },
      },
    ],
    "55807": [{ gather: { id: 7530, map: DEEP } }],
  });

  // 7627 Build the Dummies
  bot.questPlan(7627, {
    "55809": [
      {
        farm: {
          item: 55809,
          monster: "Doomwood Treeant",
          map: DEEP,
          cell: "r3",
          pad: "Right",
          source: "temp",
          pickup: 55809,
        },
      },
    ],
    "55808": [{ gather: { id: 7531, map: DEEP } }],
  });

  // 7628 Battle the Dummies
  bot.questPlan(7628, {
    "55810": [
      {
        farm: {
          item: 55810,
          monster: "Target Dummy",
          map: DEEP,
          cell: "r3",
          pad: "Left",
          source: "temp",
          pickup: 55810,
        },
      },
    ],
  });

  // 7629 Lesson 1: Bravery
  bot.questPlan(7629, {
    "55811": [
      {
        farm: {
          item: 55811,
          monster: "Doomwood Slime",
          map: DEEP,
          cell: "r3",
          pad: "Right",
          source: "temp",
          pickup: 55811,
        },
      },
    ],
  });

  // 7630 Lesson 2: Armor
  bot.questPlan(7630, {
    "55812": [
      {
        farm: {
          item: 55812,
          monster: "Doomwood Slime",
          map: DEEP,
          cell: "r3",
          pad: "Right",
          source: "temp",
          pickup: 55812,
        },
      },
    ],
  });

  // 7631 Lesson 3: Protection: the clue is the same hacker's second drop.
  bot.questPlan(7631, {
    "55813": [
      {
        farm: {
          item: 55813,
          monster: "CryptHacker",
          map: DEEP,
          cell: "r7",
          pad: "Left",
          source: "temp",
          pickup: 55813,
        },
      },
    ],
    "55814": [
      {
        farm: {
          item: 55814,
          monster: "CryptHacker",
          map: DEEP,
          cell: "r7",
          pad: "Left",
          source: "temp",
          pickup: 55814,
        },
      },
    ],
  });

  // 7632 Lesson 4: Gather Intelligence
  bot.questPlan(7632, {
    "55815": [{ farm: { item: 55815, monster: "CryptHacker", map: DEEP, source: "temp", pickup: 55815 } }],
  });

  // 7633 Lesson 5: Demolition
  bot.questPlan(7633, {
    "55816": [
      {
        farm: {
          item: 55816,
          monster: "Doomwood Slime",
          map: DEEP,
          cell: "r3",
          pad: "Right",
          source: "temp",
          pickup: 55816,
        },
      },
    ],
    "55817": [
      {
        farm: {
          item: 55817,
          monster: "NecroDrone",
          map: DEEP,
          cell: "r7",
          pad: "Right",
          source: "temp",
          pickup: 55817,
        },
      },
    ],
  });

  // 7634 Lesson 6: Searching
  bot.questPlan(7634, {
    "55818": [{ gather: { id: 7532, map: DEEP } }],
  });

  // 7635 Get the Axe
  bot.questPlan(7635, {
    "55819": [{ gather: { id: 7533, map: DEEP } }],
  });

  // 7636 Never Give Up
  bot.questPlan(7636, {
    "55820": [
      {
        farm: {
          item: 55820,
          monster: "Sir Kut",
          map: DEEP,
          source: "temp",
          timeout: 1800,
          pickup: 55820,
        },
      },
    ],
  });

  bot.notify("Doomwood: Stonewood Deep complete");
}

function techFortress(): void {
  if (bot.quest(FORTRESS_LAST).done() as boolean) return;

  // 7637 I CPU U!
  bot.questPlan(7637, {
    "55865": [
      { farm: { item: 55865, monster: "CryptHacker", map: FORTRESS, source: "temp", pickup: 55865 } },
    ],
  });

  // 7638 Keep Droning On
  bot.questPlan(7638, {
    "55866": [
      { farm: { item: 55866, monster: "NecroDrone", map: FORTRESS, source: "temp", pickup: 55866 } },
    ],
  });

  // 7639 Gathering Data
  bot.questPlan(7639, {
    "55867": [
      { farm: { item: 55867, monster: "CryptHacker", map: FORTRESS, source: "temp", pickup: 55867 } },
    ],
  });

  // 7640 Signal Flare
  bot.questPlan(7640, {
    "55869": [{ gather: { id: 7561, map: FORTRESS } }],
    "55868": [{ farm: { item: 55868, monster: "NecroDrone", map: FORTRESS, source: "temp", pickup: 55868 } }],
  });

  // 7641 Medal Time
  bot.questPlan(7641, {
    "55870": [
      { farm: { item: 55870, monster: "NecroDrone", map: FORTRESS, source: "temp", pickup: 55870 } },
    ],
  });

  // 7642 Hidden Data
  bot.questPlan(7642, {
    "55871": [
      { farm: { item: 55871, monster: "NecroMech", map: FORTRESS, source: "temp", pickup: 55871 } },
    ],
  });

  // 7643 Pass the CPU
  bot.questPlan(7643, {
    "55872": [{ farm: { item: 55872, monster: "CPU", map: FORTRESS, source: "temp", pickup: 55872 } }],
  });

  // 7644 The Guards
  bot.questPlan(7644, {
    "55873": [
      { farm: { item: 55873, monster: "DoomBorg Guard", map: FORTRESS, source: "temp", pickup: 55873 } },
    ],
  });

  // 7645 Circui-try This
  bot.questPlan(7645, {
    "55874": [
      { farm: { item: 55874, monster: "DoomBorg Guard", map: FORTRESS, source: "temp", pickup: 55874 } },
    ],
  });

  // 7646 The Thing: the quest the Dragon of Time chain gates on.
  bot.questPlan(7646, {
    "55875": [
      {
        farm: {
          item: 55875,
          monster: "Vortrix",
          map: FORTRESS,
          source: "temp",
          timeout: 1800,
          pickup: 55875,
        },
      },
    ],
  });

  // 7653 The Final Form. 7650 Forging a Friendship is an alternate on the same
  // chain value and belongs to the Dragon of Time chain, not to this chapter.
  bot.questPlan(7653, {
    "55898": [
      {
        farm: {
          item: 55898,
          monster: "MechaVortrix",
          map: FORTRESS,
          source: "temp",
          timeout: 1800,
          pickup: 55898,
        },
      },
    ],
  });

  bot.notify("Doomwood: Tech Fortress complete");
}

// The five chapters in chain order, each returning early on its own last quest.
thornsgarde();
stonewood();
techDungeon();
stonewoodDeep();
techFortress();

bot.notify("Doomwood part three complete");
