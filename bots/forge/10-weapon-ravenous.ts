/// name: Ravenous
/// desc: Unlock the Ravenous Forge weapon enhancement: turn 10 Roentgenium of Nulgath into a Gluttonous Maw at the Prime Fiend Shard's own shop, then hand it in at /forge.

const QUEST = 9560;
// The maw is only sold once the chain's last link is done.
const GATE = 9559;
const LEVEL = 100;
const RANK = 10;

const MAW = 83526;
const MAW_NAME = "Gluttonous Maw";
const SHOP = 2411;
// The shop belongs to the Prime Fiend Shard house item, so it answers in the
// house and in no map of its own.
const HOUSE = "house";
const FORGE = "forge";

const VHL = "Void Highlord";
const ROENTS = "Roentgenium of Nulgath";
const ROENTS_NEEDED = 10;

const GATE_ROUTE =
  "the Fiend Shard chain (9555 through " +
  GATE +
  ") has no bot in this tree yet — docs/analyzed/ravenous-fiend-shard-questline.md is the plan for it";
const VHL_ROUTE =
  "nothing in this tree builds " +
  VHL +
  "; refs/skua-scripts/Nation/VHL/VoidHighlordsChallenge.cs is the reference";
const ROENTS_ROUTE =
  "quest 5660 (Void Highlord Challenge) pays them and its Elders' Blood leg is a daily, so ten roents is ten resets; nothing in this tree farms quest 5660 yet";

/// A class that has to be owned before the quest can be accepted, not an item
/// the quest spends: the record is read, never unbanked.
function ownClass(name: string, route: string): void {
  const record = bot.itemState(name) as { presence: string; banked: string };
  if (record.presence === "present" || record.banked === "present") return;
  stopRun("ravenous: " + name + " is a prerequisite — " + route);
}

if (bot.quest(QUEST).done()) {
  bot.notify("Ravenous already unlocked");
} else {
  requireLevel("ravenous", LEVEL);
  requireRank("ravenous", "Evil", RANK);

  if (!bot.quest(GATE).done()) stopRun("ravenous: quest " + GATE + " is not done — " + GATE_ROUTE);
  ownClass(VHL, VHL_ROUTE);

  if (heldQty(MAW) < 1) {
    // The shop row spends the roents, so they are a turn-in precondition and
    // not something this bot can farm.
    const roents = bot.ensureItemState(ROENTS, ROENTS_NEEDED) as {
      ok: boolean;
      item?: { qty: number };
    };
    if (!roents.ok) {
      stopRun(
        "ravenous: " +
          ROENTS +
          " x" +
          ROENTS_NEEDED +
          " is not in the bag (held " +
          (roents.item?.qty ?? 0) +
          ") — " +
          ROENTS_ROUTE
      );
    }

    bot.travel(HOUSE);
    buyStock(SHOP, HOUSE, MAW, MAW_NAME, 1);
    if (heldQty(MAW) < 1) {
      stopRun("ravenous: shop " + SHOP + " in /" + HOUSE + " did not hand over " + MAW_NAME);
    }
  }

  // The forge is where the enhancement quest is taken and handed in.
  bot.travel(FORGE);
  bot.questPlan(QUEST, {});
  bot.notify("Ravenous: forge weapon enhancement unlocked");
}
