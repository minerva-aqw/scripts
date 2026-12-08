/// name: Fiend Shard
/// desc: Walk the Fiend Shard chain (9555 through 9559) that opens the Prime Fiend Shard's own shop: farms Essence of Nulgath here and stops naming the merge and resource fronts each link still needs.

const LAST = 9559;

const ESSENCE = 5356;
const ESSENCE_MAP = "tercessuinotlim";
const ESSENCE_MONSTER = "Dark Makai";
// The essence farm is not pinned to a cell: the census finds Dark Makai's own room,
// and a wrong pin parks the avatar in an empty one.

// Every link is once-only and shares slot 544, values 1–5, so `done()` reads
// the chain slot and a stopped run resumes at the first unfinished link.
type Need = { item: number; qty: number; name: string; route: string };
type Link = { quest: number; level: number; essence: number; needs: Need[] };

// The map and the NPC behind each route sit in the reference merges; the paths
// stay out of the strings because a stop message is read in game, where they
// name nothing.
const NATION_SHOP = "it merges in shadowblast at Lucia's Nation shop";
const DIAMOND_SHOP =
  "bots/items/blood-ranger.ts merges it in evilwarnul at Dilligas' Nulgath Diamond shop";
const ORB_SHOP = "bots/items/archfiend-enchanted-orbs.ts buys it at Lae's shop in tercessuinotlim";
const REFUGE_SHOP = "bots/items/envenomed-edge.ts merges it in voidrefuge";
const DIRTLICKER_SHOP =
  "it merges in archportal, for Favor 20, Approval 40, Gem of Nulgath 10 and a Raw Dreadsaw";
const TEMPLE_SHOP =
  "it merges in templedelve, and its Void Nation Ritualist leg drops off the Doomed Fiend there";
const SHOGUN_SHOP = "it merges in evilwarnul at Dilligas' shop";
const DRAGONBONE =
  "quest 629 Combat Style: Dragonbone Axe pays it, on the same nation reagents the other links farm";
const PALADIN = "quest 5827 Deeper and Deeper into Darkness pays it";
const SPARTAN = "quest 5982 Void Spartan pays it";
const SWIRLING = "bots/items/void-soul-of-nulgath.ts turns quest 7899 in for it";
const WRATH = "the Wrath of Nulgath questline drops it, and nothing in the library farms that yet";
const AVENGER = "quest 5025 Eternal Rest pays it";
const DEATHLORD = "quests 7899 and 7900 pay it";
const DOOMBLADE = "bots/farm/nation/nulgath-demands-work.ts turns quest 5259 in for it";
const ROENTS = "bots/farm/nation/roents.ts — one roent is one daily Elders' Blood, so ten is ten resets";
const TAINTED = "bots/farm/nation/reagents-no-pets.ts fills 1000 in one run";
const DARK_CRYSTAL = "bots/farm/nation/reagents-no-pets.ts fills 1000 in one run";
const DIAMOND = "bots/farm/nation/supplies-to-spin.ts fills 1000 in one run";
const GEM = "bots/farm/nation/reagents-no-pets.ts fills 1000 in one run";
const UNI13 = "bots/farm/nation/reagents-no-pets.ts fills 13 in one run";
const BLOOD_GEM =
  "bots/farm/nation/bloody-chaos.ts holds six a run, so a hundred is seventeen of them";
const TOTEM = "bots/farm/nation/totems.ts turns quest 726 in for it";

const LINKS: Link[] = [
  {
    quest: 9555,
    level: 50,
    essence: 20,
    needs: [
      { item: 33176, qty: 1, name: "Nation Soulstealer", route: NATION_SHOP },
      { item: 4929, qty: 1, name: "Dual Dragonbone Axe of Nulgath", route: DRAGONBONE },
      { item: 33164, qty: 1, name: "Iron Dreadsaw", route: DIRTLICKER_SHOP },
      { item: 75487, qty: 1, name: "Void Nation Caster", route: TEMPLE_SHOP },
    ],
  },
  {
    quest: 9556,
    level: 60,
    essence: 40,
    needs: [
      { item: 38905, qty: 1, name: "Void Paladin", route: PALADIN },
      { item: 70001, qty: 1, name: "Storm Knight", route: DIAMOND_SHOP },
      { item: 13347, qty: 1, name: "Abyssal Priest of Nulgath", route: DIAMOND_SHOP },
      { item: 40933, qty: 1, name: "Void Spartan", route: SPARTAN },
    ],
  },
  {
    quest: 9557,
    level: 75,
    essence: 60,
    needs: [
      { item: 69968, qty: 1, name: "Blood Ranger", route: DIAMOND_SHOP },
      { item: 79256, qty: 1, name: "Envenomed Edge of Nulgath", route: REFUGE_SHOP },
      { item: 52620, qty: 1, name: "ArchFiend Enchanted Orbs", route: ORB_SHOP },
      { item: 54374, qty: 1, name: "Void Soul of Nulgath", route: SWIRLING },
    ],
  },
  {
    quest: 9558,
    level: 90,
    essence: 0,
    needs: [
      { item: 69698, qty: 1, name: "Wrath of Nulgath", route: WRATH },
      { item: 33547, qty: 1, name: "Void Avenger Scythe", route: AVENGER },
      { item: 69940, qty: 1, name: "Ancient Shogun Armor", route: SHOGUN_SHOP },
      { item: 54366, qty: 1, name: "Archfiend DeathLord", route: DEATHLORD },
      { item: 35398, qty: 1, name: "Doomblade of Destruction", route: DOOMBLADE },
    ],
  },
  {
    quest: 9559,
    level: 100,
    essence: 0,
    needs: [
      { item: 35767, qty: 10, name: "Roentgenium of Nulgath", route: ROENTS },
      { item: 4769, qty: 750, name: "Tainted Gem", route: TAINTED },
      { item: 4770, qty: 400, name: "Dark Crystal Shard", route: DARK_CRYSTAL },
      { item: 4771, qty: 1000, name: "Diamond of Nulgath", route: DIAMOND },
      { item: 6136, qty: 300, name: "Gem of Nulgath", route: GEM },
      { item: 4762, qty: 13, name: "Unidentified 13", route: UNI13 },
      { item: 22332, qty: 100, name: "Blood Gem of the Archfiend", route: BLOOD_GEM },
      { item: 5357, qty: 60, name: "Totem of Nulgath", route: TOTEM },
    ],
  },
];

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

// The link's essence is the only plain drop the chain spends, so it is the only
// thing this bot farms; a link that already holds it costs no kill.
function farmEssence(qty: number): void {
  if (heldOf(ESSENCE) >= qty) return;
  bot.farm({
    item: ESSENCE,
    qty: qty,
    pickup: [ESSENCE],
    monster: ESSENCE_MONSTER,
    map: ESSENCE_MAP,
    notify: "essence of nulgath {held}/{qty}",
  });
}

// A link's needs are read before its essence run, so a missing merge stones the
// run at its first tick instead of after a farm that link will spend anyway.
function requireNeeds(link: Link): void {
  for (const need of link.needs) {
    if (heldOf(need.item) >= need.qty) continue;
    const ready = bot.ensureItemState(need.item, need.qty) as {
      ok: boolean;
      item?: { qty: number };
    };
    if (ready.ok) continue;
    stopRun(
      "fiend shard: need " +
        need.name +
        " x" +
        need.qty +
        " for link " +
        link.quest +
        ", held " +
        (ready.item?.qty ?? 0) +
        " — " +
        need.route
    );
  }
}

// The shops the chain's later links open stay locked until this one is done.
if (!bot.quest(LAST).done()) {
  for (const link of LINKS) {
    if (bot.quest(link.quest).done()) continue;

    // Rung three has a whole bot of its own — the four merge pieces it needs are
    // hours of work and nobody wants to run five scripts to close one link, so
    // this one points there instead of stopping on the first missing material.
    if (link.quest === 9557) {
      stopRun("fiend shard: run bots/story/nation/fiend-shard-3.ts for link 9557 — it gathers the Void Soul, Blood Ranger, Envenomed Edge, the Orbs and the essence in one pass");
    }

    requireLevel("fiend shard", link.level);
    requireNeeds(link);
    farmEssence(link.essence);

    // Every link's reward list is empty, so there is no row to choose.
    bot.questPlan(link.quest, {});
  }

  bot.notify("Fiend Shard: chain walked, the Prime Fiend Shard's shop is open");
}
