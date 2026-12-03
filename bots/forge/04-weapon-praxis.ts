/// name: Praxis
/// desc: Unlock the Praxis Forge weapon enhancement: three shop armors, the Dragon Rogue off Ektorax and the DragonSoul Shinobi for 100 Dragon Shinobi Tokens, into quest 9171.

const QUEST = 9171;
const LEVEL = 60;
const RANK = 6;
const FACTION_RANK = 10;

const HASHASHIN = 1760;
const HASHASHIN_SHOP = 69;
const HASHASHIN_MAP = "yulgar";

const THIEF = 48216;
const THIEF_SHOP = 439;
const THIEF_MAP = "thespan";

const CHUNIN = 59325;
const CHUNIN_SHOP = 95;
const CHUNIN_MAP = "dragonkoiz";

const ROGUE = 25169;
const ROGUE_MAP = "ectocave";
const EKTORAX = "Ektorax";

// The 8 Heads of Orochi 7924 pays thirty tokens a turn-in of ten scales.
const TOKEN = 20561;
const TOKEN_NEED = 100;
const TOKEN_QUEST = 7924;
const SCALES = 54105;
const OROCHI = "1st Head of Orochi";
const FORTRESS = "shadowfortress";

const DRAGONSOUL = 59465;
const DRAGONSOUL_SHOP = 1968;
const DRAGONSOUL_NAME = "DragonSoul Shinobi";

const YAMI = 53846;
const YAMI_NEED = 3;
const YAMI_ROUTE =
  "it comes from quest 7409's Dark Wisps in darkally, behind the Shadows of War story (DarkAlly, 7419 through 7428), and refs/skua-scripts/Legion/YamiNoRonin/CoreYnR.cs is the reference";

const TOKEN_ROUTE =
  "quest 7924 needs the Yokai questline open — refs/skua-scripts/Story/Yokai/ is the reference, and this tree has no yokai story bot yet";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function buyOne(shop: number, map: string, item: number, name: string): void {
  if (heldOf(item) > 0) return;
  // A shop answers only in its own map.
  buyStock(shop, map, item, name, 1);
  if (heldOf(item) < 1) stopRun("praxis: shop " + shop + " in " + map + " did not hand over " + name);
}

function dragonSoul(): void {
  if (heldOf(DRAGONSOUL) > 0) return;

  if (!bot.quest(TOKEN_QUEST).available()) {
    stopRun("praxis: quest " + TOKEN_QUEST + " is not open — " + TOKEN_ROUTE);
  }

  farmQuestMaterial(TOKEN_QUEST, TOKEN, TOKEN_NEED, 0, [
    { monster: OROCHI, map: FORTRESS, count: 10, item: SCALES, timeout: 900 },
  ]);

  buyStock(DRAGONSOUL_SHOP, FORTRESS, DRAGONSOUL, DRAGONSOUL_NAME, 1);
  if (heldOf(DRAGONSOUL) < 1) {
    stopRun(
      "praxis: shop " +
        DRAGONSOUL_SHOP +
        " in " +
        FORTRESS +
        " did not hand over the " +
        DRAGONSOUL_NAME +
        " (held " +
        heldOf(TOKEN) +
        "/" +
        TOKEN_NEED +
        " tokens)"
    );
  }
}

if (bot.quest(QUEST).done()) {
  bot.notify("Praxis is already unlocked");
} else {
  requireLevel("praxis", LEVEL);
  requireRank("praxis", "Evil", FACTION_RANK);
  requireRank("praxis", "Blacksmithing", RANK);

  // The one piece this bot cannot make is read first, so a missing Yami stones
  // the run before any of the other five are spent.
  const yami = bot.ensureItemState(YAMI, YAMI_NEED) as { ok: boolean; item?: { qty: number } };
  if (!yami.ok) {
    stopRun(
      "praxis: Yami x" +
        YAMI_NEED +
        " is not in the bag (held " +
        (yami.item?.qty ?? 0) +
        ") — " +
        YAMI_ROUTE
    );
  }

  buyOne(HASHASHIN_SHOP, HASHASHIN_MAP, HASHASHIN, "Hashashin Armor");
  buyOne(THIEF_SHOP, THIEF_MAP, THIEF, "Thief of Hours Armor");
  buyOne(CHUNIN_SHOP, CHUNIN_MAP, CHUNIN, "Imperial Chunin Clone");

  if (heldOf(ROGUE) < 1) {
    bot.farm({
      item: ROGUE,
      qty: 1,
      pickup: [ROGUE],
      monster: EKTORAX,
      map: ROGUE_MAP,
      timeout: 900,
    });
  }

  dragonSoul();

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Praxis: forge weapon enhancement unlocked");
}
