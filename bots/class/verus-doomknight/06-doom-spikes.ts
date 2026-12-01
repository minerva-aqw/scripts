/// name: Verus DoomKnight - Doom Spikes
/// desc: Quest 9418: molars, dentures and the Sea Voice fight; the two Void merge pieces must already be in the bag.

const QUEST = 9418;
const SEA = "seavoice";

// Five teeth and three fangs are merged at the Void's merge shop (1406) for 50
// Void Energy and a Gold Voucher 500k each. This bot does not farm that
// currency, so a character without the pieces stops here instead of after the
// long part of the quest.
const MERGE = [
  { id: 80504, name: "Xyfrag's Slimy Tooth", need: 5 },
  { id: 80505, name: "Nerfkitten's Fang", need: 3 },
];

// Quest 9418 asks for ten of the Sea Voice's drop.
const MAW = 80507;
const MAW_NEED = 10;

function have(id: number): number {
  return (bot.itemState(id) as { qty: number }).qty;
}

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 80);

  for (const piece of MERGE) {
    const ready = bot.ensureItemState(piece.id, piece.need) as {
      ok: boolean;
      item: { qty: number };
    };
    if (!ready.ok) {
      stopRun(
        "verus doomknight: 9418 wants " +
          piece.need +
          " " +
          piece.name +
          " and this character holds " +
          ready.item.qty +
          "; merge it at the Void's merge shop for 50 Void Energy and a Gold Voucher 500k"
      );
    }
  }

  if (have(MAW) < MAW_NEED) {
    // The Voice in the Sea kills through its charge unless Vigil is on; the
    // fight below is the Sea Voice chapter's own, with the same rule.
    const ready = bot.ensureItemState("Vigil", 1) as { ok: boolean };
    if (!ready.ok) {
      bot.travel(SEA);
      const bought = bot.buyItemState(2320, "Vigil", 10) as { ok: boolean; status: string };
      if (!bought.ok) throw new Error("buy Vigil from shop 2320: " + bought.status);
    }
    const equipped = bot.equip("Vigil") as { ok: boolean; status: string };
    if (!equipped.ok) throw new Error("equip Vigil: " + equipped.status);
  }

  bot.questPlan(QUEST, {
    "80506": [
      { farm: { item: 80506, monster: "DoomKitten", map: "doomkitten", timeout: 900 } },
    ],
    "80508": [
      { farm: { item: 80508, monster: "Deadly Duo", map: "infernalarena", timeout: 1800 } },
    ],
    "80507": [
      {
        farm: {
          item: MAW,
          monster: "Voice in the Sea",
          map: SEA,
          timeout: 1800,
          rules: [{ when: { anim: "You will not resist" }, use: "potion", cooldownMs: 0 }],
        },
      },
    ],
  });

  bot.notify("Verus DoomKnight: Doom Spikes done");
}
