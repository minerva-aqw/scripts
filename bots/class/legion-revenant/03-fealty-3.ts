/// name: Legion Revenant - Fealty 3
/// desc: Ten Exalted Crowns: four thousand Legion Tokens and the Dage currencies each, ten times over.

const QUEST = 6899;
const CROWN = 48558;
const WANT = 10;

const LEGION_SLOT = 31;
const LEGION_JOINED = 5;
const SERAPHIC_SLOT = 266;
const SERAPHIC_DONE = 8;

const TOKEN = 6521;
const FAVOR = 13033;
const COWL = 5665;
const EMBLEM = 33261;
const DIAMOND = 33264;
const DARK = 43266;
const MEDAL = 33235;

const UNDERWORLD = "underworld";
const COWL_SHOP = 216;

// What one crown spends. The Legion Tokens are the one piece this bot does not
// farm — the pet table lives in its own file — so the round stops here when the
// character is short.
const TOKENS = 4000;
const FAVORS = 300;
const EMBLEMS = 1;
const DIAMONDS = 30;
const DARKS = 100;
const COWLS = 1;

function held(item: number): number {
  return (bot.itemState(item) as { qty: number }).qty;
}

// A crown is accepted out of the bag, so a piece sitting in the bank is not
// missing: `ensureItemState` withdraws the banked stack first. Reading `held()`
// alone told a character with 40 000 Legion Tokens banked that it held 80.
function ready(item: number, qty: number): boolean {
  return (bot.ensureItemState(item, qty) as { ok: boolean }).ok;
}

// Every piece has to be in the bag when 6899 is accepted, and 6899 itself gets
// no handlers - a piece that came up short stopped the run with "quest 6899 is
// missing a handler for requirement(s) 13033", which names neither the item nor
// the count. Name it here instead.
function needPiece(label: string, item: number, qty: number): void {
  if (ready(item, qty)) return;
  stopRun(
    "legion revenant fealty 3: " + label + " is short — " + held(item) + "/" + qty + " in the bag"
  );
}

// Quest 4742 is accepted in the Round 4 medal, so the four Shadow Blast rounds
// come first. Each medal is a requirement of the next quest, so the plan skips
// the ones already held.
function takeMedals(): void {
  if (held(MEDAL) > 0) return;
  bot.questPlan(4738, {
    "33226": [{ farm: { item: 33226, monster: "Shadowrise Guard", map: "shadowblast", source: "temp" } }],
    "33227": [{ farm: { item: 33227, monster: "Caesaristhedark", map: "shadowblast", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(4739, {
    "33229": [{ farm: { item: 33229, monster: "Doombringer", map: "shadowblast", source: "temp" } }],
    "33230": [{ farm: { item: 33230, monster: "Carnage", map: "shadowblast", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(4740, {
    "33232": [{ farm: { item: 33232, monster: "Draconic Doomknight", map: "shadowblast", source: "temp" } }],
    "33233": [{ farm: { item: 33233, monster: "Minotaurofwar", map: "shadowblast", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(4741, {
    "33224": [{ farm: { item: 33224, monster: "Thanatos", map: "shadowblast", source: "temp" } }],
  }, { choice: 0 });
}

// Emblem of Dage: twenty-five Legion Seals from the Shadow Blast lane and one
// Gem of Mastery from Carnage.
function takeEmblems(need: number): void {
  while (!ready(EMBLEM, need)) {
    bot.questPlan(4742, {
      "33262": [{ farm: { item: 33262, monster: "*", map: "shadowblast", cell: "r10", pad: "Left" } }],
      "33263": [{ farm: { item: 33263, monster: "Carnage", map: "shadowblast" } }],
    }, { choice: 0 });
  }
}

// Diamond Token of Dage: twenty-five Defeated Makai and five boss trophies. The
// token is the second reward, so the choice index is 1. Fluffy is pinned by its
// `MonMapID` — the reference does the same, and the id lock matches on the id
// alone, so the name beside it is only what a log reads.
function takeDiamonds(need: number): void {
  while (!ready(DIAMOND, need)) {
    bot.questPlan(4743, {
      "1528": [{ farm: { item: 1528, monster: "*", map: "tercessuinotlim", cell: "m2", pad: "Left" } }],
      "33254": [{ farm: { item: 33254, monster: "Carnax", map: "aqlesson", cell: "Frame9", pad: "Right", source: "temp" } }],
      "33255": [{ farm: { item: 33255, monster: "Kathool", map: "deepchaos", source: "temp" } }],
      "33256": [{ farm: { item: 33256, monster: "Red Dragon", map: "lair", source: "temp" } }],
      "33257": [{ farm: { item: 33257, id: 29, monster: "Fluffy", map: "dflesson", cell: "r12", pad: "Right", source: "temp" } }],
      "33258": [{ farm: { item: 33258, monster: "Blood Titan", map: "bloodtitan", source: "temp" } }],
    }, { choice: DIAMOND });
  }
}

// Dark Token: three Seraphic War quests registered at once. All three pay the
// token on their second row, and one registration's `choice` serves all three
// when it names the token's own id.
function takeDarkTokens(need: number): void {
  if (ready(DARK, need)) return;
  bot.travel("seraphicwardage", "r3", "Left");
  bot.quest.register([6248, 6249, 6251], { choice: DARK });
  try {
    while (!ready(DARK, need)) {
      bot.kill({ monster: "*", count: 10 });
    }
  } finally {
    bot.quest.unregister([6248, 6249, 6251]);
  }
}

// Dage's Favor is a plain drop from the Underworld lane; no quest pays it.
function takeFavor(need: number): void {
  if (ready(FAVOR, need)) return;
  bot.farm({ item: FAVOR, qty: need, monster: "*", map: UNDERWORLD, cell: "r16", pad: "Left" });
  if (!ready(FAVOR, need)) {
    stopRun("legion revenant fealty 3: the Underworld lane paid " + held(FAVOR) + "/" + need + " Dage's Favor");
  }
}

function takeCowl(need: number): void {
  if (ready(COWL, need)) return;
  const missing = need - held(COWL);
  bot.travel(UNDERWORLD);
  const trade = bot.buyItemState(COWL_SHOP, "Hooded Legion Cowl", missing) as {
    status: string;
    moved: number;
  };
  if (trade.moved < missing) {
    stopRun("legion revenant fealty 3: shop " + COWL_SHOP + " answered " + trade.status + " for " + missing + " Hooded Legion Cowls");
  }
}

requireLevel("legion revenant fealty 3", 80);
if ((bot.questValue(LEGION_SLOT) as number) < LEGION_JOINED) {
  stopRun("legion revenant fealty 3: this character is not Legion; run bots/join-the-legion.ts first");
}
if ((bot.questValue(SERAPHIC_SLOT) as number) < SERAPHIC_DONE) {
  stopRun("legion revenant fealty 3: the Dark Token quests are unlocked by the Seraphic War; run bots/story/legion/seraphic-war.ts first");
}

let crowns = held(CROWN);
while (crowns < WANT) {
  // The one piece this bot does not farm, and the one most likely to be banked.
  if (!ready(TOKEN, TOKENS)) {
    stopRun(
      "legion revenant fealty 3: one Exalted Crown is " + TOKENS + " Legion Tokens and this character holds " +
        held(TOKEN) + " in the bag (bank included); run bots/farm/legion-token.ts first"
    );
  }
  takeMedals();
  takeEmblems(EMBLEMS);
  takeDiamonds(DIAMONDS);
  takeDarkTokens(DARKS);
  takeFavor(FAVORS);
  takeCowl(COWLS);
  needPiece("Diamond Token of Dage", DIAMOND, DIAMONDS);
  needPiece("Hooded Legion Cowl", COWL, COWLS);
  needPiece("Dark Token", DARK, DARKS);
  needPiece("Dage's Favor", FAVOR, FAVORS);
  needPiece("Emblem of Dage", EMBLEM, EMBLEMS);
  needPiece("Legion Token", TOKEN, TOKENS);
  bot.questPlan(QUEST, {}, { choice: 0 });
  crowns = held(CROWN);
}

bot.notify("Legion Revenant fealty 3: " + crowns + "/" + WANT + " exalted crowns");
