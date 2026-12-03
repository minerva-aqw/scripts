/// name: Penitence
/// desc: Unlock the Penitence Forge cape enhancement: Yulgar's Worst Nightmare for the Night Mare Scythe, then the Legion Lich Lord, Warlord Icewing and the ArchFiend DragonLord for quest 8822.

const QUEST = 8822;
const PREV = 8745;
const LEVEL = 90;
const RANK = 9;
const FACTION_RANK = 10;

// The reference swaps to a Dodge class for the last three legs and names the
// type, not a class, so there is no name to port: set one here to have it put
// on, or leave it empty and the run fights on what it stands in.
const DODGE_CLASS = "";

const SCYTHE = 21743;
const SCYTHE_QUEST = 3270;
const SCYTHE_CHOICE = 0;
const LOST_SCYTHE = 22003;
const VAULT = "doomvault";
const VAULT_CELL = "r5";
const SCYTHE_ROUNDS = 3;

const SAPPHIRE = 46078;
const SAPPHIRE_NEED = 100;
const FROZEN = "frozenlair";
const LICH = "Legion Lich Lord";

const BARDICHE = 46326;
const ICEWING = "icewing";
const WARLORD = "Warlord Icewing";

const SCALE = 49891;
const SCALE_NEED = 13;
const UNDERLAIR = "underlair";
const DRAGONLORD = "ArchFiend DragonLord";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function ownClass(name: string): boolean {
  const record = bot.itemState(name) as { presence: string; banked: string };
  return record.presence === "present" || record.banked === "present";
}

// One shop row for the scythe, and the reference repeats the quest rather than
// trusting one turn-in, so this does too — bounded, and loud when it runs dry.
function nightMareScythe(): void {
  if (heldOf(SCYTHE) > 0) return;

  for (let round = 0; round < SCYTHE_ROUNDS; round++) {
    bot.questPlan(
      SCYTHE_QUEST,
      {
        [String(LOST_SCYTHE)]: [
          {
            farm: {
              item: LOST_SCYTHE,
              monster: "Binky",
              map: VAULT,
              cell: VAULT_CELL,
              timeout: 900,
            },
          },
        ],
      },
      { choice: SCYTHE_CHOICE }
    );
    if (heldOf(SCYTHE) > 0) return;
  }

  stopRun(
    "penitence: quest " +
      SCYTHE_QUEST +
      " turned in " +
      SCYTHE_ROUNDS +
      " times without a Night Mare Scythe — the lost scythe comes off Binky in " +
      VAULT +
      " " +
      VAULT_CELL
  );
}

function dropOff(item: number, qty: number, monster: string, map: string): void {
  if (heldOf(item) >= qty) return;
  bot.farm({
    item: item,
    qty: qty,
    pickup: [item],
    monster: monster,
    map: map,
    timeout: 1800,
  });
}

if (bot.quest(QUEST).done()) {
  bot.notify("Penitence is already unlocked");
} else {
  requireLevel("penitence", LEVEL);
  requireRank("penitence", "Evil", FACTION_RANK);
  requireRank("penitence", "Blacksmithing", RANK);

  if (!bot.quest(PREV).done()) {
    stopRun("penitence: run bots/forge/04-cape-avarice.ts first, quest " + PREV + " is not done");
  }

  nightMareScythe();

  if (DODGE_CLASS !== "" && ownClass(DODGE_CLASS)) {
    const put = bot.equip(DODGE_CLASS) as { ok: boolean; status: string };
    if (!put.ok && put.status !== "already") {
      bot.notify("penitence: " + DODGE_CLASS + " did not go on (" + put.status + "), fighting on what is worn");
    }
  }

  dropOff(SAPPHIRE, SAPPHIRE_NEED, LICH, FROZEN);
  dropOff(BARDICHE, 1, WARLORD, ICEWING);
  dropOff(SCALE, SCALE_NEED, DRAGONLORD, UNDERLAIR);

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Penitence: forge cape enhancement unlocked");
}
