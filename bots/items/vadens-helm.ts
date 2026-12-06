/// name: Vaden's Helm
/// desc: Farm 333 Vaden Helm Tokens off Vaden in bonecastlec and buy Vaden's Helm at shop 1242. The token has no quest id behind it, so the kill loop counts the token by name.

const MAP = "bonecastlec";
const CELL = "r25";
const PAD = "Bottom";
const SHOP = 1242;
const HELM = 34655;
const HELM_NAME = "Vaden's Helm";
const TOKEN = "Vaden Helm Token";
const TOKENS = 333;
const ROUND = 50;

function owns(name: string): boolean {
  const record = bot.itemState(name) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

if (owns(HELM_NAME)) {
  bot.notify("Vaden's Helm: already in the bag");
} else {
  // The reference farms this at level 75 on the 8041 branch.
  requireLevel("vaden's helm", 75);

  let have = heldOf(TOKEN);
  while (!bot.ShouldExit && have < TOKENS) {
    bot.kill({
      monster: "Vaden",
      count: ROUND,
      map: MAP,
      cell: CELL,
      pad: PAD,
      timeout: 900,
      pickup: [TOKEN],
    });
    have = heldOf(TOKEN);
  }

  buyStock(SHOP, MAP, HELM, HELM_NAME, 1);
  if (!owns(HELM_NAME)) {
    stopRun("vaden's helm: shop " + SHOP + " in " + MAP + " did not hand over " + HELM_NAME);
  }
  bot.notify("Vaden's Helm: in the bag");
}
