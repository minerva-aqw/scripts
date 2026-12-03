/// name: Nulgath Demands Work
/// desc: Turn Nulgath Demands Work (5259) in for Archfiend Essence Fragments: farms the wheel and Proof of Recruitment materials here, and stops naming the Uni 34, Blood Gem and Golden Hanzo Void legs it cannot.

const QUEST = 5259;
const LEVEL = 75;
const FRAGMENT = 58397;
const WANT = 3;

// The seven turn-in materials.
const GHV = 27843;
const BLOOD_GEM = 22332;
const GEM = 6136;
const GEM_NEED = 15;
const UNI34 = 35769;
const UNI34_NEED = 10;
const UNI13 = 4762;
const UNI27 = 4828;
const VOUCHER = 4861;

// Swindle's wheel, 2857: one Relic of Chaos a spin, and it pays Gem of Nulgath,
// the Voucher, Tainted Gem and Unidentified 26.
const SUPPLIES = 2857;
// The wheel is random and a stack can take dozens of spins, so a run that never
// sees the row stops instead of spinning the map forever.
const MAX_SPINS = 150;
const RELIC = 67266;
const ESCHERION = "escherion";
const BOSS_CELL = "Boss";

// Proof of Recruitment, 4785: the free Unidentified 13, off the same two rooms
// the reagents bot uses.
const PROOF = 4785;
const EMBLEM = 4748;
const SEAL = 33265;
const DOMINATION = 33266;
const TR8TOR = 33309;
const SHADOW = "shadowblast";
const SEAL_CELL = "r13";
const ARCH = "archportal";

// Ordinary Cape, 584: the one-shot Unidentified 27.
const CAPE = 584;
const TAINTED = 4769;
const TAINTED_NEED = 5;
const UNI26 = 4827;
const SIGIL = 15397;
const MAKAI = "Dark Makai";
const TERCESS = "tercessuinotlim";
const MARSH = "evilmarsh";

const UNI34_ROUTE =
  "quest 5258 (Willpower Extraction) pays them, and its Totem of Nulgath and Facebreakers of Nulgath " +
  "are chains of their own, so they are not farmed here";
const BLOOD_GEM_ROUTE =
  "quest 4922 (Forge Blood Gems for Nulgath) pays them, from Bloodstone and Quartz of Nulgath, " +
  "which are not farmed here";
const GHV_ROUTE = "it is a merge at shop 456 in evilwarnul and its materials are not farmed here";

function held(id: number): number {
  return (bot.itemState(id) as { qty: number }).qty;
}

/// A material this bot does not farm is read before the wheel runs, so a
/// missing one stops the run at its first tick instead of a stack of spins in.
function requireMaterial(id: number, qty: number, name: string, route: string): void {
  const ready = bot.ensureItemState(id, qty) as { ok: boolean };
  if (ready.ok) return;
  stopRun("nulgath demands work: " + name + " x" + qty + " is not in the bag — " + route);
}

/// One spin a pass, until `id` is held `qty` times: the wheel is random, so a
/// pass that pays something else is the next lap, not a stop. The relic comes
/// off Escherion, whose Staff of Inversion is a blocker — it is engaged and
/// killed first and never counts as the kill.
function spinFor(id: number, qty: number, name: string): void {
  let spins = 0;
  while (!bot.ShouldExit && held(id) < qty) {
    if (spins >= MAX_SPINS) {
      stopRun(
        "nulgath demands work: " + name + " " + held(id) + "/" + qty + " after " + spins + " spins of quest " + SUPPLIES
      );
    }
    spins += 1;
    bot.notify("Nulgath Demands Work: " + name + " " + held(id) + "/" + qty);
    bot.questPlan(SUPPLIES, {
      "67266": [
        {
          farm: {
            item: RELIC,
            monster: "Escherion",
            map: ESCHERION,
            cell: BOSS_CELL,
            blockers: "Staff of Inversion",
            pickup: RELIC,
          },
        },
      ],
    });
  }
}

function emblem(): void {
  bot.questPlan(EMBLEM, {
    "33265": [{ farm: { item: SEAL, monster: "*", map: SHADOW, cell: SEAL_CELL, pickup: [SEAL] } }],
    "33266": [{ farm: { item: DOMINATION, monster: "Shadowrise Guard", map: SHADOW, pickup: [DOMINATION] } }],
  });
}

function proof(): void {
  if (held(UNI13) >= 1) return;
  if (held("Emblem of Nulgath") < 1) emblem();
  bot.questPlan(PROOF, {
    "33265": [{ farm: { item: SEAL, monster: "*", map: SHADOW, cell: SEAL_CELL, pickup: [SEAL] } }],
    "33309": [{ farm: { item: TR8TOR, monster: "Skull Warrior", map: ARCH, pickup: [TR8TOR] } }],
  });
}

// One Dark Makai Sigil off whichever of the two rooms the character can reach.
function makaiSigil(): void {
  const map = (bot.me() as { upgraded: boolean }).upgraded === true ? TERCESS : MARSH;
  const cell = map === TERCESS ? "m1" : "Field1";
  bot.kill({ monster: MAKAI, count: 1, map: map, cell: cell, pickup: SIGIL });
  if (held(SIGIL) >= 1) return;
  const got = bot.pickupNow(SIGIL) as { ok: boolean };
  if (!got.ok || held(SIGIL) < 1) {
    stopRun("nulgath demands work: " + MAKAI + " in " + map + " did not give a Dark Makai Sigil");
  }
}

function uni27(): void {
  if (held(UNI27) >= 1) return;
  spinFor(TAINTED, TAINTED_NEED, "Tainted Gem");
  spinFor(UNI26, 1, "Unidentified 26");
  if (held(SIGIL) < 1) makaiSigil();
  bot.questPlan(CAPE, {});
}

// One turn-in's worth of the materials this bot can source.
function farmable(): void {
  proof();
  spinFor(GEM, GEM_NEED, "Gem of Nulgath");
  spinFor(VOUCHER, 1, "Voucher of Nulgath");
  uni27();
}

function cannotFarm(): void {
  requireMaterial(UNI34, UNI34_NEED, "Unidentified 34", UNI34_ROUTE);
  requireMaterial(BLOOD_GEM, 2, "Blood Gem of the Archfiend", BLOOD_GEM_ROUTE);
  requireMaterial(GHV, 1, "Golden Hanzo Void", GHV_ROUTE);
}

// Nulgath Demands Work is a hand-in, not a farm: it pays one Archfiend Essence
// Fragment a turn-in, and the four equipment rows are a choose-one group the
// client reports as `rewards`, so the turn-in names the first row.
const REWARDS = (bot.quest(QUEST).info() as { rewards?: number }).rewards ?? 0;
const CHOICE = REWARDS > 0 ? 0 : -1;

if (held(FRAGMENT) >= WANT) {
  bot.notify("Nulgath Demands Work: already " + held(FRAGMENT) + "/" + WANT);
} else {
  requireLevel("nulgath demands work", LEVEL);

  // The member Voucher is the one requirement a free character cannot make, and
  // the wheel pays the non-member row instead, so it is a fact to name at once.
  if (held(VOUCHER) < 1 && (bot.me() as { upgraded: boolean }).upgraded !== true) {
    stopRun("nulgath demands work: quest " + QUEST + " wants the member Voucher of Nulgath, this is a free account");
  }

  let have = held(FRAGMENT);
  while (!bot.ShouldExit && have < WANT) {
    cannotFarm();
    farmable();

    bot.questPlan(QUEST, {}, { choice: CHOICE });
    // A turn-in that did not pay a fragment is a wrong reward row or a refused
    // hand-in, not something another lap of the same materials fixes.
    const before = have;
    have = held(FRAGMENT);
    if (have <= before) {
      stopRun("nulgath demands work: quest " + QUEST + " turned in at " + have + "/" + WANT + " fragments");
    }
  }

  bot.notify("Nulgath Demands Work: " + have + "/" + WANT + " Archfiend Essence Fragments");
}
