/// name: Timestream
/// desc: Complete Timestream, the third chapter of the Shadows of War saga: nine spacetime energies, the rift, and ShadowKnight Gar.

const STREAM = "timestream";
const LAST = 6867;

const ENERGY = 48356;
const RIFT = 48357;
const GAR = 48358;

// Slot 304 17-19.
if (!bot.quest(LAST).done()) {
  bot.questPlan(6865, {
    "48356": [
      { farm: { item: ENERGY, monster: "Spacetime Energy", map: STREAM, source: "temp", pickup: ENERGY } },
    ],
  });

  bot.questPlan(6866, {
    "48357": [{ gather: { id: 6394, map: STREAM } }],
  });

  bot.questPlan(6867, {
    "48358": [{ farm: { item: GAR, monster: "ShadowKnight Gar", map: STREAM, source: "temp", pickup: GAR } }],
  });

  bot.notify("Timestream: Gar down, the saga continues at Granite Cove");
}
