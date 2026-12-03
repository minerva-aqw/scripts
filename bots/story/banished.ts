/// name: Banished
/// desc: Walk the Banished saga: Hikari's six tasks and the Diabolical chain, then Knave1's route to the Void and the Desterrat Moya.

const TIMEVOID = "timevoid";
const TWILIGHT = "twilightedge";
const MUDLUK = "mudluk";
const DEATHSREALM = "deathsrealm";
const VOID = "thevoid";
const BANISHED = "banished";
const TRANSFORMATION = "transformation";
const BLACKHORN = "blackhorn";
const NOXUSTOWER = "noxustower";
const AOZORAHILLS = "aozorahills";
const GHOSTNEXUS = "ghostnexus";
const SOMNIA = "somnia";
const NORTHLANDS = "northlands";
const DOOMWOOD = "doomwood";
const ALCHEMY = "alchemyacademy";

// Health is Wealth wants a bag item from a shop, not a drop: the map object is
// the shop itself, and the buy is the fill.
const ANTITOXIN_SHOP = 2114;
const ANTITOXIN = 10490;

function done(id: number): boolean {
  return bot.quest(id).done() as boolean;
}

// One link is one questPlan. done() reads the chain slot, so a resumed run skips
// the links it already closed instead of walking the whole saga again.
function step(id: number, handlers: Record<string, unknown>, opts?: QuestPlanOpts): void {
  if (done(id)) return;
  bot.questPlan(id, handlers, opts);
}

function buyAntitoxin(): void {
  const held = bot.itemState(ANTITOXIN) as { qty?: number };
  if ((held.qty || 0) >= 1) return;
  // A shop answers only in its own map; loading it elsewhere can drop the
  // session. The map is the reference's own BuyItem call.
  bot.travel(ALCHEMY);
  const bought = bot.buyItemState(ANTITOXIN_SHOP, ANTITOXIN, 1) as {
    ok: boolean;
    status: string;
  };
  if (!bought.ok) {
    throw new Error(
      "banished: Vial of Antitoxins not bought at shop " + ANTITOXIN_SHOP + " (" + bought.status + ")"
    );
  }
}

function hikari(): void {
  if (done(8464)) return;

  // The six riddle tasks, in the reference's order. Each drops one token and
  // pays a Diabolical reward, so the first reward is taken every time.
  step(7875, { "58686": [{ farm: { item: 58686, monster: "Unending Avatar", map: TIMEVOID, source: "temp" } }] }, { choice: 0 });
  step(7876, { "58687": [{ farm: { item: 58687, monster: "ChaosWeaver Warrior", map: TWILIGHT, source: "temp" } }] }, { choice: 0 });
  step(7877, { "58688": [{ farm: { item: 58688, monster: "Tiger Leech", map: MUDLUK, source: "temp" } }] }, { choice: 0 });
  step(7878, { "58689": [{ farm: { item: 58689, monster: "Death Alive", map: DEATHSREALM, source: "temp" } }] }, { choice: 0 });
  step(7879, { "58690": [{ farm: { item: 58690, monster: "Void Dragon", map: VOID, source: "temp" } }] }, { choice: 0 });
  // The sixth task drops off the Desterrat Moya itself, one screen above the
  // portal that Know Thy Enemy opens.
  step(7880, { "58691": [{ farm: { item: 58691, monster: "Desterrat Moya", cell: "r14", pad: "Left", map: BANISHED, source: "temp" } }] }, { choice: 0 });

  // The Diabolical chain proper, each link its own once-only token.
  step(8458, { "67143": [{ farm: { item: 67143, monster: "Eldritch Abomination", map: TRANSFORMATION, source: "temp" } }] });
  step(8459, { "67144": [{ farm: { item: 67144, monster: "Bonefeeder Spider", map: BLACKHORN, source: "temp" } }] });
  step(8460, { "67145": [{ farm: { item: 67145, monster: "Lightguard Caster", map: NOXUSTOWER, source: "temp" } }] });
  step(8461, { "67146": [{ farm: { item: 67146, monster: "Ghostly Hasu", map: AOZORAHILLS, source: "temp" } }] });

  buyAntitoxin();
  step(8462, {});

  step(8463, { "67147": [{ farm: { item: 67147, monster: "Manifestation of Grief", map: GHOSTNEXUS, source: "temp" } }] });
  step(8464, { "67148": [{ farm: { item: 67148, monster: "Dream Larva", map: SOMNIA, source: "temp" } }] }, { choice: 0 });
}

function knave1(): void {
  if (done(2028)) return;

  step(2022, { "12007": [{ gather: { id: 979, map: NORTHLANDS } }] });
  step(2023, {
    "12008": [{ farm: { item: 12008, monster: "Chaos Gemrald", map: NORTHLANDS, source: "temp" } }],
    "12009": [{ farm: { item: 12009, monster: "Chaos Gemrald", map: NORTHLANDS, source: "temp" } }],
  }, { choice: 0 });
  step(2024, { "12011": [{ gather: { id: 980, map: BANISHED } }] });
  step(2025, {
    "12012": [{ farm: { item: 12012, monster: "Desterrat Cruor", map: BANISHED, source: "temp" } }],
    "12013": [{ farm: { item: 12013, monster: "Desterrat Crux", map: BANISHED, source: "temp" } }],
  }, { choice: 0 });
  step(2026, { "12015": [{ gather: { id: 981, map: BANISHED, qty: 7 } }] });
  step(2027, { "12016": [{ farm: { item: 12016, monster: "Doomwood Ectomancer", map: DOOMWOOD, source: "temp" } }] }, { choice: 0 });
  step(2028, { "12018": [{ farm: { item: 12018, monster: "Desterrat Moya", cell: "r14", pad: "Left", map: BANISHED, source: "temp" } }] });
}

hikari();
knave1();

bot.notify("Banished saga complete");
