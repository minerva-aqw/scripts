/// name: Void Aura
/// desc: Farm Void Auras to a full 7500 stack through 4439 (SDKA), 4438 (member) or 4432 (free).

const AURA = 30613;
// 7500 is the stack Void Aura tops out at, so it is also the most one run can hold.
const WANT = 7500;
const SDKA = 14474;
const SDKA_QUEST = 4439;
const MEMBER_QUEST = 4438;
const FREE_QUEST = 4432;
// Every Void Aura quest pays 5, 6 or 7; the seventh is the third row.
const AURA_CHOICE = 2;

// Essences are declared on `pickup` because some are plain items rather than
// quest items: a quest item lands in the bag on the kill, a plain one waits on
// the floor until it is claimed, and a direct grant is reported either way.
const SDKA_HANDLERS = {
  // 3 Malignant Essence off Shadow Lord, the room's one r4 boss (MonMapID 11),
  // and 50 Empowered Essence, which the Enter monsters drop three a kill.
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

// Ten essences at 20 each, one high-HP boss per essence line.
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

const member = (bot.me() as { upgraded: boolean }).upgraded === true;
const sdka = heldQty(SDKA) > 0;

if (heldQty(AURA) >= WANT) {
  bot.notify("Void Aura: already " + heldQty(AURA));
} else {
  // 4439 has no faction gate; the other two are Evil rank 10.
  if (!sdka) requireRank("void aura", "Evil", 10);

  const quest = sdka ? SDKA_QUEST : member ? MEMBER_QUEST : FREE_QUEST;
  const handlers = sdka ? SDKA_HANDLERS : member ? MEMBER_HANDLERS : FREE_HANDLERS;

  let held = heldQty(AURA);
  while (held < WANT) {
    bot.questPlan(quest, handlers, { choice: AURA_CHOICE });
    // A repeatable quest shows no chain slot, so the aura count is the only
    // proof the turn-in landed; a pass that grows nothing is a wrong choice row.
    const after = heldQty(AURA);
    if (after <= held) {
      stopRun("void aura: quest " + quest + " turned in at " + after + "/" + WANT + " without a Void Aura");
    }
    held = after;
  }

  bot.notify("Void Aura: " + held + "/" + WANT + " via quest " + quest);
}
