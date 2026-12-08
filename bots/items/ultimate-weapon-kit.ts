/// name: Ultimate Weapon Kit
/// desc: Farm Ultimate Weapon Kits (quest 2163, Iwak Temper) and unlock the 2162 and 2136 kit quests first. Refs' UltimateWeaponKit, with a plateau stop instead of a fixed cap.
///
/// The reference farms this to ten thousand because the kit's own cap is the
/// only ceiling it trusts. A script has no argument list here, so the stop is the
/// one the game reports: a turn-in that does not raise the count twice running is
/// a full bag or a full stack, and either is the answer.
///
/// 2163 pays a kit row plus Bright Aura, Spirit Orb and Loyal Spirit Orb, so the
/// BLoD bot already runs this quest for auras; this one names the kit as its
/// reward and is the standalone farm for it.

const KIT = 12652;
const BASIC_KIT = 12503;
const ADVANCED_KIT = 12544;

const ULTIMATE_QUEST = 2163;
const ADVANCED_QUEST = 2162;
const BASIC_QUEST = 2136;

// Two dry turn-ins in a row is the cap, not a stuck plan.
const DRY_TURNINS = 2;


// 2136 Basic Weapon Kit: the hammer is the one permanent requirement.
const BASIC_HANDLERS: QuestPlanHandlers = {
  "54": [{ farm: { item: 54, monster: "*", cell: "Forest3", map: "forest" } }],
  "12498": [{ farm: { item: 12498, monster: "Horc Noob", map: "noobshire", source: "temp" } }],
  "12499": [{ farm: { item: 12499, monster: "Bronze Draconian", map: "lair", source: "temp" } }],
  "12500": [{ farm: { item: 12500, monster: "Rock", map: "bloodtusk", source: "temp" } }],
  "12501": [{ farm: { item: 12501, monster: "Golden Scarab", map: "pyramid", source: "temp" } }],
  "12502": [{ farm: { item: 12502, monster: "Scarecrow", cell: "Crop1", map: "farm", source: "temp" } }],
  "6925": [{ farm: { item: 6925, monster: "Mummy", map: "pyramid", source: "temp" } }],
};

// 2162 Advanced Weapon Kit.
const ADVANCED_HANDLERS: QuestPlanHandlers = {
  "12537": [{ farm: { item: 12537, monster: "Dai Tengu", map: "hachiko", source: "temp" } }],
  "12538": [{ farm: { item: 12538, monster: "LeatherWing", cell: "Path1", map: "pines", source: "temp" } }],
  "12539": [{ farm: { item: 12539, monster: "Chaos Vampire Knight", cell: "r4", map: "lycan", source: "temp" } }],
  "12540": [{ farm: { item: 12540, monster: "Cyclops Warlord", map: "faerie", source: "temp" } }],
  "12541": [{ farm: { item: 12541, monster: "Lich of the Stone", map: "darkoviaforest", source: "temp" } }],
  "12542": [{ farm: { item: 12542, monster: "Lightning Ball", map: "airstorm", source: "temp" } }],
  "12543": [{ farm: { item: 12543, monster: "Tomb Robber", cell: "r3", map: "sandport", source: "temp" } }],
  "2941": [{ farm: { item: 2941, monster: "Chaos Lycan", cell: "c3", map: "safiria" } }],
};

// 2163 Ultimate Weapon Kit. The warhammer is permanent; everything else is a
// temp counter off one room.
const ULTIMATE_HANDLERS: QuestPlanHandlers = {
  "12641": [{ farm: { item: 12641, monster: "Kitsune", cell: "Boss", map: "kitsune", source: "temp", timeout: 900 } }],
  "12642": [{ farm: { item: 12642, monster: "Greenguard Dragon", cell: "Boss", map: "greendragon", source: "temp" } }],
  "12643": [{ farm: { item: 12643, monster: "Chaos Sphinx", cell: "r7", map: "sandcastle", source: "temp", timeout: 900 } }],
  "12644": [{ farm: { item: 12644, monster: "Rock Roc", cell: "Enter", map: "roc", source: "temp" } }],
  "12645": [{ farm: { item: 12645, monster: "Grand Inquisitor", cell: "m14", map: "citadel", source: "temp", timeout: 900 } }],
  "12646": [{ farm: { item: 12646, monster: "ProtoSartorium", cell: "Boss", map: "crashsite", source: "temp", timeout: 900 } }],
  "12647": [{ farm: { item: 12647, monster: "Harpy", map: "djinn", source: "temp" } }],
  "5752": [{ farm: { item: 5752, monster: "Earth Elemental", cell: "r2", map: "dragonplane" } }],
};

function held(id: number): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

function owns(idOrName: number | string): boolean {
  const record = bot.itemState(idOrName) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

/// A kit quest unlocks the next one by being finished once, so the ladder is
/// walked in order and only when the rung above it is still closed.
function unlock(): void {
  if (bot.quest(ULTIMATE_QUEST).available() === true) return;

  if (bot.quest(ADVANCED_QUEST).available() !== true) {
    if (!owns(BASIC_KIT)) {
      bot.notify("Ultimate Weapon Kit: unlocking 2136 Basic");
      bot.questPlan(BASIC_QUEST, BASIC_HANDLERS, { choice: BASIC_KIT });
      if (!owns(BASIC_KIT)) {
        stopRun("ultimate weapon kit: 2136 turned in without a Basic Weapon Kit");
      }
    }
    bot.notify("Ultimate Weapon Kit: unlocking 2162 Advanced");
    bot.questPlan(ADVANCED_QUEST, ADVANCED_HANDLERS, { choice: ADVANCED_KIT });
    if (!owns(ADVANCED_KIT)) {
      stopRun("ultimate weapon kit: 2162 turned in without an Advanced Weapon Kit");
    }
  }

  if (bot.quest(ULTIMATE_QUEST).available() !== true) {
    stopRun(
      "ultimate weapon kit: 2163 is still closed after the 2136 and 2162 kits, so this character is short of a level or a saga the chain reads"
    );
  }
}

unlock();

let kits = held(KIT);
let dry = 0;
let rounds = 0;
bot.notify("Ultimate Weapon Kit: starting at " + kits);

while (dry < DRY_TURNINS) {
  const before = held(KIT);
  bot.questPlan(ULTIMATE_QUEST, ULTIMATE_HANDLERS, { choice: KIT });
  // The kit can land on the floor instead of the bag.
  if (held(KIT) <= before) bot.pickupNow(KIT);
  rounds += 1;

  if (held(KIT) > before) {
    dry = 0;
    kits = held(KIT);
    bot.notify("Ultimate Weapon Kit: " + kits);
  } else {
    dry += 1;
    if (dry >= DRY_TURNINS) {
      bot.notify(
        "Ultimate Weapon Kit: stopped at " +
          held(KIT) +
          " — " +
          DRY_TURNINS +
          " turn-ins in a row paid no kit, which is the bag or the stack being full"
      );
    }
  }
}

if (held(KIT) < 1) {
  stopRun("ultimate weapon kit: " + rounds + " turn-ins of 2163 and no kit in the bag");
}
