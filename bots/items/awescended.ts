/// name: Awescended
/// desc: Farm 50 Bin Jett's Salvaged Armor Parts, turn in Awe-scention (8042, consuming the five pieces) and buy the Awescended set at shop 1994 in museum. Needs level 100 and quests 8035-8041 done.

const QUEST = 8042;
const PREV = 8041;
const LEVEL = 100;
const PART = 60687;
const PARTS = 50;
const MONSTER = "Ektorax";
const FARM_MAP = "ectocave";
const MUSEUM = "museum";
const SHOP = 1994;

const SET = ["Awescended", "Awescended Omni Armblades", "Awescended Omni Cowl", "Awescended Omni Wings"];

// Every piece has its own bot; 8042 consumes all five on turn-in, so each run
// of this file is one more copy of the set.
const PIECES = [
  { id: 29374, name: "Armor of Awe", file: "bots/items/awe-armor/armor-of-awe.ts" },
  { id: 29376, name: "Helm of Awe", file: "bots/items/awe-armor/helm-of-awe.ts" },
  { id: 45253, name: "Sepulchure's Original Helm", file: "bots/items/sepulchures-original-helm.ts" },
  { id: 47836, name: "Arch DoomKnight", file: "bots/class/arch-doomknight.ts" },
  { id: 25282, name: "Original Drakath Armor", file: "bots/items/drakaths-armor.ts" },
];

function owns(name: string): boolean {
  const record = bot.itemState(name) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function setHeld(): boolean {
  for (const name of SET) {
    if (!owns(name)) return false;
  }
  return true;
}

if (setHeld()) {
  bot.notify("Awescended: set already in the bag");
} else {
  requireLevel("awescended", LEVEL);
  if (!bot.quest(PREV).done()) {
    stopRun("awescended: quest 8041 is not done; run bots/items/vadens-helm.ts, bots/items/valoths-cannon.ts, bots/story/djinn-gate/, bots/items/fortitude-hubris.ts, bots/items/shadow-dragon-defender.ts and bots/items/silver-exalted-paladin.ts first");
  }

  for (const piece of PIECES) {
    const ready = bot.ensureItemState(piece.id, 1) as { ok: boolean };
    if (!ready.ok) {
      stopRun(
        "awescended: 8042 consumes " +
          piece.name +
          " and this character holds none; run " +
          piece.file +
          " first"
      );
    }
  }

  if (!bot.quest(QUEST).done()) {
    bot.questPlan(QUEST, {
      [String(PART)]: [
        {
          farm: {
            item: PART,
            monster: MONSTER,
            map: FARM_MAP,
            pickup: [PART],
          },
        },
      ],
    });
  }

  let reached = false;
  for (let i = 0; i < SET.length; i += 1) {
    const name = SET[i];
    if (owns(name)) continue;

    // A shop answers only in its own map. The index loop is deliberate: an
    // `owns` call inside filter/map/forEach runs under a native frame and the
    // engine refuses to park there ("this call cannot be suspended").
    if (!reached) {
      bot.travel(MUSEUM);
      reached = true;
    }

    const trade = bot.buyItemState(SHOP, name, 1) as { status: string; moved: number };
    if (trade.moved < 1) {
      stopRun("awescended: shop " + SHOP + " answered " + trade.status + " for " + name);
    }
  }

  bot.notify("Awescended: set in the bag");
}
