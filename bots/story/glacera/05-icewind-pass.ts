/// name: Glacera - Icewind Pass
/// desc: Complete the Icewind Pass chapter of the Glacera saga: the pass to Karok and the four Icewind War medal quests (5587-5601).

const SLOT = 225;
const PASS = "icewindpass";
const WAR = "icewindwar";

function behind(value: number): boolean {
  return (bot.questValue(SLOT) as number) >= value;
}

/// One temp drop off one monster, keyed by the requirement it fills.
function kill(
  quest: number,
  value: number,
  req: number,
  monster: string,
  map: string,
  timeout?: number
): void {
  if (behind(value)) return;
  const handlers: QuestPlanHandlers = {};
  handlers[String(req)] = [
    timeout
      ? { farm: { item: req, monster: monster, map: map, source: "temp", timeout: timeout } }
      : { farm: { item: req, monster: monster, map: map, source: "temp" } },
  ];
  bot.questPlan(quest, handlers);
}

// Where is Karok?
if (!behind(1)) {
  bot.questPlan(5587, { "37926": [{ gather: { id: 5074, map: PASS } }] });
}
// Cloaking Spell
kill(5588, 2, 37927, "Glacial Elemental", PASS);

// Splattered Mana.
if (!behind(3)) {
  bot.questPlan(5589, {
    "37928": [{ gather: { id: 5075, map: PASS } }],
    "37929": [{ farm: { item: 37929, monster: "Glacial Elemental", map: PASS, source: "temp" } }],
  });
}

// Dispell the Spell
kill(5590, 4, 37930, "Polar Golem", PASS);
// Catch Up to Karok
kill(5591, 5, 37931, "Frost Invader", PASS);
// Blast the Frostspawn Symbiote
kill(5592, 6, 37932, "Frostspawn Symbiote", PASS, 900);
// Keep Going!
kill(5593, 7, 37933, "Frost Invader", PASS);
// Take it Down
kill(5594, 8, 37934, "Frostspawn Horror", PASS, 900);

// The last links of this chapter all sit on ladder value 9 or 10, and the
// chapter's own side quests carry no ladder value at all, so everything below
// runs while 5601 is still unset: one pass, and a rerun skips the whole tail.
if (!behind(10)) {
  // Keep the Frostspawn Away!
  bot.questPlan(5595, {
    "37936": [{ farm: { item: 37936, monster: "Frost Invader", map: PASS, source: "temp" } }],
    "37935": [{ farm: { item: 37935, monster: "Frostspawn Troll", map: PASS, source: "temp" } }],
  });
  // Take a Break from Fighting
  bot.questPlan(5596, {
    "37937": [{ farm: { item: 37937, monster: "Polar Golem", map: PASS, source: "temp" } }],
    "37938": [{ farm: { item: 37938, monster: "Glacial Elemental", map: PASS, source: "temp" } }],
  });

  // The four Icewind War quests: both sides pay medals, and each quest is one
  // medal row, so they are taken one at a time.
  bot.questPlan(5597, {
    "37998": [{ farm: { item: 37998, monster: "Glaceran Defender", map: WAR, source: "temp" } }],
  });
  bot.questPlan(5598, {
    "37997": [{ farm: { item: 37997, monster: "Glaceran Defender", map: WAR, source: "temp" } }],
  });
  bot.questPlan(5599, {
    "37999": [{ farm: { item: 37999, monster: "Frost Invader", map: WAR, source: "temp" } }],
  });
  bot.questPlan(5600, {
    "38000": [{ farm: { item: 38000, monster: "Frost Invader", map: WAR, source: "temp" } }],
  });

  // What is THAT?
  bot.questPlan(5601, {
    "38001": [{ farm: { item: 38001, monster: "Soricomorpha", map: WAR, source: "temp", timeout: 1800 } }],
  });
}

if (behind(10)) bot.notify("Glacera: Icewind Pass is clear");
