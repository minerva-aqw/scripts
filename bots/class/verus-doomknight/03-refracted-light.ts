/// name: Verus DoomKnight - Refracted Light
/// desc: Quest 9413: two 150-drop farm maps and the Dark Legion Paladin, then the Gold Hammer Chip off a tower boss that has to be re-entered for, then Chaos Artix.

const QUEST = 9413;

const GOLD = 80487;
const TOWER = "noxustower";
const GOLD_BOSS = "General Goldhammer";
// The tower's own quest for him. The chip drops for 9413 (aqwwiki: "dropped
// during and used in the Refracted Light quest"), but a floor boss in this map
// belongs to the floor's quest, so that one is taken too when the server allows.
const HAMMER_TIME = 6550;
const LEAVE = "battleon";
const ATTEMPTS = 12;

function held(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

/// The Gold Hammer Chip: one boss spawn per tower instance, which is why a plain
/// farm of him burns its window — the run kills him, the room has nothing to
/// respawn, and six hundred seconds pass over an empty floor. Every attempt
/// therefore leaves the tower and comes back, which is the same thing Skua's
/// `HuntMonster` does when it rejoins between kills.
function goldHammer(timeout: number): void {
  for (let attempt = 1; attempt <= ATTEMPTS && held(GOLD) < 1 && !bot.ShouldExit; attempt++) {
    bot.travel(LEAVE);
    try {
      bot.farm({
        item: GOLD,
        qty: 1,
        monster: GOLD_BOSS,
        map: TOWER,
        // Its own deadline per entry; the no-progress clock is off, because an
        // empty floor is what the next entry is for.
        noProgressTimeout: 0,
        timeout: timeout,
      });
    } catch (error) {
      // A dry entry is the next entry's reason, not the end of the run.
    }
    if (held(GOLD) < 1) {
      bot.notify("Verus DoomKnight: Gold Hammer Chip — entry " + attempt + "/" + ATTEMPTS);
    }
  }
}

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 60);

  // The chip only drops while 9413 is open, so the quest comes first and the
  // boss after it — the opposite order spends the tower on a floor that cannot
  // pay.
  const quest = bot.quest(QUEST);
  if (quest.active() !== true && quest.ready() !== true) quest.accept();
  const hammer = bot.quest(HAMMER_TIME);
  if (hammer.done() !== true && hammer.active() !== true) {
    try {
      hammer.accept();
    } catch (error) {
      // Not offered (level or saga gate): the chip still drops for 9413.
    }
  }

  if (held(GOLD) < 1) {
    goldHammer(300);
    if (held(GOLD) < 1) {
      stopRun(
        "verus doomknight: the " +
          GOLD_BOSS +
          " paid no Gold Hammer Chip in " +
          ATTEMPTS +
          " tower entries — the boss may need its floor quest ('Hammer Time', " +
          HAMMER_TIME +
          ") or the tower's earlier screens finished"
      );
    }
    bot.notify("Verus DoomKnight: Gold Hammer Chip in the bag");
  }

  // The two 150-drop maps and the paladin. The chip is already in the bag, so its
  // handler is only here to answer a client that still reads it short — it farms
  // the same boss by the same entries rather than a dead window.
  bot.questPlan(QUEST, {
    "80484": [{ farm: { item: 80484, monster: "Shadowflame Paladin", map: "brightshadow" } }],
    "80485": [{ farm: { item: 80485, monster: "Paladin Fiend", map: "fiendshard" } }],
    "80486": [{ farm: { item: 80486, monster: "Dark Legion Paladin", map: "legionarena" } }],
    "80487": [
      { farm: { item: GOLD, monster: GOLD_BOSS, map: TOWER, noProgressTimeout: 0, timeout: 300 } },
    ],
    "80488": [{ farm: { item: 80488, monster: "Chaos Artix", map: "chaoslab" } }],
  });

  bot.notify("Verus DoomKnight: Refracted Light done");
}
