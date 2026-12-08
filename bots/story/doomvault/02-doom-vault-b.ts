/// name: Doom Vault (B)
/// desc: The twenty-six links of Doom Vault B — slot 127 rungs 1 to 26 — the Grimmer Underdungeon crawl through to Undead Raxgore.

const MAP = "doomvaultb";
const SLOT = 127;
const LAST = 3004;

// Doom Vault A opens this one, so its last quest is the gate.
const PARENT = 3008;
const PARENT_ROUTE = "bots/story/doomvault/01-doom-vault-a.ts";

// Every link is one temp counter off a named Grimmer. The three XV/XX/XXV links
// ask for nothing at all — they are the chain's own progress markers.
type Link = {
  quest: number;
  item: number;
  need: number;
  monster: string;
  cell?: string;
  timeout?: number;
};

const LINKS: Link[] = [
  { quest: 2972, item: 18164, need: 8, monster: "Grimmer Soldier" },
  { quest: 2973, item: 18167, need: 10, monster: "Grimmer Fighter" },
  { quest: 2975, item: 18169, need: 13, monster: "Grimmer Lich" },
  { quest: 2976, item: 18171, need: 30, monster: "Weeping Spyball" },
  { quest: 2977, item: 18166, need: 8, monster: "Grimmer Ectomancer" },
  { quest: 2978, item: 18152, need: 1, monster: "Grimmer Shelleton" },
  { quest: 2979, item: 18167, need: 9, monster: "Grimmer Fighter" },
  { quest: 2980, item: 18168, need: 13, monster: "Grimmer Fire Mage" },
  { quest: 2984, item: 18169, need: 6, monster: "Grimmer Lich" },
  { quest: 2985, item: 18171, need: 15, monster: "Weeping Spyball" },
  { quest: 2986, item: 18167, need: 10, monster: "Grimmer Fighter" },
  { quest: 2987, item: 18169, need: 13, monster: "Grimmer Lich" },
  { quest: 2988, item: 18167, need: 10, monster: "Grimmer Fighter" },
  { quest: 2989, item: 18171, need: 35, monster: "Weeping Spyball" },
  { quest: 2990, item: 0, need: 0, monster: "" },
  { quest: 2991, item: 18170, need: 10, monster: "Grimmer Shelleton" },
  { quest: 2992, item: 18164, need: 8, monster: "Grimmer Soldier" },
  { quest: 2993, item: 18169, need: 6, monster: "Grimmer Lich" },
  { quest: 2994, item: 18169, need: 13, monster: "Grimmer Lich" },
  { quest: 2995, item: 0, need: 0, monster: "" },
  { quest: 2996, item: 18168, need: 12, monster: "Grimmer Fire Mage" },
  { quest: 2997, item: 18167, need: 6, monster: "Grimmer Fighter" },
  { quest: 2998, item: 18166, need: 3, monster: "Grimmer Ectomancer" },
  { quest: 2999, item: 18164, need: 12, monster: "Grimmer Soldier" },
  { quest: 3000, item: 0, need: 0, monster: "" },
  // The finale is a solo fight in its own room, and it runs past the default
  // ceiling.
  { quest: 3004, item: 18163, need: 1, monster: "Undead Raxgore", cell: "r26", timeout: 1800 },
];

function takeLink(link: Link): void {
  if (bot.quest(link.quest).done()) return;

  // A chain link asks for nothing: it is accepted and handed straight back.
  if (link.monster === "") {
    bot.questPlan(link.quest, {});
    return;
  }

  // The Grim Key is the one requirement that lives in the bag rather than in the
  // temp counters, so it is farmed from the backpack.
  const source = link.item === 18152 ? "inventory" : "temp";
  const handlers: QuestPlanHandlers = {};
  handlers[String(link.item)] = [
    {
      farm: {
        item: link.item,
        monster: link.monster,
        map: MAP,
        cell: link.cell,
        source,
        timeout: link.timeout,
      },
    },
  ];
  bot.questPlan(link.quest, handlers);
}

/// The map the client says it is on, lowercase — a join the server refuses
/// answers by putting the character somewhere else entirely.
function where(): string {
  return String((bot.me() as { map?: string }).map || "").toLowerCase();
}

if (!bot.quest(LAST).done()) {
  if (!bot.quest(PARENT).done()) {
    stopRun(
      "doom vault b: Doom Vault A is not finished (quest " + PARENT + ") — run " + PARENT_ROUTE + " first"
    );
  }

  // Doom Vault B is a locked map and A's chapter quests do not open it. The
  // server's gate is the Endless Bridge To Nowhere — the screens past 36 of
  // Doom Vault A, walked to the Death Screen once — and a join without it is not
  // refused with an error: it is answered by dropping the character in Battleon.
  // Left alone, every rung below pays for that round trip. Ask once and say it.
  bot.travel(MAP);
  const landed = where();
  if (landed !== MAP) {
    stopRun(
      "doom vault b: the join was answered by " +
        (landed === "" ? "an empty map" : landed) +
        " instead of " +
        MAP +
        " — Doom Vault B stays locked until the Endless Bridge To Nowhere (the screens past 36 of Doom Vault A) is taken to its Death Screen once by hand. No Skua script covers that walk, so it is not a bug in this bot."
    );
  }

  for (const link of LINKS) {
    takeLink(link);
  }

  if (!bot.quest(LAST).done()) {
    stopRun(
      "doom vault b: chapter walked and quest " + LAST + " is not done — slot " + SLOT + " is at " + (bot.questValue(SLOT) as number)
    );
  }
  bot.notify("Doom Vault (B): complete, " + (bot.questValue(SLOT) as number) + "/26");
}
