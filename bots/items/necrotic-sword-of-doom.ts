/// name: Necrotic Sword of Doom
/// desc: Farm the Necrotic Sword of Doom through the shadowfall merge chain.

const NSOD = 30629;
const SHADOWFALL = "shadowfall";
const SHOP = 793;

const AURA = 30613;
const AURA_WANT = 7500;
const SDKA = 14474;
const SDKA_QUEST = 4439;
const MEMBER_QUEST = 4438;
const FREE_QUEST = 4432;
const AURA_CHOICE = 2;

const BARIUM = 11932;
const BARIUM_NAME = "Barium";
const BARIUM_DOOM = "Barium of Doom";
const AXE = 1708;
const RAW_ORE = 11483;
const MINE = 2091;
const MINE_CHOICE = 1;

const BONES = 30620;
const BONES_NAME = "Bones from the Void Realm";
const BONE_DUST = 598;
const UNDERB = "battleunderb";

const TIMELORD = 30624;
const TIMELORD_NAME = "Time Lord's Necronomicon";
const HOURGLASS = 30617;
const HOURGLASS_NAME = "Chaorrupted Hourglass";
const DRAGONOID_HOURS = 15004;
const SCROLL = 30618;
const SCROLL_NAME = "(Necro) Scroll of Dark Arts";

const BLADE_ESSENCE = 30612;
const PRIMARCH_HILT = 30616;
const CELESTITE = 6699;
const ENERGY = 11285;

const UNENHANCED_BLADE = 30615;
const UNENHANCED_HILT = 30621;
const UNENHANCED_AURA = 30625;

const ENERGIZED_BLADE = "Energized Blade";
const ENERGIZED_HILT = "Energized Hilt";
const ENERGIZED_AURA = "Energized Aura";
const NS_BLADE = "Necrotic Sword's Blade";
const NS_HILT = "Necrotic Sword's Hilt";
const NS_AURA = "Necrotic Sword's Aura";

const DOOM_HEART = 30628;
const PARCHMENT = 18871;
const BADGE_QUEST = 7652;

const FIND_BLADE = 4433;
const FIND_HILT = 4434;
const FIND_AURA = 4435;
const SOUL = 939;
const SOUL_CHOICE = 1;

const SDKA_HANDLERS = {
  "30668": [
    { farm: { item: 30668, monster: "*", map: "shadowrealmpast", cell: "Enter", pickup: [30668] } },
  ],
  "30669": [
    {
      farm: {
        item: 30669,
        monster: "Shadow Lord",
        map: "shadowrealmpast",
        cell: "r4",
        timeout: 900,
        pickup: [30669],
      },
    },
  ],
};

const MEMBER_HANDLERS = {
  "30665": [{ farm: { item: 30665, monster: "*", map: "reddeath", cell: "r2", pickup: [30665] } }],
  "30666": [{ farm: { item: 30666, monster: "*", map: "neverworldb", cell: "r2", pickup: [30666] } }],
  "30667": [
    {
      farm: {
        item: 30667,
        monster: "Zombie King Alteon",
        map: "doomwar",
        timeout: 900,
        pickup: [30667],
      },
    },
  ],
};

const FREE_HANDLERS = {
  "30602": [{ farm: { item: 30602, monster: "Astral Ephemerite", map: "timespace", pickup: [30602] } }],
  "30603": [
    { farm: { item: 30603, monster: "Belrot The Fiend", map: "citadel", pickup: [30603] } },
  ],
  "30604": [
    { farm: { item: 30604, monster: "Black Knight", map: "greenguardwest", pickup: [30604] } },
  ],
  "30605": [{ farm: { item: 30605, monster: "Tiger Leech", map: "mudluk", pickup: [30605] } }],
  "30606": [
    { farm: { item: 30606, monster: "Carnax", map: "aqlesson", timeout: 900, pickup: [30606] } },
  ],
  "30607": [
    { farm: { item: 30607, monster: "Chaos Vordred", map: "necrocavern", timeout: 900, pickup: [30607] } },
  ],
  "30608": [{ farm: { item: 30608, monster: "Dai Tengu", map: "hachiko", timeout: 900, pickup: [30608] } }],
  "30609": [
    { farm: { item: 30609, monster: "Unending Avatar", map: "timevoid", timeout: 900, pickup: [30609] } },
  ],
  "30610": [
    {
      farm: {
        item: 30610,
        monster: "Void Dragon",
        map: "dragonchallenge",
        timeout: 900,
        pickup: [30610],
      },
    },
  ],
  "30611": [
    { farm: { item: 30611, monster: "Creature Creation", map: "maul", pickup: [30611] } },
  ],
};

const SOUL_HANDLERS = {
  "6704": [
    {
      farm: {
        item: 6704,
        monster: "Bone Terror",
        map: "battleundera",
        source: "temp",
        pickup: [6704, 598],
      },
    },
  ],
  "6705": [
    {
      farm: {
        item: 6705,
        monster: "Undead Champion",
        map: "battleunderb",
        source: "temp",
        pickup: [6705, 598],
      },
    },
  ],
  "6706": [
    {
      farm: {
        item: 6706,
        monster: "Crystalized Jellyfish",
        cell: "r5",
        map: "battleunderc",
        source: "temp",
        pickup: [6706, 598],
      },
    },
  ],
};

function nsodHas(name: string): boolean {
  return (bot.itemState(name) as { qty: number }).qty > 0;
}

function farmVoidAuras(qty: number): void {
  if (heldQty(AURA) >= qty) return;
  requireRank("necrotic sword of doom", "Evil", 10);

  const sdka = heldQty(SDKA) > 0;
  const member = (bot.me() as { upgraded: boolean }).upgraded === true;
  const quest = sdka ? SDKA_QUEST : member ? MEMBER_QUEST : FREE_QUEST;
  const handlers = sdka ? SDKA_HANDLERS : member ? MEMBER_HANDLERS : FREE_HANDLERS;

  let held = heldQty(AURA);
  while (!bot.ShouldExit && held < qty) {
    bot.questPlan(quest, handlers, { choice: AURA_CHOICE });
    const after = heldQty(AURA);
    if (after <= held) {
      stopRun("necrotic sword of doom: quest " + quest + " turned in at " + after + "/" + qty + " without a Void Aura");
    }
    held = after;
  }
}

function farmBoneDust(qty: number): void {
  if (heldQty(BONE_DUST) >= qty) return;
  bot.farm({
    item: BONE_DUST,
    qty: qty,
    pickup: BONE_DUST,
    monster: "*",
    cell: "Enter",
    map: UNDERB,
    notify: "nsod bone dust {held}/{qty}",
  });
}

function farmUndeadEnergy(qty: number): void {
  if (heldQty(ENERGY) >= qty) return;
  bot.farm({
    item: ENERGY,
    qty: qty,
    pickup: ENERGY,
    monster: "*",
    map: UNDERB,
    noProgressTimeout: 0,
    notify: "nsod undead energy {held}/{qty}",
  });
}

function farmCelestite(qty: number): void {
  if (heldQty(CELESTITE) >= qty) return;
  let held = heldQty(CELESTITE);
  while (!bot.ShouldExit && heldQty(CELESTITE) < qty) {
    const before = heldQty(CELESTITE);
    bot.questPlan(SOUL, SOUL_HANDLERS, { choice: SOUL_CHOICE });
    held = heldQty(CELESTITE);
    if (held <= before) {
      stopRun("necrotic sword of doom: soul searching paid no cavern celestite at " + held + "/" + qty);
    }
  }
}

function farmBariumMetal(qty: number): void {
  if (heldQty(BARIUM) >= qty) return;
  if (bot.quest(MINE).dailyComplete()) {
    stopRun("necrotic sword of doom: mine crafting is spent today and barium is at " + heldQty(BARIUM) + "/" + qty);
  }
  while (!bot.ShouldExit && heldQty(BARIUM) < qty) {
    const before = heldQty(BARIUM);
    bot.questPlan(
      MINE,
      {
        "1708": [{ farm: { item: AXE, monster: "Balboa", map: "stalagbite" } }],
        "11483": [{ farm: { item: RAW_ORE, monster: "Balboa", map: "stalagbite", source: "temp" } }],
      },
      { choice: MINE_CHOICE }
    );
    if (heldQty(BARIUM) <= before) {
      stopRun("necrotic sword of doom: mine crafting paid no barium at " + heldQty(BARIUM) + "/" + qty);
    }
    if (bot.quest(MINE).dailyComplete() && heldQty(BARIUM) < qty) {
      stopRun("necrotic sword of doom: mine crafting is spent today at " + heldQty(BARIUM) + "/" + qty);
    }
  }
}

function buyMerge(item: string, qty: number): void {
  bot.travel(SHADOWFALL);
  const trade = bot.buyItemState(SHOP, item, qty) as { ok: boolean; status: string };
  if (!trade.ok) {
    stopRun("necrotic sword of doom: shop " + SHOP + " refused " + item + " (" + trade.status + ")");
  }
}

function ensureBariumDoom(qty: number): void {
  if (heldQty(BARIUM) + (bot.itemState(BARIUM_DOOM) as { qty: number }).qty >= qty) return;
  while (!bot.ShouldExit && (bot.itemState(BARIUM_DOOM) as { qty: number }).qty < qty) {
    farmBariumMetal(heldQty(BARIUM) + 1 > qty ? heldQty(BARIUM) : heldQty(BARIUM) + 1);
    farmVoidAuras(heldQty(AURA) + 50 > AURA_WANT ? AURA_WANT : heldQty(AURA) + 50);
    buyMerge(BARIUM_DOOM, 1);
  }
}

function ensureBones(qty: number): void {
  if (heldQty(BONES) >= qty) return;
  while (!bot.ShouldExit && heldQty(BONES) < qty) {
    const missing = qty - heldQty(BONES);
    farmBoneDust(heldQty(BONE_DUST) + missing * 50 > 10000 ? 10000 : heldQty(BONE_DUST) + missing * 50);
    farmVoidAuras(heldQty(AURA) + missing * 50 > AURA_WANT ? AURA_WANT : heldQty(AURA) + missing * 50);
    buyMerge(BONES_NAME, missing);
    if (heldQty(BONES) < qty && heldQty(BONE_DUST) < 50) {
      stopRun("necrotic sword of doom: bones stalled at " + heldQty(BONES) + "/" + qty);
    }
  }
}

function ensureHourglass(qty: number): void {
  if (heldQty(HOURGLASS) >= qty) return;
  if (heldQty(DRAGONOID_HOURS) < 1) {
    bot.farm({ item: DRAGONOID_HOURS, qty: 1, monster: "Dragonoid", map: "mqlesson" });
  }
  bot.farm({
    item: HOURGLASS,
    qty: qty,
    monster: "Chaos Lord Iadoa",
    map: "timespace",
    timeout: 900,
  });
}

function ensureScroll(qty: number): void {
  if (heldQty(SCROLL) >= qty) return;
  bot.farm({
    item: SCROLL,
    qty: qty,
    monster: "Ultra Vordred",
    map: "epicvordred",
    timeout: 1800,
  });
}

function ensureTimeLord(qty: number): void {
  if (heldQty(TIMELORD) >= qty) return;
  while (!bot.ShouldExit && heldQty(TIMELORD) < qty) {
    const missing = qty - heldQty(TIMELORD);
    ensureHourglass(heldQty(HOURGLASS) + missing * 10);
    ensureScroll(heldQty(SCROLL) + missing);
    farmVoidAuras(heldQty(AURA) + missing * 100 > AURA_WANT ? AURA_WANT : heldQty(AURA) + missing * 100);
    buyMerge(TIMELORD_NAME, missing);
  }
}

function unlockUndeadEnergy(): void {
  if (!bot.quest(2066).done()) {
    buyStock(276, "doomwood", 8687, "Blinding Light of Destiny Handle", 1);
    bot.questPlan(2066, {});
  }
  if (!bot.quest(2067).done()) {
    buyStock(276, "doomwood", 7691, "Bonegrinder Medal", 1);
    bot.questPlan(2067, {});
  }
  if (bot.quest(2084).done()) return;

  bot.quest.register([2082, 2083], { choice: 0 });
  bot.farm({
    item: 12184,
    qty: 100,
    monster: "*",
    map: UNDERB,
    noProgressTimeout: 0,
    notify: "nsod spirit orb {held}/{qty}",
  });
  bot.quest.unregister([2082, 2083]);

  bot.questPlan(
    2084,
    {
      "18350": [{ farm: { item: 18350, monster: "Ephemerite", map: "timevoid", source: "temp" } }],
    },
    { choice: 0 }
  );
}

function doFindBlade(): void {
  if (heldQty(UNENHANCED_BLADE) > 0) return;
  // The essence only rolls while 4433 is open: it is that quest's requirement, and
  // the drop is gated on it. The accept therefore comes before the farm — the run
  // spent its whole window on a monster that could not pay.
  const bladeQuest = bot.quest(FIND_BLADE);
  if (bladeQuest.active() !== true) bladeQuest.accept();

  if (heldQty(BLADE_ESSENCE) < 1) {
    // Blade Essence is the Chaorrupted Armor's drop in chaoscrypt and one of the
    // NSoD's slow pieces: a 600s no-progress window is the wrong clock for it, and
    // that window — not the farm — is what ended the run at fifteen minutes. Bites:
    // each carries its own deadline and `noProgressTimeout: 0`, so a dry half hour
    // is a bite that ended, not a run that died.
    let bites = 0;
    while (heldQty(BLADE_ESSENCE) < 1) {
      bites += 1;
      try {
        bot.farm({
          item: BLADE_ESSENCE,
          qty: 1,
          monster: "Chaorrupted Armor",
          map: "chaoscrypt",
          noProgressTimeout: 0,
          timeout: 900,
          notify: "blade essence {held}/{qty} (bite " + bites + ")",
        });
      } catch (error) {
        // A bite that ends on its own deadline is the plan, not the end.
      }
    }
    bot.notify("nsod: blade essence after " + bites + " bites");
  }
  ensureBariumDoom((bot.itemState(BARIUM_DOOM) as { qty: number }).qty + 1);
  farmVoidAuras(heldQty(AURA) + 10 > AURA_WANT ? AURA_WANT : heldQty(AURA) + 10);
  bot.questPlan(FIND_BLADE, {
    // Reached only if the bite loop above left the requirement short.
    "30612": [
      {
        farm: {
          item: BLADE_ESSENCE,
          monster: "Chaorrupted Armor",
          map: "chaoscrypt",
          noProgressTimeout: 0,
          timeout: 900,
        },
      },
    ],
    "30613": [{ farm: { item: AURA, monster: "*", map: "shadowrealmpast" } }],
    "30614": [{ farm: { item: BARIUM, monster: "Balboa", map: "stalagbite" } }],
  });
}

function doFindHilt(): void {
  if (heldQty(UNENHANCED_HILT) > 0) return;
  if (heldQty(PRIMARCH_HILT) < 1) {
    bot.farm({
      item: PRIMARCH_HILT,
      qty: 1,
      monster: "Colossal Primarch",
      map: "bosschallenge",
      timeout: 900,
    });
  }
  farmCelestite(800);
  farmUndeadEnergy(5000);
  ensureBones(heldQty(BONES) + 50);
  farmVoidAuras(heldQty(AURA) + 10 > AURA_WANT ? AURA_WANT : heldQty(AURA) + 10);
  bot.questPlan(FIND_HILT, {
    "30616": [
      { farm: { item: PRIMARCH_HILT, monster: "Colossal Primarch", map: "bosschallenge", timeout: 900 } },
    ],
    "6699": [{ farm: { item: CELESTITE, monster: "*", map: UNDERB } }],
    "30620": [{ farm: { item: BONE_DUST, monster: "*", map: UNDERB } }],
    "11285": [{ farm: { item: ENERGY, monster: "*", map: UNDERB, noProgressTimeout: 0 } }],
    "30613": [{ farm: { item: AURA, monster: "*", map: "shadowrealmpast" } }],
  });
}

function doFindAura(): void {
  if (heldQty(UNENHANCED_AURA) > 0) return;
  doFindBlade();
  doFindHilt();
  ensureTimeLord(heldQty(TIMELORD) + 1);
  ensureHourglass(heldQty(HOURGLASS) + 1);
  ensureScroll(heldQty(SCROLL) + 1);
  farmVoidAuras(heldQty(AURA) + 10 > AURA_WANT ? AURA_WANT : heldQty(AURA) + 10);
  const auraQuest = heldQty(8012) > 0 ? 4435 : 4436;
  bot.questPlan(auraQuest, {
    "30624": [{ farm: { item: TIMELORD, monster: "*", map: UNDERB } }],
    "30613": [{ farm: { item: AURA, monster: "*", map: "shadowrealmpast" } }],
    "30615": [{ farm: { item: UNENHANCED_BLADE, monster: "Chaorrupted Armor", map: "chaoscrypt" } }],
    "30617": [{ farm: { item: HOURGLASS, monster: "Chaos Lord Iadoa", map: "timespace", timeout: 900 } }],
    "30618": [{ farm: { item: SCROLL, monster: "Ultra Vordred", map: "epicvordred", timeout: 1800 } }],
    "30621": [{ farm: { item: UNENHANCED_HILT, monster: "*", map: UNDERB } }],
  });
}

function ensureEnergizedBlade(): void {
  if (nsodHas(ENERGIZED_BLADE)) return;
  doFindBlade();
  ensureBariumDoom((bot.itemState(BARIUM_DOOM) as { qty: number }).qty + 1);
  farmVoidAuras(heldQty(AURA) + 100 > AURA_WANT ? AURA_WANT : heldQty(AURA) + 100);
  buyMerge(ENERGIZED_BLADE, 1);
}

function ensureEnergizedHilt(): void {
  if (nsodHas(ENERGIZED_HILT)) return;
  doFindHilt();
  ensureBones(heldQty(BONES) + 1);
  farmVoidAuras(heldQty(AURA) + 100 > AURA_WANT ? AURA_WANT : heldQty(AURA) + 100);
  buyMerge(ENERGIZED_HILT, 1);
}

function ensureEnergizedAura(): void {
  if (nsodHas(ENERGIZED_AURA)) return;
  doFindAura();
  ensureTimeLord(heldQty(TIMELORD) + 1);
  farmVoidAuras(heldQty(AURA) + 150 > AURA_WANT ? AURA_WANT : heldQty(AURA) + 150);
  buyMerge(ENERGIZED_AURA, 1);
}

function ensureNsBlade(): void {
  if (nsodHas(NS_BLADE)) return;
  ensureEnergizedBlade();
  ensureBariumDoom((bot.itemState(BARIUM_DOOM) as { qty: number }).qty + 1);
  farmVoidAuras(heldQty(AURA) + 200 > AURA_WANT ? AURA_WANT : heldQty(AURA) + 200);
  buyMerge(NS_BLADE, 1);
}

function ensureNsHilt(): void {
  if (nsodHas(NS_HILT)) return;
  ensureEnergizedHilt();
  ensureBones(heldQty(BONES) + 1);
  farmVoidAuras(heldQty(AURA) + 200 > AURA_WANT ? AURA_WANT : heldQty(AURA) + 200);
  buyMerge(NS_HILT, 1);
}

function ensureNsAura(): void {
  if (nsodHas(NS_AURA)) return;
  ensureEnergizedAura();
  ensureTimeLord(heldQty(TIMELORD) + 1);
  farmVoidAuras(heldQty(AURA) + 300 > AURA_WANT ? AURA_WANT : heldQty(AURA) + 300);
  buyMerge(NS_AURA, 1);
}

if (heldQty(NSOD) > 0) {
  bot.notify("Necrotic Sword of Doom already held");
} else {
  requireRank("necrotic sword of doom", "Evil", 10);
  unlockUndeadEnergy();

  ensureNsBlade();
  ensureNsHilt();
  ensureNsAura();

  if (heldQty(DOOM_HEART) < 1) {
    bot.farm({
      item: DOOM_HEART,
      qty: 1,
      monster: "ULTRA Sepulchure",
      map: "sepulchurebattle",
      timeout: 1800,
    });
  }
  farmVoidAuras(800);
  buyMerge("Necrotic Sword of Doom", 1);

  if (heldQty(NSOD) < 1) {
    stopRun("necrotic sword of doom: shadowfall merge did not land");
  }

  if (!bot.quest(BADGE_QUEST).done()) {
    bot.questPlan(BADGE_QUEST, {
      "18871": [{ farm: { item: PARCHMENT, monster: "Skeletal Warrior", map: "graveyard" } }],
    });
  }

  bot.notify("Necrotic Sword of Doom obtained");
}
