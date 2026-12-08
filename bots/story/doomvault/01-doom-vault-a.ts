/// name: Doom Vault (A)
/// desc: The eighteen links of Doom Vault A — slot 126 rungs 1 to 18 — through the Grim Underdungeon to the King himself.

const MAP = "doomvault";
const SLOT = 126;
const LAST = 3008;

// Rounds of fighting with nothing gained before the run calls it stuck.
const STALL_ROUNDS = 60;

// Every link is one temp counter, and the reference pins each one's source by
// its map instance id (`HuntMonsterMapID`). The id is what the dungeon's own data
// calls the monster; the cell is only where the reference stands to fight it, and
// is given for the three links that sit behind a cutscene plus the two bosses.
type Link = {
  quest: number;
  item: number;
  need: number;
  id?: number;
  cell?: string;
  label: string;
};

const LINKS: Link[] = [
  { quest: 2952, item: 18018, need: 5, id: 1, label: "Soldier Slain" },
  { quest: 2953, item: 18019, need: 6, id: 4, label: "Fighter Slain" },
  { quest: 2954, item: 18020, need: 10, id: 6, label: "Mage Slain" },
  { quest: 2955, item: 18021, need: 8, id: 13, cell: "r8", label: "Shelleton Slain" },
  { quest: 2965, item: 18022, need: 6, id: 18, cell: "r10", label: "Spyball Slain" },
  // The reference fights this one as a wildcard in its own room rather than by
  // instance, so it carries a cell and no id.
  { quest: 2966, item: 18023, need: 1, cell: "r14", label: "Hand of the Princess" },
  { quest: 2967, item: 18024, need: 10, id: 22, label: "Ectomancer Slain" },
  { quest: 2968, item: 18025, need: 1, id: 25, label: "Stone Key" },
  { quest: 2969, item: 18026, need: 50, id: 30, label: "Grim Soul" },
  { quest: 2970, item: 18027, need: 1, id: 34, label: "Princess Key" },
  { quest: 2971, item: 18028, need: 1, id: 37, cell: "r24", label: "Angler Slain" },
  { quest: 2974, item: 18029, need: 5, id: 38, label: "Mage Slain" },
  { quest: 2981, item: 18030, need: 3, id: 45, label: "Lich Slain" },
  { quest: 2982, item: 18031, need: 7, id: 48, label: "Fighter Slain" },
  { quest: 2983, item: 18032, need: 3, id: 51, label: "Ectomancer Slain" },
  { quest: 3006, item: 18033, need: 3, id: 54, label: "Shelleton Slain" },
  { quest: 3007, item: 18034, need: 1, id: 58, label: "Raxgore's Key" },
  { quest: 3008, item: 18035, need: 1, id: 60, cell: "r36", label: "King Slayer" },
];

function shards(item: number): number {
  return (bot.itemState(item) as { qty: number }).qty;
}

function takeLink(link: Link): void {
  if (bot.quest(link.quest).done()) return;

  const quest = bot.quest(link.quest);
  if (quest.active() !== true) quest.accept();

  let before = shards(link.item);
  let stalled = 0;
  while (shards(link.item) < link.need) {
    if (stalled >= STALL_ROUNDS) {
      stopRun(
        "doom vault a: quest " +
          link.quest +
          " is at " +
          shards(link.item) +
          "/" +
          link.need +
          " " +
          link.label +
          " after " +
          STALL_ROUNDS +
          " rounds — the instance id " +
          link.id +
          " is not in " +
          MAP +
          (link.cell === undefined ? "" : " " + link.cell)
      );
    }
    try {
      // The reference's own selector: the map instance id, with no cell so the
      // lookup covers the whole room rather than one spot. The farm picks the
      // cell that holds that instance.
      bot.farm({
        item: link.item,
        qty: link.need,
        monster: "*",
        id: link.id,
        map: MAP,
        cell: link.cell,
        source: "temp",
        timeout: 900,
      });
    } catch (error) {
      // The room did not list that instance — the id is the map's data, not a
      // promise that the spawn is up. Fight the cell's own spawns for a round
      // and read the counter again.
      bot.farm({
        item: link.item,
        qty: link.need,
        monster: "*",
        map: MAP,
        cell: link.cell,
        source: "temp",
        timeout: 900,
      });
    }
    if (shards(link.item) > before) {
      stalled = 0;
      before = shards(link.item);
    } else {
      stalled += 1;
    }
  }

  if (quest.ready() !== true) {
    stopRun(
      "doom vault a: quest " + link.quest + " holds " + link.need + " " + link.label + " and will not take them"
    );
  }
  quest.turnIn();
}

if (!bot.quest(LAST).done()) {
  for (const link of LINKS) {
    takeLink(link);
  }

  if (!bot.quest(LAST).done()) {
    stopRun(
      "doom vault a: chapter walked and quest " + LAST + " is not done — slot " + SLOT + " is at " + (bot.questValue(SLOT) as number)
    );
  }
  bot.notify("Doom Vault (A): complete, " + (bot.questValue(SLOT) as number) + "/18");
}
