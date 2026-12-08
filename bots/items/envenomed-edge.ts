/// name: Envenomed Edge of Nulgath
/// desc: Merge the Envenomed Edge in voidrefuge: the Venomous Fang Blade's three intel drops and a museum click, then four wheel reagents.

const SHOP = 2408;
const MAP = "voidrefuge";
const ITEM = 79256;
const NAME = "Envenomed Edge of Nulgath";

const FANG = "Venomous Fang Blade";
// The blade is not bought: three permanent intel drops from three rooms, then the
// museum's own map object clicks it together. Its id is not in any quest list we
// can read offline, so the blade is handled by name throughout.
const INTEL: Array<{ item: string; monster: string; map: string; cell?: string }> = [
  { item: "Captain's Info", monster: "Inquisitor Captain", map: "citadel", cell: "m10" },
  { item: "Spy's Info", monster: "Ninja Spy", map: "tercessuinotlim", cell: "m4" },
  { item: "Broken Fang Blade", monster: "Flame Dragon General", map: "lairattack", cell: "Eggs" },
];
const MUSEUM_OBJECT = 12571;

const UNI13 = 4762;
const TAINTED = 4769;
const SHARD = 4770;
const DIAMOND = 4771;

const NEEDS: NationNeed[] = [
  { item: UNI13, name: "Unidentified 13", qty: 1 },
  { item: TAINTED, name: "Tainted Gem", qty: 100 },
  { item: SHARD, name: "Dark Crystal Shard", qty: 40 },
  { item: DIAMOND, name: "Diamond of Nulgath", qty: 150 },
];

function owns(idOrName: number | string): boolean {
  const record = bot.itemState(idOrName) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

function fangBlade(): void {
  if (owns(FANG)) return;

  for (const part of INTEL) {
    if (owns(part.item)) continue;
    bot.notify("Venomous Fang Blade: " + part.item);
    bot.farm({
      itemName: part.item,
      qty: 1,
      monster: part.monster,
      map: part.map,
      cell: part.cell,
      noProgressTimeout: 0,
    });
    if (!owns(part.item)) {
      stopRun(
        "envenomed edge: " + part.item + " did not drop off " + part.monster + " in " + part.map
      );
    }
  }

  // The click that assembles the blade. It waits out the client's own map-object
  // cooldown, and the bag is what proves it landed.
  bot.travel("museum");
  bot.clickMapItem(MUSEUM_OBJECT);
  bot.pickupNow("*");
  if (!owns(FANG)) {
    stopRun(
      "envenomed edge: the three intel drops are in the bag but the museum object " +
        MUSEUM_OBJECT +
        " did not assemble the " +
        FANG
    );
  }
}

if (owns(ITEM)) {
  bot.notify("Envenomed Edge: already owned");
} else {
  fangBlade();

  const short = nationShort(NEEDS);
  if (short.length > 0) {
    bot.notify("Envenomed Edge: " + nationNames(short));
    nationSpin(short, "envenomed edge");
  }

  const still = nationShort(NEEDS);
  if (still.length > 0) {
    stopRun("envenomed edge: merge materials short after the wheel — " + nationNames(still));
  }

  buyStock(SHOP, MAP, ITEM, NAME, 1);
  if (!owns(ITEM)) {
    stopRun("envenomed edge: shop " + SHOP + " took the materials and paid no " + NAME);
  }
  bot.notify("Envenomed Edge: merged");
}
