/// name: Verus DoomKnight - Doom Spikes
/// desc: Quest 9418: molars, dentures and the Sea Voice fight; the two Void merge pieces are merged from Void Energy and vouchers.

const QUEST = 9418;
const SEA = "seavoice";

// Five teeth and three fangs are merged at the Void's merge shop (1406) for 50
// Void Energy and a Gold Voucher 500k each; the shop sells the voucher for
// 500,000 gold.
const VOID = "thevoid";
const VOID_SHOP = 1406;
const VOID_ENERGY = "Void Energy";
const ENERGY_PER_PIECE = 50;
const VOUCHER = 61043;
const VOUCHER_GOLD = 500000;
const NINJA = "Ninja";
const MERGE = [
  { id: 80504, name: "Xyfrag's Slimy Tooth", need: 5 },
  { id: 80505, name: "Nerfkitten's Fang", need: 3 },
];

// Quest 9418 asks for ten of the Sea Voice's drop.
const MAW = 80507;
const MAW_NEED = 10;

function held(idOrName: number | string): number {
  const stack = bot.itemState(idOrName) as { qty?: number };
  return stack.qty || 0;
}

// Merge rows take their materials from the bag, so a banked stack is withdrawn
// before it is counted.
function heldReady(idOrName: number | string, need: number): number {
  const ready = bot.ensureItemState(idOrName, need) as { item: { qty?: number } };
  return ready.item.qty || 0;
}

// The shortfall is counted first and only that much is farmed or bought.
function mergeVoidPieces(): void {
  const short: Array<{ piece: { id: number; name: string; need: number }; missing: number }> = [];
  let energy = 0;
  let vouchers = 0;
  for (const piece of MERGE) {
    const missing = piece.need - heldReady(piece.id, piece.need);
    if (missing > 0) {
      short.push({ piece, missing });
      energy += missing * ENERGY_PER_PIECE;
      vouchers += missing;
    }
  }
  if (short.length === 0) return;

  bot.travel(VOID);

  if (heldReady(VOID_ENERGY, energy) < energy) {
    bot.farm({
      itemName: VOID_ENERGY,
      qty: energy,
      monster: NINJA,
      map: VOID,
      pickup: [VOID_ENERGY],
    });
  }

  const voucherHeld = heldReady(VOUCHER, vouchers);
  if (voucherHeld < vouchers) {
    const missing = vouchers - voucherHeld;
    needGold("verus doomknight", missing * VOUCHER_GOLD);
    buyStock(VOID_SHOP, VOID, VOUCHER, "Gold Voucher 500k", missing);
  }

  for (const entry of short) {
    buyStock(VOID_SHOP, VOID, entry.piece.id, entry.piece.name, entry.missing);
    if (held(entry.piece.id) < entry.piece.need) {
      stopRun(
        "verus doomknight: " +
          entry.piece.name +
          " reads " +
          held(entry.piece.id) +
          "/" +
          entry.piece.need +
          " after the merge at " +
          VOID_SHOP
      );
    }
  }
}

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 80);
  mergeVoidPieces();

  if (held(MAW) < MAW_NEED) {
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
