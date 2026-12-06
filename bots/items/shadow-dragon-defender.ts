/// name: Shadow Dragon Defender
/// desc: Buy Shadow Dragon Defender at shop 1728 in mysteriousegg. Needs the Manticore Cub Pet from the Mysterious Egg hatching chain, which has no bot yet.

const MAP = "mysteriousegg";
const SHOP = 1728;
const SDD = 48387;
const SDD_NAME = "Shadow Dragon Defender";
const PET = "Manticore Cub Pet";

function owns(name: string): boolean {
  const record = bot.itemState(name) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

if (owns(SDD_NAME)) {
  bot.notify("Shadow Dragon Defender: already in the bag");
} else {
  const ready = bot.ensureItemState(PET, 1) as { ok: boolean };
  if (!ready.ok) {
    stopRun("shadow dragon defender: needs the " + PET + "; hatch the Mysterious Egg first, which has no bot yet");
  }

  buyStock(SHOP, MAP, SDD, SDD_NAME, 1);
  if (!owns(SDD_NAME)) {
    stopRun("shadow dragon defender: shop " + SHOP + " in " + MAP + " did not hand over " + SDD_NAME);
  }
  bot.notify("Shadow Dragon Defender: in the bag");
}
