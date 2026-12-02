/// name: Nation reagents (no pets)
/// desc: Farm Nulgath reagents from the sources that need no pet, house item or gold, best rate first.

const SEAL = 33265;
const DOMINATION = 33266;
const ROTTEN = 91131;
const TR8TOR = 33309;

const SHADOW = "shadowblast";
const SEAL_CELL = "r13";
const ARCH = "archportal";
const DELEUZE = "deleuzetundra";

const EMBLEM_QUEST = 4748;
const PROOF_QUEST = 4785;
const ZUBAMI_QUEST = 10032;

type Drop = { name: string; qty: number };

// Only what these two quests actually pay: they guarantee Approval and Favor and
// roll the gems. Essence of Nulgath is in neither pool, so it is left to the gold
// method in the-assistant.ts rather than spun for here.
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

// 100 Approval and 100 Favor per turn-in for one Rotten Teeth, so this is the
// only source worth using for the two of them. Level 85, and available() sees
// that gate: below it the run falls through to Proof of Recruitment.
function farmZubami(drop: Drop): void {
  while (held(drop.name) < drop.qty) {
    bot.questPlan(ZUBAMI_QUEST, {
      "91131": [{ farm: { item: ROTTEN, monster: "Blighted Zubami", map: DELEUZE } }],
    });
  }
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

type Source = { label: string; quest: number; run: (drop: Drop) => void };

// Best to worst. Nothing else free pays Approval and Favor, so they get both
// sources; the gems are Proof's own pool and get one.
const ZUBAMI: Source = { label: "Zheleznymi Zubami 10032", quest: ZUBAMI_QUEST, run: farmZubami };
const PROOF: Source = { label: "Proof of Recruitment 4785", quest: PROOF_QUEST, run: farmProof };
const FAVOR_PAIR = ["Nulgath's Approval", "Archfiend's Favor"];

for (const drop of WANT) {
  if (held(drop.name) >= drop.qty) continue;

  const order: Source[] = FAVOR_PAIR.indexOf(drop.name) >= 0 ? [ZUBAMI, PROOF] : [PROOF];

  let started = false;
  for (const source of order) {
    if (!bot.quest(source.quest).available()) continue;
    bot.notify(drop.name + " <- " + source.label);
    source.run(drop);
    started = true;
    break;
  }

  if (!started || held(drop.name) < drop.qty) {
    stopRun(
      "Nation reagents: no free source paid " + drop.name + " (" + held(drop.name) + "/" + drop.qty + ")"
    );
  }
}

bot.notify("Nation reagents: whitelist held");
