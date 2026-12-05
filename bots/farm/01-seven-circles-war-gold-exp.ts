/// name: Seven Circles War - Gold & EXP
/// desc: Run the whole Seven Circles War chain to The Beast, then loop the Wrath Guard quests — Guards of Wrath, War Medals and Mega War Medals — until level 100 and 100M gold.

const CIRCLES = "sevencircles";
const WAR = "sevencircleswar";

// The saga's own chain slot: it holds the highest value turned in, so a value
// below the slot is done and a re-entered file skips it.
// Values 11 through 20. The last five are the ones the Penance shop sits behind:
// Treachery is 18, so stopping at the Violence guards at 15 leaves 7988 shut.
const SLOT = 395;
const WAR_READY = 20;

// The level/gold floor the run stops at. AQW caps level at 100, so past that
// only the gold condition is still open.
const LEVEL = 100;
const GOLD = 100000000;

// The grind is three quests fed by the same kills: Guards of Wrath pays 15 000
// exp for twelve Wrath Guards, the most a war quest gives per kill, and War
// Medals (5) and Mega War Medals (3) fill off those same guards for 3 500 and
// 6 000 gold. One round of twelve kills turns all three in.
const GRIND_QUESTS = [7979, 7980, 7981];
const GRIND_MONSTER = "Wrath Guard";
const GRIND_COUNT = 12;

function chainQuest(
  value: number,
  quest: number,
  handlers: QuestPlanHandlers,
  opts?: QuestPlanOpts
): void {
  if ((bot.questValue(SLOT) as number) >= value) return;
  bot.questPlan(quest, handlers, opts);
}

if ((bot.questValue(SLOT) as number) < WAR_READY) {
  // Circles I-IV, the Undead prison below the war map.
  chainQuest(1, 7968, {
    "59919": [{ farm: { item: 59919, monster: "Limbo Guard", map: CIRCLES, source: "temp" } }],
  });

  chainQuest(2, 7969, {
    "59920": [{ farm: { item: 59920, monster: "Luxuria Guard", map: CIRCLES, source: "temp" } }],
  });

  // The three auras drop in fixed cells, so the handler pins them.
  chainQuest(3, 7970, {
    "59921": [{ farm: { item: 59921, monster: "Limbo Guard", map: CIRCLES, cell: "r2", pad: "Left", source: "temp" } }],
    "59922": [{ farm: { item: 59922, monster: "Luxuria Guard", map: CIRCLES, cell: "r3", pad: "Left", source: "temp" } }],
    "59923": [{ farm: { item: 59923, monster: "Limbo Guard", map: CIRCLES, cell: "r2", pad: "Left", source: "temp" } }],
  });

  chainQuest(4, 7971, {
    "59924": [{ farm: { item: 59924, monster: "Luxuria", map: CIRCLES, source: "temp" } }],
  });

  // The mud is a map object, not a drop: 8206 is the id the map's own
  // getMapItem call passes, not the requirement id 59925.
  chainQuest(5, 7972, {
    "59925": [{ gather: { id: 8206, map: CIRCLES } }],
  });

  chainQuest(6, 7973, {
    "59926": [{ farm: { item: 59926, monster: "Gluttony Guard", map: CIRCLES, source: "temp" } }],
  });

  chainQuest(7, 7974, {
    "59927": [{ farm: { item: 59927, monster: "Gluttony", map: CIRCLES, source: "temp" } }],
  });

  chainQuest(8, 7975, {
    "59928": [{ farm: { item: 59928, monster: "Avarice Guard", map: CIRCLES, source: "temp" } }],
  });

  chainQuest(9, 7976, {
    "59929": [{ farm: { item: 59929, monster: "Limbo Guard", map: CIRCLES, source: "temp" } }],
    "59930": [{ farm: { item: 59930, monster: "Luxuria Guard", map: CIRCLES, source: "temp" } }],
    "59931": [{ farm: { item: 59931, monster: "Gluttony Guard", map: CIRCLES, source: "temp" } }],
    "59932": [{ farm: { item: 59932, monster: "Avarice Guard", map: CIRCLES, source: "temp" } }],
  });

  chainQuest(10, 7977, {
    "59933": [{ farm: { item: 59933, monster: "Avarice", map: CIRCLES, source: "temp" } }],
  });

  // The war map. Every quest here pays a reward, so the turn-in takes index 0.
  chainQuest(11, 7979, {
    "60042": [{ farm: { item: 60042, monster: "Wrath Guard", map: WAR, source: "temp" } }],
  }, { choice: 0 });

  chainQuest(12, 7982, {
    "60045": [{ farm: { item: 60045, monster: "Wrath", map: WAR, source: "temp" } }],
  }, { choice: 0 });

  chainQuest(13, 7983, {
    "60046": [{ farm: { item: 60046, monster: "Heresy Guard", map: WAR, source: "temp" } }],
  }, { choice: 0 });

  chainQuest(14, 7984, {
    "60047": [{ farm: { item: 60047, monster: "Violence's Gatekeeper", map: WAR, source: "temp" } }],
  }, { choice: 0 });

  chainQuest(15, 7985, {
    "60048": [{ farm: { item: 60048, monster: "Violence Guard", map: WAR, source: "temp" } }],
  }, { choice: 0 });

  chainQuest(16, 7986, {
    "60049": [{ farm: { item: 60049, monster: "Geryon", map: WAR, timeout: 900, source: "temp" } }],
  });

  chainQuest(17, 7987, {
    "60050": [{ farm: { item: 60050, monster: "Violence", map: WAR, timeout: 1800, source: "temp" } }],
  }, { choice: 0 });

  // Treachery: the guard count, then the lord. These two are what the Penance
  // merge's 7988 gate is actually waiting on.
  chainQuest(18, 7988, {
    "60051": [{ farm: { item: 60051, monster: "Treachery Guard", map: WAR, count: 12, source: "temp" } }],
  }, { choice: 0 });

  chainQuest(19, 7989, {
    "60052": [{ farm: { item: 60052, monster: "Treachery", map: WAR, timeout: 1800, source: "temp" } }],
  }, { choice: 0 });

  // The Beast is the saga's once-only finale: done reads the chain slot, so a
  // finished character skips it.
  chainQuest(20, 7990, {
    "60053": [{ farm: { item: 60053, monster: "The Beast", map: WAR, timeout: 1800, source: "temp" } }],
  });
}

// The grind: the three quests are swept from the tick, so each turns itself in
// the moment its counter fills and takes itself again, while the loop below
// counts levels. `interval: 0` sweeps before every call, so a round never kills
// into a counter that is already full. The medals are floor drops, not temp
// counters, so the kill claims them or the 7980/7981 rows never fill.
const WAR_MEDAL = 60043;
const MEGA_WAR_MEDAL = 60044;
let me = bot.me() as { level: number; gold: number };
if (me.level < LEVEL || me.gold < GOLD) {
  bot.travel(WAR);
  bot.travel(WAR, findMonsterCell(GRIND_MONSTER, WAR));
  bot.quest.register(GRIND_QUESTS, { choice: 0, interval: 0 });
  try {
    while (!bot.ShouldExit && (me.level < LEVEL || me.gold < GOLD)) {
      bot.kill({ monster: GRIND_MONSTER, count: GRIND_COUNT, pickup: [WAR_MEDAL, MEGA_WAR_MEDAL] });
      me = bot.me() as { level: number; gold: number };
    }
  } finally {
    bot.quest.unregister(GRIND_QUESTS);
  }
}

bot.notify("Seven Circles War: level " + LEVEL + " and " + GOLD + " gold reached");
