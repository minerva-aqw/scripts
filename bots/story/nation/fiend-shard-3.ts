/// name: Fiend Shard 3 - Evolve the Fiend Shard
/// desc: Finishes quest 9557 in one run: the Void Soul, Blood Ranger, Envenomed Edge, ArchFiend Enchanted Orbs and the sixty Essence of Nulgath.
///
/// The four merge pieces each have their own bot, and running five bots to close
/// one rung is not a thing anyone wants to do. This one is 9557 alone.
///
/// The shape is the imported gbot's, with our own sourcing: accept the quest,
/// then loop from the top of a step list — take the *first* material still
/// missing, go and get it, come back to the top. The gbot wrote that as
/// `Is not in inventory X → goto Start`, once per material; this is the same
/// ladder as a table, so a step that is already held is skipped instead of
/// re-farmed, and the loop ends when nothing is left rather than when a count
/// happens to line up.
///
/// The rest of the chain stays in bots/story/nation/fiend-shard.ts.

const QUEST = 9557;
const LEVEL = 75;

const ESSENCE = 5356;
const ESSENCE_WANT = 60;
const ESSENCE_MAP = "tercessuinotlim";
const ESSENCE_MONSTER = "Dark Makai";
// No cell pin on the essence: the farm's own census finds the room Dark Makai
// stands in and travels there. A pin that names the wrong room is worse than no
// pin at all — the avatar sits in the cell it was told to enter and kills nothing,
// which reads exactly like "it never goes to Dark Makai".

// Void Soul of Nulgath, off quest 7899's eighth reward row.
const VOID_QUEST = 7899;
const VOID_SOUL = 54374;
const VOID_NEEDS: NationNeed[] = [
  { item: 4769, name: "Tainted Gem", qty: 75 },
  { item: 4770, name: "Dark Crystal Shard", qty: 50 },
  { item: 6136, name: "Gem of Nulgath", qty: 50 },
  { item: 4762, name: "Unidentified 13", qty: 3 },
  { item: 22332, name: "Blood Gem of the Archfiend", qty: 10 },
  { item: 4861, name: "Voucher of Nulgath", qty: 1 },
];

// Blood Ranger: Dilligas' Nulgath Diamond shop.
const RANGER_SHOP = 456;
const RANGER_MAP = "evilwarnul";
const RANGER = 69968;
const RANGER_NEEDS: NationNeed[] = [
  { item: 4769, name: "Tainted Gem", qty: 80 },
  { item: 4770, name: "Dark Crystal Shard", qty: 40 },
  { item: 4771, name: "Diamond of Nulgath", qty: 150 },
  { item: 6136, name: "Gem of Nulgath", qty: 25 },
  { item: 22332, name: "Blood Gem of the Archfiend", qty: 10 },
];

// Envenomed Edge: the voidrefuge merge, behind the Fang Blade's three intel drops.
const EDGE_SHOP = 2408;
const EDGE_MAP = "voidrefuge";
const EDGE = 79256;
const FANG = "Venomous Fang Blade";
const INTEL: Array<{ item: string; monster: string; map: string; cell?: string }> = [
  { item: "Captain's Info", monster: "Inquisitor Captain", map: "citadel", cell: "m10" },
  { item: "Spy's Info", monster: "Ninja Spy", map: "tercessuinotlim", cell: "m4" },
  { item: "Broken Fang Blade", monster: "Flame Dragon General", map: "lairattack", cell: "Eggs" },
];
const MUSEUM_OBJECT = 12571;
const EDGE_NEEDS: NationNeed[] = [
  { item: 4762, name: "Unidentified 13", qty: 1 },
  { item: 4769, name: "Tainted Gem", qty: 100 },
  { item: 4770, name: "Dark Crystal Shard", qty: 40 },
  { item: 4771, name: "Diamond of Nulgath", qty: 150 },
];

// ArchFiend Enchanted Orbs: Lae's shop, one row of four reagents plus two builds.
const ORB_SHOP = 1820;
const ORB_MAP = "tercessuinotlim";
const ORB = 52620;
const ESSENCE_SHOP = 1951;
const UNMOULDED = 57447;
const UNI25 = 4821;
const UNI36 = 52589;
const DEAL_QUEST = 7293;
const FRESH_SOUL = 52588;
const FRESH_WANT = 100;
const CITADEL_CELL = "m1";
const ORB_NEEDS: NationNeed[] = [
  { item: 4762, name: "Unidentified 13", qty: 1 },
  { item: 4771, name: "Diamond of Nulgath", qty: 150 },
  { item: 22332, name: "Blood Gem of the Archfiend", qty: 10 },
  { item: 4862, name: "Voucher of Nulgath (non-mem)", qty: 1 },
];

function owns(idOrName: number | string): boolean {
  const record = bot.itemState(idOrName) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

function bag(item: number): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

/// The wheel pays what is short, one shared loop for every reagent list.
function wheel(needs: NationNeed[], who: string): void {
  const short = nationShort(needs);
  if (short.length === 0) return;
  bot.notify(who + ": " + nationNames(short));
  nationSpin(short, who);
  const still = nationShort(needs);
  if (still.length > 0) {
    stopRun(who + ": materials short after the wheel — " + nationNames(still));
  }
}

function voidSoul(): void {
  if (owns(VOID_SOUL)) return;
  bot.notify("Fiend Shard 3: Void Soul of Nulgath");
  wheel(VOID_NEEDS, "void soul of nulgath");
  bot.questPlan(VOID_QUEST, {}, { choice: VOID_SOUL });
  if (!owns(VOID_SOUL)) {
    bot.pickupNow(VOID_SOUL);
    if (!owns(VOID_SOUL)) {
      stopRun("fiend shard 3: 7899 turned in without the Void Soul (" + VOID_SOUL + ")");
    }
  }
}

function bloodRanger(): void {
  if (owns(RANGER)) return;
  bot.notify("Fiend Shard 3: Blood Ranger");
  wheel(RANGER_NEEDS, "blood ranger");
  buyStock(RANGER_SHOP, RANGER_MAP, RANGER, "Blood Ranger", 1);
  if (!owns(RANGER)) {
    stopRun("fiend shard 3: shop " + RANGER_SHOP + " took the materials and paid no Blood Ranger");
  }
}

function envenomedEdge(): void {
  if (owns(EDGE)) return;
  bot.notify("Fiend Shard 3: Envenomed Edge of Nulgath");

  if (!owns(FANG)) {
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
          "fiend shard 3: " + part.item + " did not drop off " + part.monster + " in " + part.map
        );
      }
    }
    bot.travel("museum");
    bot.clickMapItem(MUSEUM_OBJECT);
    bot.pickupNow("*");
    if (!owns(FANG)) {
      stopRun("fiend shard 3: the intel is held but museum object " + MUSEUM_OBJECT + " did not assemble the " + FANG);
    }
  }

  wheel(EDGE_NEEDS, "envenomed edge");
  buyStock(EDGE_SHOP, EDGE_MAP, EDGE, "Envenomed Edge of Nulgath", 1);
  if (!owns(EDGE)) {
    stopRun("fiend shard 3: shop " + EDGE_SHOP + " took the materials and paid no Envenomed Edge");
  }
}

function enchantedOrbs(): void {
  if (owns(ORB)) return;
  bot.notify("Fiend Shard 3: ArchFiend Enchanted Orbs");

  if (bag(FRESH_SOUL) < FRESH_WANT || !owns(UNI36)) {
    let turns = 0;
    while ((bag(FRESH_SOUL) < FRESH_WANT || !owns(UNI36)) && turns < 14) {
      turns += 1;
      const before = bag(FRESH_SOUL);
      bot.questPlan(DEAL_QUEST, {
        "52587": [
          { farm: { item: 52587, monster: "*", map: "citadel", cell: CITADEL_CELL, source: "temp" } },
        ],
      });
      if (bag(FRESH_SOUL) <= before) {
        stopRun(
          "fiend shard 3: 7293 paid no Fresh Soul (held " +
            bag(FRESH_SOUL) +
            "/" +
            FRESH_WANT +
            " after " +
            turns +
            " turn-ins)"
        );
      }
    }
  }

  if (bag(UNI25) < 1) {
    if (!owns(UNMOULDED)) buyStock(ESSENCE_SHOP, ORB_MAP, UNMOULDED, "Unmoulded Fiend Essence", 1);
    buyStock(ESSENCE_SHOP, ORB_MAP, UNI25, "Unidentified 25", 1);
    if (bag(UNI25) < 1) {
      stopRun("fiend shard 3: shop " + ESSENCE_SHOP + " paid no Unidentified 25");
    }
  }

  wheel(ORB_NEEDS, "archfiend enchanted orbs");
  buyStock(ORB_SHOP, ORB_MAP, ORB, "ArchFiend Enchanted Orbs", 1);
  if (!owns(ORB)) {
    stopRun("fiend shard 3: shop " + ORB_SHOP + " took the materials and paid no ArchFiend Enchanted Orbs");
  }
}

// `done()` alone reads the chain slot, which a later rung also raises; the quest's
// own completion is the record that says this link is finished.
/// One rung of the ladder: what it is called, whether it is already held, and how
/// it is gathered. The order is the gbot's, which is the order that spends the
/// fewest turns — the essence last, directly before the hand-in.
type Step = { name: string; held: () => boolean; take: () => void };

function essence(): void {
  if (bag(ESSENCE) >= ESSENCE_WANT) return;
  bot.notify("Fiend Shard 3: Essence of Nulgath " + bag(ESSENCE) + "/" + ESSENCE_WANT);
  // A permanent requirement, so holding sixty is already enough — this is a gap,
  // not a fresh-count run.
  bot.farm({
    item: ESSENCE,
    qty: ESSENCE_WANT,
    pickup: [ESSENCE],
    monster: ESSENCE_MONSTER,
    map: ESSENCE_MAP,
    notify: "essence of nulgath {held}/{qty}",
  });
  if (bag(ESSENCE) < ESSENCE_WANT) {
    stopRun("fiend shard 3: Essence of Nulgath " + bag(ESSENCE) + "/" + ESSENCE_WANT + " after the farm");
  }
}

const STEPS: Step[] = [
  { name: "Void Soul of Nulgath", held: () => owns(VOID_SOUL), take: voidSoul },
  { name: "Blood Ranger", held: () => owns(RANGER), take: bloodRanger },
  { name: "Envenomed Edge of Nulgath", held: () => owns(EDGE), take: envenomedEdge },
  { name: "ArchFiend Enchanted Orbs", held: () => owns(ORB), take: enchantedOrbs },
  { name: "Essence of Nulgath", held: () => bag(ESSENCE) >= ESSENCE_WANT, take: essence },
];

/// The gbot's `Start` label, as a loop: first step still short, take it, start
/// again from the top. A step that a previous pass filled is skipped by name.
const PASSES = STEPS.length * 3;

if (bot.quest(QUEST).completed() === true || bot.quest(QUEST).done()) {
  bot.notify("Fiend Shard 3: 9557 already done");
} else {
  requireLevel("fiend shard 3", LEVEL);

  // Step one of the gbot's ladder is the accept itself: every material below can
  // be held while the quest is open, and the counters only read while it is.
  const quest = bot.quest(QUEST);
  if (quest.active() !== true) quest.accept();
  if (quest.active() !== true) {
    stopRun("fiend shard 3: quest " + QUEST + " would not open on this character");
  }

  let passes = 0;
  let next: Step | null = null;
  for (const step of STEPS) {
    if (step.held()) continue;
    next = step;
    break;
  }
  while (next !== null) {
    passes += 1;
    if (passes > PASSES) {
      stopRun(
        "fiend shard 3: " + PASSES + " ladder passes and still short — " +
          nationNames(nationShort([
            { item: VOID_SOUL, name: "Void Soul of Nulgath", qty: 1 },
            { item: RANGER, name: "Blood Ranger", qty: 1 },
            { item: EDGE, name: "Envenomed Edge", qty: 1 },
            { item: ORB, name: "ArchFiend Enchanted Orbs", qty: 1 },
            { item: ESSENCE, name: "Essence of Nulgath", qty: ESSENCE_WANT },
          ]))
      );
    }
    bot.notify("Fiend Shard 3: step " + passes + " — " + next.name);
    next.take();

    next = null;
    for (const step of STEPS) {
      if (step.held()) continue;
      next = step;
      break;
    }
  }

  bot.questPlan(QUEST, {});
  if (bot.quest(QUEST).done() !== true) {
    stopRun("fiend shard 3: every material is held and 9557 did not move the chain slot");
  }
  bot.notify("Fiend Shard 3: 9557 done");
}
