/// name: ShadowReaper of Doom
/// desc: Merge 17488 at 618 from 300 Mirror Realm Tokens and one Undead Paladin Token.

const ITEM = 17488;
const SHOP = 618;
const SHOP_MAP = "overworld";
const LEVEL = 45;

const TOKEN = 17435;
const TOKEN_MAP = "mirrorportal";
// The reference pins the token source by MonMapID and names no monster.
const TOKEN_ID = 1;

const PALADIN = 17491;
const PALADIN_MONSTER = "Undead Artix";
const PALADIN_CELL = "boss1";

if (heldQty(ITEM) > 0) {
  bot.notify("ShadowReaper of Doom already held");
} else {
  requireLevel("shadowreaper of doom", LEVEL);

  bot.farm({
    item: TOKEN,
    qty: 300,
    monster: "*",
    id: TOKEN_ID,
    map: TOKEN_MAP,
    noProgressTimeout: 0,
    notify: "mirror realm token {held}/{qty}",
  });

  bot.farm({
    item: PALADIN,
    qty: 1,
    monster: PALADIN_MONSTER,
    map: SHOP_MAP,
    cell: PALADIN_CELL,
    timeout: 600,
  });

  buyStock(SHOP, SHOP_MAP, ITEM, "ShadowReaper Of Doom", 1);
  if (heldQty(ITEM) < 1) stopRun("shadowreaper of doom: the merge at 618 did not land");
  bot.notify("ShadowReaper of Doom obtained");
}
