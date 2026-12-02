/// name: Dragonlord of Evil
/// desc: Merge 77407 at 2259 in terminatemple from 60 Termina Sigils, 60 Void Auras and 100k of vouchers.

const ITEM = 77407;
const SHOP = 2259;
const MAP = "terminatemple";

const SIGIL = 77674;
const SIGIL_QUEST = 9215;
// Four Salvation cosmetics come first in that quest's reward list; the Sigil is
// the fifth row.
const SIGIL_CHOICE = 4;
const SIGILS_NEEDED = 60;

const AURA = 30613;
const AURAS_NEEDED = 60;
// Both Void Aura quests pay 5, 6 or 7; the seventh is the third row.
const AURA_CHOICE = 2;
const MEMBER_QUEST = 4438;
const FREE_QUEST = 4432;

const GOLD = 4 * 25000;
const member = (bot.me() as { upgraded: boolean }).upgraded === true;

if (heldQty(ITEM) > 0) {
  bot.notify("Dragonlord of Evil already held");
} else {
  // Both Void Aura quests are Evil-gated, whichever shape the run takes.
  requireRank("dragonlord of evil", "Evil", 10);
  needGold("dragonlord of evil", GOLD);

  farmQuestMaterial(SIGIL_QUEST, SIGIL, SIGILS_NEEDED, SIGIL_CHOICE, [
    { monster: "Termina Defender", map: MAP, count: 8 },
  ]);

  if (member) {
    farmQuestMaterial(MEMBER_QUEST, AURA, AURAS_NEEDED, AURA_CHOICE, [
      { monster: "*", map: "reddeath", cell: "r2", count: 20 },
      { monster: "*", map: "neverworldb", cell: "r2", count: 5 },
      { monster: "Zombie King Alteon", map: "doomwar", count: 1, timeout: 900 },
    ]);
  } else {
    farmQuestMaterial(FREE_QUEST, AURA, AURAS_NEEDED, AURA_CHOICE, [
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
    ]);
  }

  buyStock(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
  buyStock(SHOP, MAP, ITEM, "Dragonlord of Evil", 1);
  if (heldQty(ITEM) < 1) stopRun("dragonlord of evil: the merge at 2259 did not land");
  bot.notify("Dragonlord of Evil obtained");
}
