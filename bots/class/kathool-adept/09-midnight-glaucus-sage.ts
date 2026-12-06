/// name: Kathool Adept - Midnight Glaucus Sage
/// desc: Merge 79161 at 2320 in seavoice, which needs the three Glaucus merges under it and 90 Bioluminessence.

const SHOP = 2320;
const MAP = "seavoice";
const ITEM = 79161;
const GOLD = 12 * 25000;

const MYSTIC = 79153;
const SAGE = 79154;
const MIDNIGHT_MYSTIC = 79160;

const BIO = 79181;
const BIO_QUEST = 9349;
const BIO_NEED = 90;

const VIGIL = 78994;
const VIGIL_STOCK = 1000;

const WATER_PEARL = 78651;
const WATER_QUEST = 9302;

const DARK = 79048;
const DARK_NEED = 24;
const DARK_QUEST = 9339;

// The Voice's charge is survived with Vigil, a potion-slot item sold in this
// map: the combat rule below drinks it, and the engine refuses a rule with
// nothing equipped in slot 5. A spent stack also drops the equip, so the top-up
// re-equips.
const VIGIL_FLOOR = 100;

function ensureVigil(): void {
  if (heldQty(VIGIL) < VIGIL_FLOOR) {
    buyStock(SHOP, MAP, VIGIL, "Vigil", VIGIL_STOCK - heldQty(VIGIL));
  }
  const equipped = bot.equip(VIGIL) as { ok: boolean; status: string };
  if (!equipped.ok) stopRun("kathool adept: Vigil not equipped (" + equipped.status + ")");
}

if (heldQty(ITEM) > 0) {
  bot.notify("Kathool Adept: Midnight Glaucus Sage already held");
} else {
  needGold("kathool adept midnight glaucus sage", GOLD);

  // Both the Mystic (a drop) and the Bioluminessence (a 9349 turn-in, ten Algal
  // Blooms apiece) come off the same manifest: the Voice in the Sea. One loop
  // covers both, with the quest registered so the blooms are handed in as they
  // land.
  if (heldQty(MYSTIC) < 1 || heldQty(BIO) < BIO_NEED) {
    ensureVigil();

    bot.quest.register(BIO_QUEST);
    // Rounds of kills with neither the drop nor a bloom moving: the hand-in is
    // being refused (a stale temp counter answers "Missing Quest Progress" and
    // never turns), and killing harder does not clear it. Ten kills pay one
    // bloom, so the budget has to cover a turn-in's worth.
    const DRY_ROUNDS = 40;
    let dry = 0;
    let have = heldQty(BIO) + heldQty(MYSTIC);
    try {
      while (heldQty(MYSTIC) < 1 || heldQty(BIO) < BIO_NEED) {
        bot.travel(MAP);
        ensureVigil();
        bot.cell(findMonsterCell("Voice in the Sea", MAP));
        bot.kill({
          monster: "Voice in the Sea",
          count: 1,
          timeout: 1800,
          rules: [{ when: { anim: "You will not resist" }, use: "potion", cooldownMs: 0 }],
        });
        // The 9349 reward is a Resource and can land as a floor drop; the loop
        // only counts the bag.
        if (heldQty(BIO) < BIO_NEED) bot.pickupNow(BIO);
        const now = heldQty(BIO) + heldQty(MYSTIC);
        if (now > have) {
          have = now;
          dry = 0;
        } else {
          dry += 1;
          if (dry >= DRY_ROUNDS) {
            stopRun(
              "kathool adept midnight glaucus sage: " +
                dry +
                " rounds of the Voice in the Sea moved nothing on 9349 (" +
                heldQty(BIO) +
                "/" +
                BIO_NEED +
                " Bioluminessence) — if the quest reads complete, abandon it in the quest log and run this again"
            );
          }
        }
      }
    } finally {
      bot.quest.unregister(BIO_QUEST);
    }
  }

  farmQuestMaterial(WATER_QUEST, WATER_PEARL, 20, -1, [
    { monster: "Sparagmos", map: "midnightzone", count: 1, timeout: 900 },
    { monster: "Shadow Viscera", map: "midnightzone", count: 8 },
    { monster: "Venerated Wraith", map: "midnightzone", count: 8 },
  ]);

  farmQuestMaterial(DARK_QUEST, DARK, DARK_NEED, -1, [
    { monster: "Lady Noelle", map: "trenchobserve", count: 1, timeout: 900 },
    { monster: "Sea Spirit", map: "trenchobserve", count: 2 },
    { monster: "Necro Adipocere", map: "trenchobserve", count: 1 },
  ]);

  // Each merge below eats the one before it, so the order is the recipe.
  buyStock(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
  buyStock(SHOP, MAP, SAGE, "Glaucus Sage", 1);

  buyStock(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
  buyStock(SHOP, MAP, MIDNIGHT_MYSTIC, "Midnight Glaucus Mystic", 1);

  buyStock(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
  buyStock(SHOP, MAP, ITEM, "Midnight Glaucus Sage", 1);

  if (heldQty(ITEM) < 1) stopRun("kathool adept: Midnight Glaucus Sage did not merge at shop 2320");
  bot.notify("Kathool Adept: Midnight Glaucus Sage merged");
}
