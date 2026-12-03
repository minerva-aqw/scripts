/// name: Elysium
/// desc: Unlock the Elysium Forge weapon enhancement: farms the 15 Bones from the Void Realm, and stops naming the Blademaster Sword Scroll, the Archfiend Essence Fragments and The Divine Will it cannot farm.

const QUEST = 8821;
const LEVEL = 100;
const RANK = 10;

const BONES = 30620;
const BONES_WANT = 15;
const BONES_SHOP = 793;
const SHADOWFALL = "shadowfall";

// One Bones from the Void Realm is 50 Bone Dust and 50 Void Aura at shop 793.
const BONE_DUST = 598;
const AURA = 30613;
const PER_BONE = 50;

const UNDER = "battleunderb";
const AURA_QUEST = 4432;
// Every turn-in pays 5, 6 or 7; the seventh is the third row.
const AURA_CHOICE = 2;

const SCROLL = 53844;
const FRAGMENT = 58397;
const WILL = 72102;

const SCROLL_ROUTE =
  "quest 7410 (Legion Sword Training: PvP trophies, Aeacus Empowered, Sapphire Orb) or 7443 " +
  "(The Path to Power: Meditation, 17 500 Legion Tokens, Aeacus Empowered, Sapphire Orb) — " +
  "both need an army or a ranked BladeMaster/SwordMaster, so neither is farmed here";
const FRAGMENT_ROUTE = "run bots/farm/nation/nulgath-demands-work.ts, it turns Nulgath Demands Work (5259) in for them";
const WILL_ROUTE = "Azalith drops it in celestialpast and she is not soloable; kill her with an army and re-run";

// The free Void Aura quest, 4432: 20 of each of the ten essences.
const AURA_HANDLERS: QuestPlanHandlers = {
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

function bonesNeed(): number {
  return Math.max(0, BONES_WANT - heldQty(BONES));
}

/// A turn-in item the bot cannot farm is read before the dust run, so a
/// missing one stops the run at its first tick instead of 750 auras in.
function requireTurnIn(item: number, qty: number, name: string, route: string): void {
  const ready = bot.ensureItemState(item, qty) as { ok: boolean };
  if (ready.ok) return;
  stopRun("elysium: " + name + " x" + qty + " is not in the bag — " + route);
}

function farmDust(qty: number): void {
  if (heldQty(BONE_DUST) >= qty) return;
  bot.farm({
    item: BONE_DUST,
    qty: qty,
    pickup: BONE_DUST,
    monster: "*",
    cell: "Enter",
    map: UNDER,
    notify: "Elysium: Bone Dust {held}/{qty}",
  });
}

function farmAura(qty: number): void {
  let held = heldQty(AURA);
  if (held >= qty) return;

  requireRank("elysium", "Evil", 10);
  bot.notify("Elysium: " + (qty - held) + " Void Aura via quest " + AURA_QUEST);

  // A repeatable quest shows no chain slot, so the count is the only proof the
  // turn-in landed; a pass that grows nothing is a wrong choice row.
  while (!bot.ShouldExit && held < qty) {
    bot.questPlan(AURA_QUEST, AURA_HANDLERS, { choice: AURA_CHOICE });
    const after = heldQty(AURA);
    if (after <= held) {
      stopRun("elysium: quest " + AURA_QUEST + " turned in at " + after + "/" + qty + " without a Void Aura");
    }
    held = after;
  }
}

function bones(): void {
  const missing = bonesNeed();
  if (missing <= 0) return;

  farmDust(missing * PER_BONE);
  farmAura(missing * PER_BONE);

  // A shop answers only in its own map.
  bot.travel(SHADOWFALL);
  const trade = bot.buyItemState(BONES_SHOP, BONES, missing) as { ok: boolean; status: string };
  if (!trade.ok) {
    stopRun("elysium: shop " + BONES_SHOP + " in " + SHADOWFALL + " refused Bones from the Void Realm (" + trade.status + ")");
  }
}

function unlock(): void {
  requireTurnIn(WILL, 1, "The Divine Will", WILL_ROUTE);
  requireTurnIn(SCROLL, 1, "Blademaster Sword Scroll", SCROLL_ROUTE);
  requireTurnIn(FRAGMENT, 3, "Archfiend Essence Fragment", FRAGMENT_ROUTE);

  bones();
  bot.questPlan(QUEST, {});
  bot.notify("Elysium unlocked");
}

if (bot.quest(QUEST).done()) {
  bot.notify("Elysium is already unlocked");
} else {
  requireLevel("elysium", LEVEL);
  requireRank("elysium", "Blacksmithing", RANK);
  unlock();
}
