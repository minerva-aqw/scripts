/// name: Nation reagents (no pets)
/// desc: Farm Nulgath reagents from the sources that need no pet or house item, best rate first.

const SEAL = 33265;
const DOMINATION = 33266;
const EMBLEM = 33267;
const TR8TOR = 33309;
const MEMORABILIA = 52824;

const SHADOW = "shadowblast";
const SEAL_CELL = "r13";
const ARCH = "archportal";

const YULGAR = "yulgar";
const SHOP = 41;
const SPIN_GOLD = 100000;
const SPIN_STACK = 250;

const EMBLEM_QUEST = 4748;
const PROOF_QUEST = 4785;
const ASSISTANT_QUEST = 2859;

type Drop = { name: string; qty: number };

// What the Void Highlord and ArchFiend class chains consume. Both sources below
// pay into this same pool, so the targets are shared between them.
const WANT: Drop[] = [
  { name: "Nulgath's Approval", qty: 300 }, // VHL 300
  { name: "Archfiend's Favor", qty: 300 }, // VHL 300
  { name: "Gem of Nulgath", qty: 220 }, // 20 VHL + 200 Abyssal Star
  { name: "Tainted Gem", qty: 400 }, // 100 VHL + 300 Abyssal Star
  { name: "Dark Crystal Shard", qty: 200 }, // 200 Abyssal Star
  { name: "Essence of Nulgath", qty: 50 }, // 50 VHL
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

// The only source that pays Approval and Favor without a pet or house item: two
// of each guaranteed per turn-in, plus a roll on the gems. No gold, so this one
// runs until the target is met.
function farmProof(drop: Drop): boolean {
  while (held(drop.name) < drop.qty) {
    if (held("Emblem of Nulgath") < 1) farmEmblem();
    bot.questPlan(PROOF_QUEST, {
      "33265": [{ farm: { item: SEAL, monster: "*", map: SHADOW, cell: SEAL_CELL } }],
      "33309": [{ farm: { item: TR8TOR, monster: "Skull Warrior", map: ARCH } }],
    });
  }
  return true;
}

// The Assistant pays a fixed reward plus a random group, so the client reports
// no choose-one group (`itemsC`) and the turn-in takes -1.
const ASSISTANT_REWARDS = (bot.quest(ASSISTANT_QUEST).info() as { rewards?: number }).rewards ?? 0;
const ASSISTANT_CHOICE = ASSISTANT_REWARDS > 0 ? 0 : -1;

// War-Torn Memorabilia is bought at 100k a spin, capped by its own stack, and
// the armor shop answers only in its own map. Returns false when the gold for
// even one spin is gone, so the caller can fall through to a free source.
function farmAssistant(drop: Drop): boolean {
  bot.travel(YULGAR);
  while (held(drop.name) < drop.qty) {
    const gold = (bot.me() as { gold: number }).gold;
    const spins = Math.min(Math.floor(gold / SPIN_GOLD), SPIN_STACK);
    if (spins < 1) return false;
    const bought = bot.buyItemState(SHOP, MEMORABILIA, spins) as {
      status: string;
      moved: number;
    };
    if (bought.moved < 1) {
      stopRun(
        "Nation reagents: shop " + SHOP + " in " + YULGAR + " moved 0 memorabilia (" + bought.status + ")"
      );
    }
    bot.questPlan(ASSISTANT_QUEST, {}, { choice: ASSISTANT_CHOICE, qty: bought.moved });
  }
  return true;
}

type Source = { label: string; quest: number; run: (drop: Drop) => boolean };

const PROOF: Source = { label: "Proof of Recruitment 4785", quest: PROOF_QUEST, run: farmProof };
const ASSISTANT: Source = { label: "The Assistant 2859", quest: ASSISTANT_QUEST, run: farmAssistant };

// Nothing else free pays these two.
const PROOF_ONLY = ["Nulgath's Approval", "Archfiend's Favor"];

for (const drop of WANT) {
  if (held(drop.name) >= drop.qty) continue;

  // Approval and Favor: Proof first, because no other free source has them.
  // Everything else: the gold spin first — it rolls the same pool many times
  // per unit — with Proof as the free fallback once the gold is spent.
  const order: Source[] = PROOF_ONLY.indexOf(drop.name) >= 0 ? [PROOF, ASSISTANT] : [ASSISTANT, PROOF];

  let started = false;
  for (const source of order) {
    if (!bot.quest(source.quest).available()) continue;
    bot.notify(drop.name + " <- " + source.label);
    started = true;
    if (source.run(drop)) break;
    started = false;
  }

  if (!started) {
    stopRun(
      "Nation reagents: no free source finished " +
        drop.name +
        " (" +
        held(drop.name) +
        "/" +
        drop.qty +
        ")"
    );
  }
}

bot.notify("Nation reagents: whitelist held");
