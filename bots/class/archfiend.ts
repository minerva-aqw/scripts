/// name: ArchFiend
/// desc: Unlock the ArchFiend class: Void Promotion (8476) for the Abyssal Contract, then buy the class in tercessuinotlim.

const CLASS = "ArchFiend";
const CLASS_ITEM = 18894;
const CLASS_SHOP = 695;
const HUB = "tercessuinotlim";

const CONTRACT = 67271;
const CONTRACT_QUEST = 8476;

const UNI13 = 4762;
const UNI13_NEED = 3;
const PINK = 33307;
const GOLD = 67268;
const ABYSSAL_STAR = 67267;
const BLACK_STAR = 52852;
const BLOOD_STAR = 67269;
const DIRT = 67270;

const TERCESS_SHOP = 1951;
const WARNUL = "evilwarnul";
const WARNUL_SHOP = 456;
const SHADOW = "shadowblast";
const SHADOW_SHOP = 1206;

// Abyssal Star currencies (Dilligas' shop in evilwarnul).
const DCS = 4770;
const DCS_NEED = 200;
const TAINTED = 4769;
const TAINTED_NEED = 300;
const GEM = 6136;
const GEM_NEED = 200;

// Blood Star currencies (Lucia's shop in shadowblast).
const BLOOD_GEM = 22332;
const BLOOD_GEM_NEED = 20;
const TOTEM = 5357;
const TOTEM_NEED = 8;
const AURA = 30613;
const AURA_NEED = 2;
const FAVOR = 13032;
const FAVOR_NEED = 999;

// Proof of Recruitment (4785): the no-pet source of Uni13, Tainted Gem, Dark
// Crystal Shard, Gem of Nulgath and Favor. Emblem (4748) first, then Proof.
const EMBLEM_QUEST = 4748;
const PROOF_QUEST = 4785;
const SEAL = 33265;
const SEAL_CELL = "r13";
const DOMINATION = 33266;
const TR8TOR = 33309;
const ARCH = "archportal";

const BLOOD_GEM_ROUTE = "run bots/farm/nation/bloody-chaos.ts for Blood Gem of the Archfiend";
const TOTEM_ROUTE = "run bots/farm/nation/totems.ts for Totem of Nulgath";
const AURA_ROUTE = "run bots/farm/void-aura.ts for Void Aura";
const FAVOR_ROUTE = "run bots/farm/nation/reagents-no-pets.ts for Archfiend's Favor";

// Gold Star of Avarice (1951): Receipt of Swindle x16 plus Unmoulded Fiend
// Essence x1, and the essence alone is a 15M gold row. The receipts come off
// Swindle's Return Policy (7551): one a turn-in on top of the chosen reagent,
// fed by a Dark Makai Rune and the five Supplies-wheel gems.
const SWINDLE = 7551;
const RECEIPT = 57446;
const RECEIPT_NEED = 16;
const RUNE = 15395;
const WHEEL = 2857;
const MAX_SPINS = 150;
const RELIC = 67266;
const ESCHERION = "escherion";
const BOSS_CELL = "Boss";
const ESSENCE_NAME = "Unmoulded Fiend Essence";
const ESSENCE_COST = 15000000;

function heldName(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function tempHeld(id: number): number {
  return (bot.tempState(id) as { qty?: number }).qty || 0;
}

/// One wheel spin loop until `id` is held `qty` times: the wheel is random, so
/// a pass that pays something else is the next lap, not a stop.
function spinFor(id: number, qty: number, name: string): void {
  bot.quest.register([WHEEL], { interval: 0 });
  let spins = 0;
  let seen = held(id);
  try {
    while (!bot.ShouldExit && held(id) < qty) {
      if (spins >= MAX_SPINS) {
        stopRun("archfiend: " + name + " " + held(id) + "/" + qty + " after " + spins + " spins of quest " + WHEEL);
      }
      spins += 1;
      bot.kill({
        monster: "*",
        map: ESCHERION,
        cell: BOSS_CELL,
        pickup: RELIC,
        count: 1,
      });
      // A line per spin is a phone buzzing through the whole wheel: the wheel
      // pays one row in six, so the count moving is the only news. One heartbeat
      // every twenty-five laps keeps a long dry spell from reading as a hang.
      const now = held(id);
      if (now > seen) {
        seen = now;
        bot.notify("Archfiend: " + name + " " + now + "/" + qty);
      } else if (spins % 25 === 0) {
        bot.notify("Archfiend: " + name + " " + now + "/" + qty + " after " + spins + " spins");
      }
    }
  } finally {
    bot.quest.unregister([WHEEL]);
  }
}

function receipts(): void {
  const swindle = bot.quest(SWINDLE);
  while (!bot.ShouldExit && held(RECEIPT) < RECEIPT_NEED) {
    // The Dark Makai Rune is quest 7551's own temp requirement, so the drop only
    // rolls while that quest is open. Farming it first — which is what this loop
    // did — spends the whole window on a monster that cannot pay, and reports it
    // as "no progress" on an item that was never eligible.
    if (swindle.active() !== true) swindle.accept();
    if (tempHeld(RUNE) < 1) {
      // A temp drop off a farm-room monster, with the no-progress window off: the
      // rune is one kill or twenty, and ten minutes is not a verdict on either.
      bot.farm({
        item: RUNE,
        qty: 1,
        monster: "Dark Makai",
        map: HUB,
        cell: "m1",
        source: "temp",
        pickup: [RUNE],
        noProgressTimeout: 0,
        timeout: 900,
        notify: "dark makai rune {held}/{qty}",
      });
    }
    spinFor(4715, 1, "Unidentified 6");
    spinFor(4700, 1, "Unidentified 1");
    spinFor(4749, 1, "Unidentified 16");
    spinFor(4718, 1, "Unidentified 9");
    spinFor(4767, 1, "Unidentified 20");

    const before = held(RECEIPT);
    bot.questPlan(SWINDLE, {}, { choice: 0 });
    if (held(RECEIPT) <= before) {
      stopRun(
        "archfiend: quest " + SWINDLE + " turned in at " + held(RECEIPT) + "/" + RECEIPT_NEED + " Receipts of Swindle without a receipt"
      );
    }
  }
}

/// One merge row bought by name: the essence has no quest-data id, so the row
/// is bought the way the client names it and read back from the bag.
function mergeRow(shop: number, map: string, name: string): void {
  if (heldName(name) > 0) return;
  bot.travel(map);
  const bought = bot.buyItemState(shop, name, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    throw new Error("buy " + name + " at shop " + shop + " in " + map + ": " + bought.status);
  }
  if (heldName(name) < 1) {
    throw new Error("archfiend: shop " + shop + " took the " + name + " materials without granting it");
  }
}

function held(id: number): number {
  return (bot.itemState(id) as { qty: number }).qty;
}

function ownedClass(name: string): boolean {
  if ((bot.me() as { class: string }).class === name) return true;
  return (bot.itemState(name) as { presence: string }).presence === "present";
}

/// `buy(shop, map, id, qty, name)`: a shop answers only in its own map, and a
/// refusal is the client's verdict: not enough gold, out of stock, currency
/// short, or not on this account.
function buy(shop: number, map: string, id: number, qty: number, name: string): void {
  const short = qty - held(id);
  if (short <= 0) return;
  bot.travel(map);
  const trade = bot.buyItemState(shop, id, short) as { ok: boolean; status: string };
  if (!trade.ok) stopRun("archfiend: shop " + shop + " in " + map + " refused " + name + " (" + trade.status + ")");
}

function farmEmblem(): void {
  bot.questPlan(EMBLEM_QUEST, {
    "33265": [{ farm: { item: SEAL, monster: "*", map: SHADOW, cell: SEAL_CELL } }],
    "33266": [{ farm: { item: DOMINATION, monster: "Shadowrise Guard", map: SHADOW } }],
  });
}

/// One Proof turn-in loop until `id` is held `qty` times: Proof pays Uni13, the
/// Tainted Gem, the Dark Crystal Shard, the Gem and Favor two at a time.
function farmProofFor(id: number, qty: number, name: string): void {
  while (!bot.ShouldExit && held(id) < qty) {
    if (held("Emblem of Nulgath") < 1) farmEmblem();
    bot.questPlan(PROOF_QUEST, {
      "33265": [{ farm: { item: SEAL, monster: "*", map: SHADOW, cell: SEAL_CELL } }],
      "33309": [{ farm: { item: TR8TOR, monster: "Skull Warrior", map: ARCH } }],
    });
  }
}

function requireFarmed(id: number, qty: number, name: string, route: string): void {
  if (held(id) >= qty) return;
  const ready = bot.ensureItemState(id, qty) as { ok: boolean };
  if (!ready.ok) stopRun("archfiend: " + name + " x" + qty + " is not in the bag — " + route);
}

if (held(CLASS_ITEM) > 0 || ownedClass(CLASS)) {
  bot.notify("ArchFiend already owned");
} else {
  requireLevel("archfiend", 50);

  // The two star-diamonds: Pink is a plain gold row, Gold is a merge of 16
  // receipts and the 15M essence at the same shop. The gold gate lands
  // before the receipt farm so a short wallet stops in seconds, not hours.
  buy(TERCESS_SHOP, HUB, PINK, 1, "Pink Star Diamond of Nulgath");
  if (held(GOLD) < 1) {
    if (heldName(ESSENCE_NAME) < 1) {
      needGold("archfiend", ESSENCE_COST);
    }
    receipts();
    mergeRow(TERCESS_SHOP, HUB, ESSENCE_NAME);
    buy(TERCESS_SHOP, HUB, GOLD, 1, "Gold Star of Avarice");
  }

  // Immortal Joe's Black Star off Mercutio, Dirtlicker Demoted off Dirtlicker.
  if (held(BLACK_STAR) < 1) {
    bot.farm({ item: BLACK_STAR, monster: "Mercutio", map: "mercutio", pickup: [BLACK_STAR] });
  }
  if (held(DIRT) < 1) {
    bot.farm({ item: DIRT, monster: "Dirtlicker", map: "fiendshard", pickup: [DIRT] });
  }

  // Unidentified 13 x3, off Proof of Recruitment.
  farmProofFor(UNI13, UNI13_NEED, "Unidentified 13");

  // Abyssal Star: its three currencies all come off Proof, then the buy in
  // evilwarnul consumes them.
  farmProofFor(DCS, DCS_NEED, "Dark Crystal Shard");
  farmProofFor(TAINTED, TAINTED_NEED, "Tainted Gem");
  farmProofFor(GEM, GEM_NEED, "Gem of Nulgath");
  buy(WARNUL_SHOP, WARNUL, ABYSSAL_STAR, 1, "Abyssal Star");

  // Blood Star: its four currencies come from the dedicated farm bots, then
  // the buy in shadowblast consumes them.
  requireFarmed(BLOOD_GEM, BLOOD_GEM_NEED, "Blood Gem of the Archfiend", BLOOD_GEM_ROUTE);
  requireFarmed(TOTEM, TOTEM_NEED, "Totem of Nulgath", TOTEM_ROUTE);
  requireFarmed(AURA, AURA_NEED, "Void Aura", AURA_ROUTE);
  requireFarmed(FAVOR, FAVOR_NEED, "Archfiend's Favor", FAVOR_ROUTE);
  buy(SHADOW_SHOP, SHADOW, BLOOD_STAR, 1, "Blood Star of the Archfiend");

  // Void Promotion: every requirement above is already in the bag, so this is
  // a hand-in. The Abyssal Contract is an AutoAdd grant, not a floor drop.
  bot.questPlan(CONTRACT_QUEST, {});
  if (held(CONTRACT) < 1) {
    stopRun("archfiend: quest " + CONTRACT_QUEST + " turned in without an Abyssal Contract");
  }

  bot.travel(HUB);
  const bought = bot.buyItemState(CLASS_SHOP, CLASS_ITEM, 1) as { ok: boolean; status: string };
  if (!bought.ok) throw new Error("buy ArchFiend at shop " + CLASS_SHOP + " in " + HUB + ": " + bought.status);
  bot.notify("ArchFiend unlocked");
}
