/// name: Helm of Awe
/// desc: Farm ten Helm Fragments off Undead Raxgore in doomvaultb and buy the Helm Relic and Helm of Awe at shop 1129 in museum. Members take the Legendary tier (4175), others the Armor of Awe tier (4177); both need Blade of Awe rank 10.

const MUSEUM = "museum";
const PASS_SHOP = 1130;
const RELIC_SHOP = 1129;
const LEVEL = 55;
const FACTION = "Blade of Awe";
const RANK = 10;

const LEGEND_QUEST = 4175;
const ARMOR_QUEST = 4177;
const LEGEND_PASS = 29402;
const ARMOR_PASS = 29404;

const SHARD = 29386;
const FRAGMENT = 29393;
const FRAGMENTS = 10;
const MONSTER = "Undead Raxgore";
const FARM_MAP = "doomvaultb";
const CELL = "r26";
const RELIC = "Helm Relic";
const HELM = "Helm of Awe";

// The reference walks a Guardian tier behind its own account flag, which
// lib/bot.ts cannot read: this bot takes the Legendary tier for members and
// the Armor of Awe tier otherwise, which is the reference's own branch
// without that flag. It farms level 55 and Blade of Awe rank 10 on both.
const member = (bot.me() as { upgraded: boolean }).upgraded === true;
const QUEST = member ? LEGEND_QUEST : ARMOR_QUEST;
const PASS = member ? LEGEND_PASS : ARMOR_PASS;
const PASS_NAME = member ? "Legendary Awe Pass" : "Armor of Awe Pass";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function owns(name: string): boolean {
  const record = bot.itemState(name) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

// A shop answers only in its own map, and the pass stays in the bag across
// the accepts, so it is bought once.
function ensurePass(): void {
  if (heldOf(PASS) > 0) return;
  buyStock(PASS_SHOP, MUSEUM, PASS, PASS_NAME, 1);
  if (heldOf(PASS) < 1) {
    stopRun("helm of awe: shop " + PASS_SHOP + " in " + MUSEUM + " did not hand over the " + PASS_NAME);
  }
}

function takeFragments(): void {
  if (heldOf(FRAGMENT) >= FRAGMENTS) return;
  if (!bot.quest(QUEST).available()) {
    stopRun(
      "helm of awe: quest " +
        QUEST +
        " is not open — it wants level " +
        LEVEL +
        ", " +
        FACTION +
        " rank " +
        RANK +
        " and the " +
        PASS_NAME +
        " this bot buys"
    );
  }
  let have = heldOf(FRAGMENT);
  while (!bot.ShouldExit && have < FRAGMENTS) {
    // The fragment quest pays a single reward row, which the turn-in must
    // select; without it the server refuses the hand-in.
    bot.questPlan(QUEST, {
      [String(SHARD)]: [
        {
          farm: {
            item: SHARD,
            monster: MONSTER,
            map: FARM_MAP,
            cell: CELL,
            pickup: [SHARD],
          },
        },
      ],
    }, { choice: 0 });
    // The shards leave whether the fragment lands or not, so a turn-in that
    // grows nothing is a wrong tier and not a farm to keep running.
    const after = heldOf(FRAGMENT);
    if (after <= have) {
      stopRun(
        "helm of awe: quest " + QUEST + " turned in at " + after + "/" + FRAGMENTS + " fragments — " + MONSTER + " in " + FARM_MAP + " may be the wrong source for it"
      );
    }
    have = after;
  }
}

function buyRelic(): void {
  if (heldOf(RELIC) > 0) return;
  buyStock(RELIC_SHOP, MUSEUM, RELIC, RELIC, 1);
  if (heldOf(RELIC) < 1) {
    stopRun("helm of awe: shop " + RELIC_SHOP + " in " + MUSEUM + " did not hand over the " + RELIC);
  }
}

function buyHelm(): void {
  if (owns(HELM)) return;
  buyStock(RELIC_SHOP, MUSEUM, HELM, HELM, 1);
  if (!owns(HELM)) {
    stopRun("helm of awe: shop " + RELIC_SHOP + " in " + MUSEUM + " did not hand over the " + HELM);
  }
}

if (owns(HELM)) {
  bot.notify("Helm of Awe: already in the bag");
} else {
  requireLevel("helm of awe", LEVEL);
  requireRank("helm of awe", FACTION, RANK);
  ensurePass();
  takeFragments();
  buyRelic();
  buyHelm();
  bot.notify("Helm of Awe: in the bag");
}
