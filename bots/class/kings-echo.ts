/// name: King's Echo
/// desc: Unlock the King's Echo class.
///
/// Skua's chain: level 80, Good and Swordhaven rank 10, Alden's Liberation
/// Armor from the three Bocklin merges, the four accept items of 10439, then
/// 10438 and the class at shop 2630 in Termina Temple.
///
/// Reputation is a guard, not a farm: both factions must already be rank 10,
/// and the bot stops with the rank it found otherwise.
///
/// The three Bocklin repeatables share slot 585 (values 10/20/30), so `done()`
/// turns true after the first turn-in and `questPlan` cannot drive them. They
/// run through `quest.register` plus explicit kill counts, looping on the held
/// reward count instead.

const SANCTUM = "bocklinsanctum";
const GROVE = "bocklingrove";
const BCASTLE = "bocklincastle";
const ALCHEMY = "alchemyacademy";
const TEMPLE = "terminatemple";

const TREASURY_SHOP = 2578;
const GROVE_SHOP = 2576;
const ARMORY_SHOP = 2577;
const VOUCHER_SHOP = 2036;
const CLASS_SHOP = 2630;
const MACE_SHOP = 2631;

const ARMOR = 93592;
const LYNA_ARMOR = 93590;
const VALEN_ARMOR = 93591;
const ORNAMENT = 92886;
const SHARD = 93612;
const RUNE = 92791;
const FRAGMENT = 93763;
const VOUCHER_100K = 62749;
const VOUCHER_500K = 61043;
const SCALE = 93645;
const BLOOD = 44209;
const TRACE = 74259;

// Quest items: the cycle farms each to the quest's own quantity, so a met
// requirement stops the hunt instead of finishing a fixed kill count.
const TWISTED_ARMS = 93607;
const WREATH_OF_ASTER = 93608;
const GOLDEN_ANJOU = 93609;
const UNDEAD_FLAG = 93558;
const WRAITH_SCREAM = 93559;
const NECROMANCER_COIN = 93560;
const BLACK_FLEUR = 93687;

const CROWN = 95745;
const REFORGED = 95744;
const SWORD = 95760;
const MACE = 96387;
const CLASS = 95742;

const GOOD = 5;
const SWORDHAVEN = 37;

const Q_ORNAMENT = 10253;
const Q_SHARD = 10240;
const Q_RUNE = 10266;

function fail(message: string): never {
  throw new Error(message);
}

/// A saga counts as finished when either read says so.
///
/// `questValue(slot)` is the client's own local slot string (`getQuestValue`),
/// and a slot the session has not touched reads 0 even for a character that
/// finished that saga years ago - which is what a player who had done all of
/// Age of Ruin was told. The quest record carries the same `once` + `done`
/// flags the client shows in its own quest list, so a one-time quest's
/// `completed()` is the second opinion. Both negative is a real stop; either
/// one is enough to walk past the gate.
function finished(quest: number, slot: number, rung: number): boolean {
  if (bot.quest(quest).completed() === true) return true;
  return (bot.questValue(slot) as number) >= rung;
}

function held(idOrName: number | string): number {
  const item = bot.itemState(idOrName) as { qty: number };
  return item.qty;
}

/// Backpack count, with a floor copy claimed first and a banked copy pulled
/// after. A reward can sit unclaimed on the floor, and a banked crown is
/// still owned; either case must not make the script farm the chapter twice.
function owned(id: number, name: string): number {
  const bag = held(id);
  if (bag > 0) return bag;
  bot.pickupNow(id);
  const claimed = held(id);
  if (claimed > 0) return claimed;
  bot.ensureItemState(name, 1);
  return held(id);
}

/// One map object or floor drop, item-driven. `qty` comes from the caller
/// because nothing here is a live quest requirement.
type CollectOpts = {
  // Per-fight ceiling, for a boss that outlasts the default.
  timeout?: number;
  // Zero for a drop under a few percent: a dry streak is not a bad item id.
  noProgressTimeout?: number;
  // Says the drop landed, with `{held}`/`{qty}` expanded by the engine.
  notify?: string;
};

function collect(
  item: number,
  monster: string,
  map: string,
  qty: number,
  opts?: CollectOpts
): void {
  if (held(item) >= qty) return;
  const spec: {
    item: number;
    monster: string;
    map: string;
    qty: number;
    timeout?: number;
    noProgressTimeout?: number;
    notify?: string;
  } = { item, monster, map, qty };
  if (opts?.timeout) spec.timeout = opts.timeout;
  if (opts?.noProgressTimeout !== undefined) {
    spec.noProgressTimeout = opts.noProgressTimeout;
  }
  if (opts?.notify) spec.notify = opts.notify;
  bot.farm(spec);
}

/// A repeatable quest that pays `item`. The sweep is forced on every parked
/// call (`interval: 0`) so a cycle cannot outrun its turn-in.
function repeat(item: number, target: number, quest: number, cycle: () => void): void {
  if (held(item) >= target) return;
  bot.quest.register([quest], { choice: 0, interval: 0 });
  const ceiling = target * 12;
  let rounds = 0;
  while (held(item) < target) {
    // The reward is granted by the turn-in, but a pending reward that landed
    // on the floor would never enter the bag on its own; claim it before the
    // next cycle so `held` can see it and the loop can end.
    bot.pickupNow(item);
    if (held(item) >= target) break;
    cycle();
    rounds += 1;
    if (rounds > ceiling) {
      bot.quest.unregister([quest]);
      fail("item " + item + " stuck at " + held(item) + "/" + target);
    }
  }
  bot.quest.unregister([quest]);
}

/// Stock a shop item by id at its own map, respecting a reported buy limit.
function stock(shop: number, map: string, item: number, target: number): void {
  // A banked stack is still bought gold; withdraw it before paying again.
  bot.ensureItemState(item, target);
  while (held(item) < target) {
    const left = target - held(item);
    bot.travel(map);
    const bought = bot.buyItemState(shop, item, left) as {
      ok: boolean;
      status: string;
      limit: number | null;
    };
    if (bought.ok) continue;
    if (
      bought.status === "gated" &&
      typeof bought.limit === "number" &&
      bought.limit > 0 &&
      bought.limit < left
    ) {
      const part = bot.buyItemState(shop, item, bought.limit) as {
        ok: boolean;
        status: string;
      };
      if (!part.ok) fail("buy " + item + " at shop " + shop + ": " + part.status);
      continue;
    }
    fail("buy " + item + " at shop " + shop + " (" + map + "): " + bought.status);
  }
}

/// One merge purchase. The record carries its own `turnin`, so the client
/// exchanges the materials and the op waits for the grant.
function merge(shop: number, map: string, name: string): void {
  bot.travel(map);
  const bought = bot.buyItemState(shop, name, 1) as { ok: boolean; status: string };
  if (!bought.ok) fail("merge " + name + " at shop " + shop + ": " + bought.status);
}

function armorChain(): void {
  bot.notify("King's Echo: Bocklin materials");

  // 10253 Anjou Fleur — 1 Bocklin Ornament, rolled up to 4.
  repeat(ORNAMENT, 120, Q_ORNAMENT, () => {
    collect(TWISTED_ARMS, "Warped Revenant", BCASTLE, 50);
    collect(WREATH_OF_ASTER, "Faceless Ritualist", BCASTLE, 25);
    collect(GOLDEN_ANJOU, "Headless Knight", BCASTLE, 1, { timeout: 1200 });
  });

  // 10240 Die Heimkehr — 1 Enthralling Gem Shard.
  repeat(SHARD, 160, Q_SHARD, () => {
    collect(UNDEAD_FLAG, "Undead Garde", GROVE, 9);
    collect(WRAITH_SCREAM, "Garde Wraith", GROVE, 6);
    collect(NECROMANCER_COIN, "Elder Necromancer", GROVE, 1, { timeout: 1200 });
  });

  // 10266 Rootless Lilies — 1 Thronekeeper's Rune.
  repeat(RUNE, 100, Q_RUNE, () => {
    collect(BLACK_FLEUR, "Thronekeeper", SANCTUM, 1, { timeout: 1200 });
  });

  // About 5% a kill and 20 of them: a dry streak is normal, and each one
  // landing is worth a notification.
  collect(FRAGMENT, "King Alteon", "alteonfight", 20, {
    timeout: 1200,
    noProgressTimeout: 0,
    notify: "King's Echo: armor fragment {held}/{qty}",
  });
  // Both are one-of merge materials the community calls the long part of the
  // chain: no published rate, so say it out loud when one lands.
  collect(SCALE, "Victorious", "darkplane", 1, {
    timeout: 1200,
    noProgressTimeout: 0,
    notify: "King's Echo: Victorious' Golden Scale",
  });
  collect(BLOOD, "Dethrix", "ebondungeon", 1, {
    timeout: 1200,
    noProgressTimeout: 0,
    notify: "King's Echo: Monster Blood",
  });

  // 20 needs the armor, 8 each need the two nested suits, 8 for Lynaria's.
  stock(VOUCHER_SHOP, ALCHEMY, VOUCHER_100K, 36);

  if (held(LYNA_ARMOR) < 1) merge(GROVE_SHOP, GROVE, "Champion Lynaria Armor");
  if (held(VALEN_ARMOR) < 1) merge(ARMORY_SHOP, BCASTLE, "Valen's Knightly Armor");
  if (held(ARMOR) < 1) merge(TREASURY_SHOP, SANCTUM, "Alden's Liberation Armor");
}

const TRACE_FARM = {
  item: TRACE,
  monster: "Champion of Chaos",
  map: "ultradrakath",
  // 923,300 HP: one fight can outlast the default fight ceiling.
  timeout: 1800,
  // Under 1%: a dry spell must not end the run.
  noProgressTimeout: 0,
  // Thirteen drops, so report each one as it lands.
  notify: "King's Echo: Trace of Chaos {held}/{qty}",
};

/// 10440 Purify The Crown. The Queen of Monsters map expects the QOM story
/// value, which Skua writes client-side; do the same instead of stalling.
function crown(): void {
  bot.notify("King's Echo: King Alteon's Crown");
  const qom = bot.questValue(426) as number;
  if (qom < 33) bot.setQuestValue(426, 33);

  bot.questPlan(
    10440,
    {
      "96121": [{ farm: { item: 96121, monster: "Slugwrath", map: "dreadhaven" } }],
      "96122": [
        {
          farm: {
            item: 96122,
            monster: "Queen of Monsters",
            map: "transformation",
            timeout: 1200,
          },
        },
      ],
      "74259": [{ farm: TRACE_FARM }],
    },
    { choice: 0 }
  );
}

/// 10441 The King's Armor. The gold pieces are `*` drops from one cell each,
/// so every handler pins the cell Skua uses.
function reforged(): void {
  bot.notify("King's Echo: Alteon's Reforged Armor");
  if (held(ARMOR) < 1) armorChain();

  stock(VOUCHER_SHOP, ALCHEMY, VOUCHER_500K, 100);

  bot.questPlan(
    10441,
    {
      "94980": [{ farm: { item: 94980, monster: "*", cell: "r5", map: "thelimacity", timeout: 600 } }],
      "96124": [
        {
          farm: {
            item: 96124,
            monster: "*",
            cell: "r9",
            map: "liatarahill",
            timeout: 600,
            notify: "King's Echo: Skye Gold {held}/{qty}",
          },
        },
      ],
      // 96123 Atlas Gold — the Atlas Kingdom packs in r2. King Zedek in Atlas
      // Falls drops it too, but his true damage kills a support-heavy party, so
      // the packs are the source.
      "96123": [
        {
          farm: {
            item: 96123,
            monster: "*",
            cell: "r2",
            map: "atlaskingdom",
            timeout: 600,
            notify: "King's Echo: Atlas Gold {held}/{qty}",
          },
        },
      ],
      "96125": [{ farm: { item: 96125, monster: "*", cell: "r9", map: "camlan", timeout: 600 } }],
    },
    { choice: 0 }
  );
}

/// 10442 The Path of the King.
function dragonSword(): void {
  bot.notify("King's Echo: Royal Dragon Sword");
  const me = bot.me() as { access: number };
  const member = me.access > 0;
  const defilerMap = member ? "shattersword" : "infernalarena";
  const defilerName = member ? "Graveclaw the Defiler" : "Destructive Defiler";

  bot.questPlan(
    10442,
    {
      "96129": [{ farm: { item: 96129, monster: "*", cell: "r9", map: "chaoswar", timeout: 600 } }],
      "96128": [
        { farm: { item: 96128, monster: "Sepulchure", map: "falcontower", timeout: 1200 } },
      ],
      "96130": [
        { farm: { item: 96130, monster: "Volgritian", map: "naoisegrave", timeout: 1200 } },
      ],
      "96126": [
        {
          farm: {
            item: 96126,
            monster: defilerName,
            map: defilerMap,
            timeout: 1200,
          },
        },
      ],
      "96127": [
        { farm: { item: 96127, monster: "Dethrix", map: "ebondungeon", timeout: 1200 } },
      ],
    },
    { choice: 0 }
  );
}

if (owned(CLASS, "King's Echo") < 1) {
  const me = bot.me() as { level: number };
  if (me.level < 80) fail("level " + me.level + ", need 80");

  const good = bot.rep(GOOD) as { found: boolean; rank: number };
  const swordhaven = bot.rep(SWORDHAVEN) as { found: boolean; rank: number };
  if (!good.found || good.rank < 10) {
    fail("Good is rank " + (good.found ? good.rank : 0) + ", need 10");
  }
  if (!swordhaven.found || swordhaven.rank < 10) {
    fail("Swordhaven is rank " + (swordhaven.found ? swordhaven.rank : 0) + ", need 10");
  }

  const shadowfall = bot.questValue(283) as number;
  if (shadowfall < 29) {
    fail(
      "Shadowfall's Rise is not finished (slot 283 = " +
        shadowfall +
        " of 29) — run bots/story/shadowfalls-rise.ts first"
    );
  }
  if (!finished(9851, 557, 33)) {
    fail(
      "Age of Ruin is not finished (quest 9851 not completed, slot 557 = " +
        (bot.questValue(557) as number) +
        ") — run bots/story/age-of-ruin/01-termina-temple.ts through 16-cold-thunder.ts first"
    );
  }
  // The class is gated on all thirteen Chaos Lords, and this is not a formality:
  // the crown quest (10440) spends thirteen Trace of Chaos, one per lord. The
  // reference walks the same saga before anything else (Core13LoC.Complete13LOC).
  if (!finished(3881, 182, 7)) {
    fail(
      "13 Lords of Chaos is not finished (quest 3881 The Final Showdown!, slot 182 = " +
        (bot.questValue(182) as number) +
        " of 7) — run bots/story/chaos-lords/01-prologue.ts through 15-khasaanda-troll.ts first; " +
        "the crown quest 10440 spends 13 Trace of Chaos, one a lord"
    );
  }

  const finale = bot.quest(10439);
  if (!finale.done()) {
    // Inside this branch nothing has been consumed yet, so a missing accept
    // item really is unfarmed. An active 10439 has already eaten them.
    if (!finale.active()) {
      if (owned(MACE, "Alden's Mace") < 1) {
        bot.notify("King's Echo: Alden's Mace");
        stock(MACE_SHOP, "castle", MACE, 1);
      }
      if (owned(CROWN, "King Alteon's Crown") < 1) crown();
      if (owned(REFORGED, "Alteon's Reforged Armor") < 1) reforged();
      if (owned(SWORD, "Royal Dragon Sword") < 1) dragonSword();
    }

    if (!bot.quest(10438).done()) {
      bot.questPlan(10438, {
        "96120": [{ gather: { id: 15048, map: TEMPLE } }],
      });
    }

    bot.notify("King's Echo: Echo of the King");
    bot.questPlan(10439, {});
  }

  bot.travel(TEMPLE);
  const bought = bot.buyItemState(CLASS_SHOP, CLASS, 1) as { ok: boolean; status: string };
  if (!bought.ok) fail("buy King's Echo at shop " + CLASS_SHOP + ": " + bought.status);
  bot.notify("King's Echo unlocked");
} else {
  bot.notify("King's Echo already owned");
}
