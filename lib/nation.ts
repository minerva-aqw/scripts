// Nation reagent primitives for the Fiend Shard material bots.
//
// In the modern game every random Nation reagent comes off the same wheel: kill
// Escherion for a Relic of Chaos, hand the relic to quest 2857, and let the Wheel
// of Chance pay one random row. Escherion himself drops none of the reagents —
// Tainted Gem, Dark Crystal Shard, Diamond of Nulgath, Gem of Nulgath,
// Unidentified 13 and both Vouchers are wheel rows — so a farm that stands in
// his cell waiting for one waits forever.
//
// Escherion also takes no damage while the Staff of Inversion stands, and that
// staff respawns twelve seconds after it dies. Declaring it a blocker hands the
// fight to a spawn that always comes back, so the room is the target instead.

type NationNeed = { item: number; name: string; qty: number };

const NATION_WHEEL = 2857;
const NATION_RELIC = 67266;
const NATION_ESCHERION = "escherion";
const NATION_BOSS = "Boss";
const NATION_BOSS_NAME = "Escherion";
const NATION_STAFF = "Staff of Inversion";
// The staff's own clock: it comes back twelve seconds after it dies, so one
// window of Escherion is about that long.
const NATION_WINDOW = 45;
// Rounds of spinning with no need moving before the run calls it stuck.
const NATION_STALL_ROUNDS = 60;

/// Bag count only. A banked stack is not this: `nationPull` is what moves one.
function nationBag(item: number): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

/// Bag count with a banked stack withdrawn first. Reads as the bag afterwards,
/// which is what a merge or a turn-in spends.
function nationPull(item: number, qty: number): number {
  if (nationBag(item) >= qty) return nationBag(item);
  const pulled = bot.ensureItemState(item, qty) as { item?: { qty?: number } };
  const after = pulled.item && pulled.item.qty ? pulled.item.qty : nationBag(item);
  return after > nationBag(item) ? after : nationBag(item);
}

/// The needs this run still has to pay for, after one bank withdrawal each.
function nationShort(needs: NationNeed[]): NationNeed[] {
  const out: NationNeed[] = [];
  for (const need of needs) {
    if (nationPull(need.item, need.qty) < need.qty) out.push(need);
  }
  return out;
}

function nationNames(needs: NationNeed[]): string {
  const names: string[] = [];
  for (const need of needs) names.push(need.name + " " + nationBag(need.item) + "/" + need.qty);
  return names.join(", ");
}

/// One round on Escherion, in the order the fight actually works.
///
/// Escherion takes no damage while the Staff of Inversion stands, and the staff
/// comes back twelve seconds after it dies. The engine already models that:
/// `blockers` aim **first** — `fight_snapshot_tick_inner` picks a live blocker
/// before the mission's own focus (`mission.rs`) — and a blocker kill never
/// counts toward the mission. So one op does the whole dance: staff down, hit
/// Escherion in the window, staff again when it returns, and the mission finishes
/// when Escherion does.
///
/// A wildcard kill (`monster: "*"`) is what went wrong before: it hands the
/// mission one target, that target is Escherion, and nothing ever turns round to
/// kill the staff making him immune.
function nationRound(claim: number[]): void {
  try {
    bot.kill({
      monster: NATION_BOSS_NAME,
      // A live blocker is aimed at before the boss; a blocker kill is never
      // counted. This is the pair, in the engine's own hands.
      blockers: NATION_STAFF,
      map: NATION_ESCHERION,
      cell: NATION_BOSS,
      count: 1,
      timeout: 300,
      pickup: claim,
    });
  } catch (error) {
    // A window that closes without the boss dying is the next round's job.
  }
}

/// Spin the Wheel of Chance until every need is met.
///
/// The turn-in runs under a registered sweep rather than one call per spin: a
/// plan parks on its own turn-in until the next read, and when the client is
/// slow to clear the quest flag that park never ends. The sweep re-reads every
/// tick and hands each relic in as it lands.
function nationSpin(needs: NationNeed[], who: string): void {
  const quest = bot.quest(NATION_WHEEL);
  if (quest.active() !== true) quest.accept();
  // The wheel pays a guaranteed row plus a random group, so the client reports no
  // choose-one group and the turn-in takes 0 rather than an item id.
  const rewards = (bot.quest(NATION_WHEEL).info() as { rewards?: number }).rewards ?? 0;
  const choice = rewards > 0 ? 0 : -1;

  let short = nationShort(needs);
  if (short.length === 0) return;

  // The mission's own pickup list: the relic it kills for, plus every row this run
  // is waiting on. The wheel pays some rows to the floor rather than the bag, and a
  // bare kill claims neither.
  const claim: number[] = [NATION_RELIC];
  for (const need of needs) {
    if (claim.indexOf(need.item) < 0) claim.push(need.item);
  }

  bot.quest.register([NATION_WHEEL], { choice, interval: 0 });
  let before = short.length;
  let stalled = 0;
  try {
    while (short.length > 0) {
      // The staff first, then Escherion: see `nationRound`.
      nationRound(claim);
      // A turn-in can pay its row onto the floor instead of into the bag, and this
      // loop counts the bag: claim before reading, or the run spins while the
      // reagents it wants sit under the avatar.
      bot.pickupNow("*");
      short = nationShort(needs);
      if (short.length < before) {
        stalled = 0;
        before = short.length;
      } else if (short.length === before) {
        stalled += 1;
        if (stalled >= NATION_STALL_ROUNDS) {
          stopRun(
            who +
              ": " +
              NATION_STALL_ROUNDS +
              " wheel rounds and nothing moved — still short of " +
              nationNames(short) +
              ". A member-only row (Voucher of Nulgath) cannot drop for a non-member"
          );
        }
      } else {
        before = short.length;
      }
    }
  } finally {
    bot.quest.unregister([NATION_WHEEL]);
  }
}
