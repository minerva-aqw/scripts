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

// 4439 asks for 3 Malignant Essence off Shadow Lord, the room's one r4 boss
// (MonMapID 11), and 50 Empowered Essence, which the Enter monsters drop three
// a kill.
const SDKA_ROUTE = [
  { monster: "Shadow Lord", map: "shadowrealmpast", cell: "r4", count: 3, timeout: 900 },
  { monster: "*", map: "shadowrealmpast", cell: "Enter", count: 17 },
];

const MEMBER_ROUTE = [
  { monster: "*", map: "reddeath", cell: "r2", count: 20 },
  { monster: "*", map: "neverworldb", cell: "r2", count: 5 },
  { monster: "Zombie King Alteon", map: "doomwar", count: 1, timeout: 900 },
];

// Ten essences at 20 each, one high-HP boss per essence line.
const FREE_ROUTE = [
  { monster: "Astral Ephemerite", map: "timespace", count: 5 },
  { monster: "Chaos Vordred", map: "necrocavern", count: 5, timeout: 900 },
  { monster: "Belrot The Fiend", map: "citadel", count: 5 },
  { monster: "Black Knight", map: "greenguardwest", count: 5 },
  { monster: "Tiger Leech", map: "mudluk", count: 5 },
  { monster: "Carnax", map: "aqlesson", count: 5, timeout: 900 },
  { monster: "Dai Tengu", map: "hachiko", count: 5, timeout: 900 },
  { monster: "Unending Avatar", map: "timevoid", count: 5, timeout: 900 },
  { monster: "Void Dragon", map: "dragonchallenge", count: 5, timeout: 900 },
  { monster: "Creature Creation", map: "maul", count: 5 },
];

const member = (bot.me() as { upgraded: boolean }).upgraded === true;
const sdka = heldQty(SDKA) > 0;

if (heldQty(AURA) >= WANT) {
  bot.notify("Void Aura: already " + heldQty(AURA));
} else {
  // 4439 has no faction gate; the other two are Evil rank 10.
  if (!sdka) requireRank("void aura", "Evil", 10);

  if (sdka) {
    farmQuestMaterial(SDKA_QUEST, AURA, WANT, AURA_CHOICE, SDKA_ROUTE);
  } else if (member) {
    farmQuestMaterial(MEMBER_QUEST, AURA, WANT, AURA_CHOICE, MEMBER_ROUTE);
  } else {
    farmQuestMaterial(FREE_QUEST, AURA, WANT, AURA_CHOICE, FREE_ROUTE);
  }

  bot.notify("Void Aura: " + heldQty(AURA) + "/" + WANT);
}
