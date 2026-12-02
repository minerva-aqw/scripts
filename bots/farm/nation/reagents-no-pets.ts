/// name: Nation reagents (no pets)
/// desc: Farm Nulgath reagents from Proof of Recruitment, the one source that needs no pet, house item or gold.

const SEAL = 33265;
const DOMINATION = 33266;
const TR8TOR = 33309;

const SHADOW = "shadowblast";
const SEAL_CELL = "r13";
const ARCH = "archportal";

const EMBLEM_QUEST = 4748;
const PROOF_QUEST = 4785;

type Drop = { name: string; qty: number };

// Only what Proof of Recruitment actually pays: it guarantees Approval and Favor
// and rolls the gems. Essence of Nulgath is not in its pool, so it is left to the
// gold method in the-assistant.ts rather than spun for here.
const WANT: Drop[] = [
  { name: "Nulgath's Approval", qty: 300 }, // VHL 300
  { name: "Archfiend's Favor", qty: 300 }, // VHL 300
  { name: "Tainted Gem", qty: 400 }, // 100 VHL + 300 Abyssal Star
  { name: "Gem of Nulgath", qty: 220 }, // 20 VHL + 200 Abyssal Star
  { name: "Dark Crystal Shard", qty: 200 }, // 200 Abyssal Star
  { name: "Unidentified 13", qty: 13 }, // 1 VHL + 3 Void Promotion, full stack
];

function held(name: string): number {
  return (bot.itemState(name) as { qty: number }).qty;
}

// Emblem of Nulgath is a quest reward, not a floor drop, so it is farmed as its
// own plan before Proof of Recruitment asks for it.
function farmEmblem(): void {
  bot.questPlan(EMBLEM_QUEST, {
    "33265": [{ farm: { item: SEAL, monster: "*", map: SHADOW, cell: SEAL_CELL } }],
    "33266": [{ farm: { item: DOMINATION, monster: "Shadowrise Guard", map: SHADOW } }],
  });
}

function farmProof(drop: Drop): void {
  while (held(drop.name) < drop.qty) {
    if (held("Emblem of Nulgath") < 1) farmEmblem();
    bot.questPlan(PROOF_QUEST, {
      "33265": [{ farm: { item: SEAL, monster: "*", map: SHADOW, cell: SEAL_CELL } }],
      "33309": [{ farm: { item: TR8TOR, monster: "Skull Warrior", map: ARCH } }],
    });
  }
}

if (!bot.quest(PROOF_QUEST).available()) {
  stopRun("Nation reagents: quest " + PROOF_QUEST + " is not available on this character");
}

for (const drop of WANT) {
  if (held(drop.name) >= drop.qty) continue;
  bot.notify(drop.name + " <- Proof of Recruitment " + PROOF_QUEST);
  farmProof(drop);
}

bot.notify("Nation reagents: whitelist held");
