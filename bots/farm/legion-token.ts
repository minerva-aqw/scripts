/// name: Legion Token
/// desc: Farm Legion Tokens with whichever Paragon pet the character owns, else Dreadrock, up to 40 000.

// Legion Token is 6521. 40 000 is ten Legion Revenant crowns and the most one
// run should ask for; a single crown is 4 000, a single emblem 50.
const TOKEN = 6521;
const WANT = 40000;

// The reference asks every pet route in this order and the first owned one
// farms; a character with none falls back to `dreadrock` (quest 4849, six
// recruits a token). A pet is owned when the bag holds it or the bank reports
// it — `banked: "unknown"` is an unread bank, not an absence.
type Leg = { map: string; cell?: string; pad?: string; monster: string };
type Route = { pets: (number | string)[]; quests: number[]; legs: Leg[] };

function owns(item: number | string): boolean {
  const record = bot.itemState(item) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

function tokens(): number {
  return (bot.itemState(TOKEN) as { qty: number }).qty;
}

// Every route here wants the same reward, so the choice is not a per-route
// number: `choice` is the reward row's item id, and the Legion Token's id is the
// same in all fourteen quest lists (some pay a pet row first, some pay nothing
// else). A row index reads as an id the quest does not have and the hand-in
// falls back to the first row - a blade, a kite, a pile of tokens.
// Eight Shogun pets, one quest pair each (the reference's own table). A
// character owns at most one, so each is its own route; every pair asks the
// same `fotia` clear.
const SHOGUN: { pet: number; quest: number }[] = [
  { pet: 84900, quest: 9649 },
  { pet: 84899, quest: 9646 },
  { pet: 84965, quest: 9663 },
  { pet: 49926, quest: 7073 },
  { pet: 47578, quest: 6750 },
  { pet: 47614, quest: 6756 },
  { pet: 38792, quest: 5756 },
  { pet: 38621, quest: 5755 },
];

const ROUTES: Route[] = [
  {
    pets: ["Bright Paragon Pet"],
    quests: [4704, 4703],
    legs: [{ map: "brightfortress", cell: "r3", pad: "Right", monster: "*" }],
  },
  {
    pets: ["Arcane Paragon Pet"],
    quests: [4896],
    legs: [
      { map: "dragonheart", monster: "Granite Dracolich" },
      { map: "dragonheart", monster: "Tempest Dracolich" },
      { map: "dragonheart", monster: "Inferno Dracolich" },
      { map: "dragonheart", monster: "Deluge Dracolich" },
    ],
  },
  ...SHOGUN.map((shogun) => ({
    pets: [shogun.pet],
    quests: [shogun.quest],
    legs: [
      { map: "fotia", cell: "Enter", pad: "Spawn", monster: "*" },
      { map: "fotia", cell: "r5", pad: "Left", monster: "Femme Cult Worshiper" },
    ],
  })),
  {
    pets: ["Festive Paragon Dracolich Rider"],
    quests: [3968, 3969],
    legs: [{ map: "frozenruins", cell: "r1", pad: "Left", monster: "*" }],
  },
  {
    pets: [11260],
    quests: [1703],
    legs: [{ map: "lair", cell: "End", pad: "Right", monster: "Red Dragon" }],
  },
  {
    pets: ["Mounted Paragon Pet"],
    quests: [5604],
    legs: [{ map: "frozentower", monster: "Ice Wolf" }],
  },
  {
    pets: ["Thanatos Paragon Pet"],
    quests: [4100],
    legs: [{ map: "dragonheart", cell: "r6", pad: "Right", monster: "Zombie Dragon" }],
  },
  {
    pets: ["Ascended Paragon Pet"],
    quests: [2747],
    legs: [
      { map: "tournament", monster: "Lord Brentan" },
      { map: "tournament", monster: "Roderick" },
      { map: "tournament", monster: "Knight of Thorns" },
      { map: "tournament", monster: "Johann Wryce" },
      { map: "tournament", monster: "Khai Khaldun" },
    ],
  },
  {
    pets: ["Paragon Dreadnaught Pet"],
    quests: [5740, 5741],
    legs: [
      { map: "laken", monster: "Augmented Guard" },
      { map: "laken", monster: "Cyborg Dog" },
      { map: "laken", monster: "Mad Scientist" },
    ],
  },
  {
    pets: ["Holiday Paragon Pet"],
    quests: [3256],
    legs: [
      { map: "prison", monster: "King Alteon's Knight" },
      { map: "battlewedding", monster: "Silver Knight" },
      { map: "lycan", monster: "Lycan Knight" },
    ],
  },
  // The hardcore pair's daily (3394) pays one token for a boss clear, so only
  // the repeatable half is registered — one `choice` cannot serve two lists
  // whose token sits at different indexes.
  {
    pets: ["Hardcore Paragon Pet"],
    quests: [3393],
    legs: [{ map: "doomvault", monster: "Binky" }],
  },
  {
    pets: ["UW3017 Pet"],
    quests: [5738],
    legs: [{ map: "underworld", monster: "Bloodfiend" }],
  },
  {
    pets: ["Infernal Caladbolg"],
    quests: [3722],
    legs: [
      { map: "fotia", monster: "Fotia Elemental" },
      { map: "evilwardage", monster: "Dreadfiend of Nulgath" },
    ],
  },
  {
    pets: ["Legion Castle"],
    quests: [6822],
    legs: [
      { map: "legionarena", cell: "r2", pad: "Left", monster: "*" },
      { map: "legionarena", cell: "Boss", pad: "Left", monster: "Legion Fiend Rider" },
    ],
  },
];

// The petless route: quest 4849 recruits six Dreadrock monsters a token.
const FREE: Route = {
  pets: [],
  quests: [4849],
  legs: [{ map: "dreadrock", cell: "r3", pad: "Bottom", monster: "*" }],
};

// The pets are walked with a plain loop, not `some()`: a `bot.*` call cannot
// suspend inside a native callback, and the answer is the first route whose pet
// the character owns.
function ownedRoute(): Route {
  for (const candidate of ROUTES) {
    for (const pet of candidate.pets) {
      if (owns(pet)) return candidate;
    }
  }
  return FREE;
}

const route = ownedRoute();

if (tokens() < WANT) {
  bot.quest.register(route.quests, { choice: TOKEN });
  try {
    while (tokens() < WANT) {
      for (const leg of route.legs) {
        bot.travel(leg.map);
        if (leg.cell) {
          bot.cell(leg.cell, leg.pad ?? "Left");
        } else {
          // The pet routes that name a monster instead of a room: the room is
          // the one the live census puts that monster in.
          const seat = bot.locate(leg.monster) as { found: boolean; cell: string };
          if (!seat.found) stopRun("legion token: no " + leg.monster + " in " + leg.map);
          bot.cell(seat.cell, "Left");
        }
        bot.kill({ monster: leg.monster, count: 10 });
      }
    }
  } finally {
    bot.quest.unregister(route.quests);
  }
  bot.notify("Legion Token: " + tokens() + "/" + WANT + " via quest " + route.quests[0]);
} else {
  bot.notify("Legion Token: already " + tokens());
}
