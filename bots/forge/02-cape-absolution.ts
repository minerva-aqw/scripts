/// name: Absolution
/// desc: Unlock the Absolution Forge cape enhancement: 150 Slimed Sigil, then the Ascended Paladin pair from the Rift shop.

const QUEST = 8743;
const LEVEL = 90;
const RANK = 9;

const CHARRED = "charredpath";
const SPREADER = "Plague Spreader";
const SLOT = 237;
const TOP = 6;

const SIGIL = 39095;
const SIGIL_NEED = 150;
const RIFT = "therift";
const SHOP = 1399;
const ARMOR = 39091;
const ARMOR_SIGILS = 100;
const SWORD = 39094;
const SWORD_SIGILS = 50;

function owns(item: number): boolean {
  const state = bot.itemState(item) as { qty: number; banked: string };
  return state.qty > 0 || state.banked === "present";
}

function sigilNeed(): number {
  return SIGIL_NEED - (owns(ARMOR) ? ARMOR_SIGILS : 0) - (owns(SWORD) ? SWORD_SIGILS : 0);
}

function farmSigils(): void {
  const need = sigilNeed();
  if (need <= 0) return;
  if ((bot.itemState(SIGIL) as { qty: number }).qty >= need) return;

  // The Plague Spreaders sit behind quest 5807, and the room reads that slot
  // on the entry frame, so it opens before the travel.
  openQuestSlot("absolution", SLOT, TOP);

  bot.notify("Absolution: " + need + " Slimed Sigil from charredpath");
  bot.farm({
    item: SIGIL,
    qty: need,
    pickup: SIGIL,
    monster: SPREADER,
    cell: "r5",
    map: CHARRED,
    notify: "Absolution: Slimed Sigil {held}/{qty}",
  });
}

function buyPiece(item: number, name: string): void {
  const ready = bot.ensureItemState(item, 1) as { ok: boolean };
  if (ready.ok) return;

  // A shop answers only in its own map.
  bot.travel(RIFT);
  const trade = bot.buyItemState(SHOP, item, 1) as { ok: boolean; status: string };
  if (!trade.ok) {
    stopRun(
      "absolution: shop " + SHOP + " in " + RIFT + " refused " + name + " (" + trade.status + ")"
    );
  }
}

function unlock(): void {
  farmSigils();
  buyPiece(ARMOR, "Ascended Paladin");
  buyPiece(SWORD, "Ascended Paladin Sword");
  bot.questPlan(QUEST, {});
  bot.notify("Absolution unlocked");
}

if (bot.quest(QUEST).done()) {
  bot.notify("Absolution is already unlocked");
} else {
  requireLevel("absolution", LEVEL);
  requireRank("absolution", "Blacksmithing", RANK);
  unlock();
}
