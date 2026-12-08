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

// Each target is the item's own max stack: the run fills the reagent to the
// ceiling instead of stopping at what the chains consume. Essence of Nulgath is
// not in this quest's pool, so it is left to the gold method in the-assistant.ts.
const WANT: Drop[] = [
  { name: "Nulgath's Approval", qty: 5000 },
  { name: "Archfiend's Favor", qty: 5000 },
  { name: "Tainted Gem", qty: 1000 },
  { name: "Gem of Nulgath", qty: 1000 },
  { name: "Dark Crystal Shard", qty: 1000 },
  { name: "Unidentified 13", qty: 13 },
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

// Ask the server, not the client's availability replica: the replica answers
// "no" without a reason and reads closed on quests the server accepts.
if (bot.quest(PROOF_QUEST).active() !== true) {
  try {
    bot.quest(PROOF_QUEST).accept();
  } catch (error) {
    stopRun(
      "Nation reagents: the game refused quest " + PROOF_QUEST + " — " + String(error)
    );
  }
  if (bot.quest(PROOF_QUEST).active() !== true) {
    stopRun(
      "Nation reagents: quest " + PROOF_QUEST + " accepted without an error but is not in the tracker"
    );
  }
}

for (const drop of WANT) {
  if (held(drop.name) >= drop.qty) continue;
  bot.notify(drop.name + " <- Proof of Recruitment " + PROOF_QUEST);
  farmProof(drop);
}

bot.notify("Nation reagents: whitelist held");
