// Bots standard library: durable host calls shared by every bots script.
//
// Evaluated into the shared global scope before each entry, so entries use
// `bot` directly with no imports. Each call parks the script (suspend) until
// the host answers; from the script side they are ordinary synchronous calls,
// never awaited (the engine cannot suspend from an async frame). Underneath
// the driver snapshots the parked frames, runs the `ctl` round trip, then
// resumes with the result. No hand-built packets here: args map 1:1 onto
// `BotCommand` (`travel` -> gotoTown, `cell` -> moveToCell, `kill` ->
// combat mission via `kill_mission`, `quest(id).accept()` ->
// `Game.world.acceptQuest`, `quest(id).turnIn()` ->
// `Game.world.tryQuestComplete`, `quest(id).completed()` -> bare boolean
// re-run guard, `quest(id).info()/active()/ready()/done()/dailyComplete()/
// wants()` -> the step reads (one `questinfo` each),
// `quest.register(ids, opts?)` -> the tick
// sweeps them (accept, hand in when the client offers: one `quest_sweep`),
// `locate(name)` -> read-only census of the live room (no bridge traffic),
// `gatherState(id, map, qty?)` -> typed gather result, `itemState(idOrName)` /
// `ensureItemState(idOrName, qty?)` -> typed item and turn-in precondition,
// `equip(idOrName)` -> item on through the client's own toggle,
// `shopState`/`buyItemState`/`sellItemState` -> typed stock and trades,
// `walk(x, y)` -> the client's own walk to a point in this cell, routed round
// the cell's props, `doors()` / `door(cell, id?)` -> the cell's own passages
// and crossing one where walking is not what changes cell,
// `pickupNow(idOrName | "*")` -> `{ok, requested, claimed, remaining, reason}`,
// `me()`/`rep`/`questValue`/`setQuestValue` -> player, faction and progression
// reads, `notify(message)` -> bare boolean once queued.
declare function park(v: unknown): unknown;

type QuestReq = { id: number; name: string; need: number; have: number };
type QuestInfo = {
  slot?: number;
  value?: number;
  active?: boolean;
  ready?: boolean;
  done?: boolean;
  available?: boolean;
  once?: boolean;
  dailyComplete?: boolean;
  rewards?: number;
  turnin?: QuestReq[];
};

// First task API (`bot.plan`): a short declarative sequence. Each step names
// exactly one action; travel/waitFor/gather/attack/kill/clear/farm map onto the
// task runtime, one action per tick, with death/cutscene pauses and map-change
// cancellation. Inside `questPlan`, a farm with no `qty` targets the
// requirement's own need.
type PlanStep =
  | { travel: { map: string; cell?: string; pad?: string } }
  | { dungeon: DungeonOpts }
  | { waitFor: { map: string; cell?: string } }
  | { gather: { id: number; map: string; qty?: number } }
  | { attack: { name: string; count?: number; blockers?: string | string[]; pickup?: (number | string) | (number | string)[] } }
  | { kill: MissionOpts }
  | { clear: MissionOpts }
  | { farm: FarmOpts };

type QuestPlanOpts = { choice?: number; qty?: number; turnIn?: boolean };
type DungeonOpts = { map: string; room?: number; cell?: string; pad?: string };
type QuestPlanHandlers = Record<string, PlanStep[]>;
// `bot.quest.register(ids, opts?)`: reward choice taken at each sweep, turn-in
// quantity, and the minimum spacing between sweeps in ms (0 = every call).
type QuestRegisterOpts = { choice?: number; qty?: number; interval?: number };

// One survival rule for a combat mission. Rules are checked before the class
// rotation, in order; the first matching and ready rule fires. `selfHpBelow`
// is a ratio of max HP (0–1). `targetHpBelow` is absolute HP. Aura names match
// exactly and case-insensitively. `missingAura` means our own aura is absent.
// `anim` matches a recent `ct` animation message by case-insensitive
// substring; it stays actionable for 3s after it arrives, so a boss
// telegraph fires the rule once per message. V1 has one action: cast the
// equipped potion slot (`i1`).
type CombatRule = {
  when: {
    selfHpBelow?: number;
    targetHpBelow?: number;
    selfAura?: string;
    targetAura?: string;
    missingAura?: string;
    anim?: string;
  };
  use: "potion";
  // Default 5000ms. The engine also waits for the potion's own readiness.
  cooldownMs?: number;
  // Fire at most once per fight (each farm wave is a fight).
  oncePerFight?: boolean;
};

// Phase 5 missions. `monster` is a name (case-insensitive substring, `*` for
// any), `id` pins one MonMapID, `blockers` are priority names that engage but
// never count, and `splash` chooses whether bystander deaths count.
type MissionOpts = {
  monster?: string;
  id?: number;
  count?: number;
  blockers?: string | string[];
  splash?: boolean;
  map?: string;
  cell?: string;
  pad?: string;
  // Per-fight ceiling in seconds (1-3600). Defaults to the engine's
  // `kill_timeout` (180s); a raid-scale boss that cannot die that fast names
  // its own, so one long fight is not read as a stuck mission.
  timeout?: number;
  // Drops to settle after a fight: ids, or the names an imported bot's drop
  // whitelist carries. A name is resolved from the client's lookup, an active
  // quest's turn-in list, or the floor entry that names it, then claimed like
  // an id. The result's `pickups` classifies each as `floor`, `temp`,
  // `inventory`, or `absent`; temp/direct grants are reported without needing a
  // floor claim.
  pickup?: (number | string) | (number | string)[];
  // Mission-scoped survival rules; `questPlan` kill/farm handlers inherit
  // them because the whole step body is the mission spec.
  rules?: CombatRule[];
};
type FarmOpts = MissionOpts & {
  item?: number;
  // For imported bots, whose kill-for step carries a name and no id: the
  // engine learns the id from the client's lookup, the turn-in list of an
  // active quest, or the drop floor, and fails naming the id if no read can.
  // A hand-written bot names `item`. An item that keeps landing in the other
  // inventory fails with that said out loud, not as a dry streak.
  itemName?: string;
  qty?: number;
  // Where the floor is counted: the permanent backpack (default) or the
  // separate temp inventory (Skua's `tempItem`).
  source?: "inventory" | "temp";
  // Seconds (0-86400) the held count may stay flat before the farm fails.
  // Defaults to the engine's no-progress window; zero disables the check, so
  // a sub-1% drop can take hours.
  noProgressTimeout?: number;
  // Notification sent whenever the held count rises; `{held}` and `{qty}`
  // expand to the count after the drop and the farm target. For rare drops.
  notify?: string;
};

// Registered quests (`bot.quest.register`): Skua's `RegisterQuests` idea, in
// the shape this engine can afford. A registration makes the *tick* the one
// that turns quests in and takes them again, so a farm or a hunt chain does not
// have to know when a bag filled — it only has to keep doing its job.
//
// One pass (`quest_sweep`) reads the whole registered set in one projection
// round trip and sends at most one accept or turn-in per quest that needs it.
// It never waits and never throws: the next pass reads whether the send took,
// so a refused turn-in costs a pass instead of the run.
let questRegistry: number[] = [];
let registeredAt = 0;
let registeredEvery = 2000;
let registeredChoice = -1;
let registeredQty = 1;

function registerList(ids: number | number[]): number[] {
  const list: number[] = typeof ids === "number" ? [ids] : ids || [];
  for (const id of list) {
    if (id > 0 && questRegistry.indexOf(id) < 0) questRegistry.push(id);
  }
  return list;
}

/// `bot.quest.register(ids, opts?)`: sweep these quests from now on.
/// `choice` is the reward to take (default -1 = none), `qty` is the turn-in
/// quantity (default 1, clamped by the client), and `interval` is the minimum
/// spacing between sweeps in ms (default 2000; 0 sweeps before every call).
///
/// This is housekeeping for a set: it takes and hands in whatever the
/// projection says needs it, with no per-requirement handler and one `choice`
/// for every id. Use `bot.questPlan` for a quest that needs handlers, and for
/// any once-only quest — a registration cannot recover a wrong choice there.
function registerQuests(ids: number | number[], opts?: QuestRegisterOpts): number[] {
  registerList(ids);
  if (opts) {
    if (opts.choice !== undefined) registeredChoice = opts.choice;
    if (opts.qty !== undefined) registeredQty = opts.qty;
    if (opts.interval !== undefined && opts.interval >= 0) {
      registeredEvery = Math.floor(opts.interval);
    }
  }
  return questRegistry.slice();
}

/// `bot.quest.unregister(ids?)`: stop sweeping these (all when omitted).
function unregisterQuests(ids?: number | number[]): number[] {
  if (ids === undefined) {
    questRegistry = [];
    return [];
  }
  const list: number[] = typeof ids === "number" ? [ids] : ids || [];
  for (const id of list) {
    const at = questRegistry.indexOf(id);
    if (at >= 0) questRegistry.splice(at, 1);
  }
  return questRegistry.slice();
}

/// `bot.quest.registered()`: what is being swept.
function registeredList(): number[] {
  return questRegistry.slice();
}

/// `bot.quest.sweep()`: one pass now, resuming what it did per quest as
/// `{ swept: [{ id, did }] }` with `did` one of `accept`/`turnin`/`filling`/
/// `refused`/`choice`/`wait`/`done`/`error`. Registered quests are swept for
/// you, so a script only calls this to sweep sooner than the interval.
function sweepQuests(): unknown {
  if (questRegistry.length === 0) return [];
  registeredAt = Date.now();
  return park({
    op: "quest_sweep",
    ids: questRegistry,
    choice: registeredChoice,
    qty: registeredQty,
  });
}

/// `parkOp(op)`: sweep the registered set when due, then park this op until the
/// host answers it. Every `bot.*` call goes through here. Sweeping from here
/// (rather than from a timer) is what makes registration work at all: the
/// script is only running while a call is parked, and a sweep needs a parked
/// frame to answer it.
///
/// A mission parks for seconds or minutes and sends nothing else, so it sweeps
/// whatever the interval says — and carries the registered set with it, so the
/// engine keeps sweeping between fight ticks. That is what turns a filled bag
/// in before the rest of the count is killed.
function parkOp(v: unknown): unknown {
  const op = (v as { op?: string } | null)?.op ?? "";
  const mission = v as { spec?: Record<string, unknown> } | null;
  if (op === "mission" && mission?.spec && questRegistry.length > 0) {
    mission.spec.quests = questRegistry.slice();
    mission.spec.questChoice = registeredChoice;
    mission.spec.questQty = registeredQty;
  }
  const long = op === "mission" || op === "plan" || op === "quest_plan";
  if (questRegistry.length > 0 && (long || Date.now() - registeredAt >= registeredEvery)) {
    sweepQuests();
  }
  return park(v);
}

function questStep(id: number): unknown {
  return {
    accept(): unknown {
      return parkOp({ op: "quest_accept", id });
    },
    turnIn(choice?: number, qty?: number): unknown {
      return parkOp({ op: "quest_turnin", id, choice: choice ?? -1, qty: qty ?? 1 });
    },
    completed(): unknown {
      return parkOp({ op: "quest_completed", id });
    },
    // The whole projection record for one quest. `active` = in the tracker,
    // `ready` = the client's own `canTurnInQuest`, `done` = the chain slot
    // reached its value, `dailyComplete` = today's achievement is already
    // claimed, and `turnin` carries each requirement's `{id,name,need,have}`.
    info(): QuestInfo {
      return parkOp({ op: "quest_info", id }) as QuestInfo;
    },
    active(): boolean {
      return parkOp({ op: "quest_info", id })["active"] === true;
    },
    ready(): boolean {
      return parkOp({ op: "quest_info", id })["ready"] === true;
    },
    done(): boolean {
      return parkOp({ op: "quest_info", id })["done"] === true;
    },
    // Whether the client would let this quest be picked up: level,
    // membership, chain slot, class points, faction rank, the daily's own
    // achievement, and the guild gate. Its own check is a UI frame's private
    // method, so the movie repeats the conditions; it is not "not active".
    available(): boolean {
      return parkOp({ op: "quest_info", id })["available"] === true;
    },
    // True when this daily quest's achievement is already claimed today.
    // Always false for a quest without a daily field, and resets with the
    // game's daily rollover — not at local midnight.
    dailyComplete(): boolean {
      return parkOp({ op: "quest_info", id })["dailyComplete"] === true;
    },
    // Requirements still short, as `{id,name,need,have}`. Empty when the
    // gate can take the quest.
    wants(): QuestReq[] {
      const info = parkOp({ op: "quest_info", id }) as QuestInfo;
      const reqs = info.turnin || [];
      return reqs.filter(function (r) {
        return (r.have === undefined ? -1 : r.have) < r.need;
      });
    },
  };
}

// `bot.quest` is callable (the composite or a bare handle) and carries the
// registry helpers, so both `bot.quest(8300)` and `bot.quest.register(8300)`
// work off the same object.
type QuestHandle = typeof questStep & {
  register(ids: number | number[], opts?: QuestRegisterOpts): number[];
  unregister(ids?: number | number[]): number[];
  registered(): number[];
  sweep(): unknown;
};
const questCallable: QuestHandle = Object.assign(questStep, {
  register: registerQuests,
  unregister: unregisterQuests,
  registered: registeredList,
  sweep: sweepQuests,
});

const bot = {
  // `plan([...])`: run a declarative task sequence. The scheduler applies at
  // most one action per tick, pauses on death/cutscene, cancels
  // location-sensitive steps when the map changes, and resumes where it was.
  plan(steps: PlanStep[]): unknown {
    return parkOp({ op: "plan", steps });
  },
  // Explicit quest plan: accept, run each requirement's handler from the
  // projection, then turn in. Handler keys are requirement item ids. The plan
  // validates every requirement before it travels, and a handler that finishes
  // without filling its requirement fails with a typed reason instead of
  // spinning. One plan owns one quest: handlers per requirement and a choice
  // per quest live here. A set of repeatable quests swept in the background is
  // `bot.quest.register`, below; the same id in both is a bug.
  questPlan(id: number, handlers: QuestPlanHandlers, opts?: QuestPlanOpts): unknown {
    return parkOp({
      op: "quest_plan",
      id,
      handlers,
      choice: opts?.choice ?? -1,
      qty: opts?.qty ?? 1,
      turn_in: opts?.turnIn === false ? false : true,
    });
  },
  // Already in `map` reads as done with no rejoin; a non-default `cell`
  // goes through the verified cell move instead of the join's blind args.
  travel(map: string, cell?: string, pad?: string): unknown {
    return parkOp({ op: "travel", map, cell: cell ?? "Enter", pad: pad ?? "Spawn" });
  },
  // `bot.dungeon({ map, room?, cell?, pad? })`: enter a dungeon through its
  // own queue. A dungeon is not in the world graph and the server refuses
  // `/join` on it, so `travel` cannot reach it: the only door is the client's
  // own `World.queueDungeon` frame. The queue names `map-<room>` — the public
  // `100000` when none is asked — and a name that already carries a room goes
  // as written. Arrival is the same verdict a travel waits on, and a
  // non-default `cell` follows through the verified cell move.
  dungeon(opts: DungeonOpts): unknown {
    return parkOp({
      op: "dungeon",
      map: opts.map,
      room: opts.room ?? null,
      cell: opts.cell ?? null,
      pad: opts.pad ?? null,
    });
  },
  // `bot.walk(x, y)`: walk to a point in the cell the avatar stands in and stop
  // there. The client walks its own straight line and collides itself; when
  // that line is blocked the route comes from the cell's own geometry, so a
  // point behind a prop is reached instead of walked into. Waits for arrival
  // and answers `{arrived, ticks, blind, x, y}`; `blind` means there was no
  // geometry for the cell and the client did the colliding.
  walk(x: number, y: number): unknown {
    return parkOp({ op: "walk", x, y });
  },
  // `bot.doors()`: the cell it read and the passages out of it, as the map
  // writes them — `{ok, cell, doors: [{name, cell, pad, id, event, x, y, w, h}]}`.
  // `x`/`y` is the passage's centre in walk coordinates, `id` the server-driven
  // form (`0` when the passage names a cell and pad instead).
  doors(): unknown {
    return parkOp({ op: "doors" });
  },
  // `bot.door(cell?, id?)`: leave the cell through its own passage — the one
  // that leads to `cell`, or the one whose `id` is given — and wait until that
  // cell is the one we stand in. Walking at a doorway does not change cell: the
  // passage fires on its own rectangle, and in PvP only when the avatar's
  // anchor lands inside it. This uses the passage's own pair, so no pad name is
  // guessed.
  door(cell?: string, id?: number): unknown {
    return parkOp({ op: "door", cell: cell ?? "", id: id ?? 0 });
  },
  cell(frame: string, pad?: string): unknown {
    return parkOp({ op: "cell", frame, pad: pad ?? "Spawn" });
  },
  // `bot.castSkill("4")`: one press of a bar action, named by 1-based slot,
  // ref (`"a2"`), or display name. The movie applies the client's own
  // readiness, range, and mana gates and answers
  // `{sent, slot, name, ref, reason}` — a skill on cooldown or with nothing
  // in range is `sent: false`, not an error. One press; a rotation is a loop.
  castSkill(skill: string): unknown {
    return parkOp({ op: "cast_skill", skill });
  },
  // `bot.rest()`: start the client's rest loop, which repeats its own request
  // until both pools fill. `bot.rest(true)` waits for that and answers
  // `{resting, full}`; the wait is capped, so `full: false` means it did not
  // get there (in combat, or the client refused every request).
  rest(untilFull?: boolean): unknown {
    return parkOp({ op: "rest", until_full: untilFull === true });
  },
  // `kill({ monster, count?, blockers?, splash? })`: exact-count in the
  // current cell, typed result. Blockers are priority names that engage but
  // never count. Plain drops declare their own `pickup` ids.
  kill(opts: MissionOpts): unknown {
    return parkOp({ op: "mission", spec: Object.assign({ kind: "kill" }, opts) });
  },
  // `clear({ monster?, blockers? })`: kill every matching monster in the
  // current cell. No count and no roaming.
  clear(opts?: MissionOpts): unknown {
    return parkOp({ op: "mission", spec: Object.assign({ kind: "clear" }, opts ?? {}) });
  },
  // `attack({ monster?, id?, blockers? })`: kill one instance, not a count.
  attack(opts: MissionOpts): unknown {
    return parkOp({ op: "mission", spec: Object.assign({ kind: "attack" }, opts) });
  },
  // `farm({ item | itemName, qty?, monster, map?, cell?, blockers?, source? })`:
  // repeat the explicit kill source until the held-item floor is met. With no
  // cell, the farm travels to `map` and picks the richest live cell for
  // `monster` (`"*"` picks the richest cell overall). `source` is `"inventory"`
  // (default) or `"temp"`, for drops that never enter the backpack.
  farm(opts: FarmOpts): unknown {
    return parkOp({ op: "mission", spec: Object.assign({ kind: "farm" }, opts) });
  },
  // `quest(id)` returns the step handle: `info`, `active`, `ready`, `done`,
  // `wants`, `accept`, `turnIn`, `completed`. Use `questPlan(id, handlers)`
  // for the declarative accept/fill/turn-in flow.
  quest: questCallable,
  // `locate(name)`: read-only census of the live room — the cell holding
  // the most `name` matches (same substring rule as `kill`). No
  // travel, no packets, no bridge traffic. Resumes
  // `{"found":true,"map","name","cell","count","cells":[{cell,count,alive}]}`
  // (a miss resumes `found:false` with the same cell table, so `if` branches
  // work). The table covers the whole room, so a bot can count its own cell:
  // Grimoire counts monsters in `Player.Cell`, not in the room at large.
  // Travel first, then locate, then `cell()` + `kill()`.
  locate(name: string): unknown {
    return parkOp({ op: "locate", name });
  },
  // `gatherState(id, map, qty?, quest?)`: typed gather result. `held` is the
  // temp count or the watched quest-requirement count, `grant` names the id
  // the server actually granted (it need not equal the map item id), `source`
  // classifies where it landed, and `gathered` is true only when one of those
  // proves it.
  // Passing the active `quest` watches its requirements even when the tracker
  // has not listed the just-accepted quest yet.
  gatherState(id: number, map: string, qty?: number, quest?: number): unknown {
    return parkOp({ op: "gather_state", id, map, qty: qty ?? 1, quest: quest ?? null });
  },
  // `itemState(idOrName)`: typed read-only item query with explicit
  // presence. `presence`/`banked` are `"unknown" | "absent" | "present"`;
  // an unloaded bank reports `unknown`, never a false absence.
  itemState(idOrName: number | string): unknown {
    return typeof idOrName === "number"
      ? parkOp({ op: "item_state", id: idOrName })
      : parkOp({ op: "item_state", name: idOrName });
  },
  // `ensureItemState(idOrName, qty?)`: typed turn-in precondition. Unbanks
  // when needed and resumes `{ ok, item: { presence, qty, banked },
  // requested, withdrawn }` so an unloaded bank is `unknown`.
  ensureItemState(idOrName: number | string, qty?: number): unknown {
    const want = qty ?? 1;
    return typeof idOrName === "number"
      ? parkOp({ op: "ensure_item_state", id: idOrName, qty: want })
      : parkOp({ op: "ensure_item_state", name: idOrName, qty: want });
  },
  // `equip(idOrName)`: put an owned item on through the client's own toggle
  // (gear or usable, decided in-movie). `status` is
  // `"equipped" | "already" | "absent" | "refused" | "timeout"`; the op waits
  // for the item record's own `bEquip`, so `equipped` means the client says
  // it is on.
  equip(idOrName: number | string): unknown {
    return typeof idOrName === "number"
      ? parkOp({ op: "equip", id: idOrName })
      : parkOp({ op: "equip", name: idOrName });
  },
  // `shopState(shopId, idOrName)`: typed stock query. `loaded` and `stock`
  // are `"unknown" | "absent" | "present"`; `paged`/`pages` report a stock
  // tree that had to be read in slices. A cold shop returns
  // `loaded: "absent"`, never an error.
  shopState(shopId: number, idOrName: number | string): unknown {
    return typeof idOrName === "number"
      ? parkOp({ op: "shop_state", shop_id: shopId, id: idOrName })
      : parkOp({ op: "shop_state", shop_id: shopId, name: idOrName });
  },
  // `buyItemState(shopId, idOrName, qty?)`: typed buy. `status` is
  // `"ok" | "not_stocked" | "gated" | "timeout" | "absent"`; `before`,
  // `after`, `moved`, and `limit` report the real inventory movement and the
  // client's maximum-buys gate.
  buyItemState(shopId: number, idOrName: number | string, qty?: number): unknown {
    const want = qty ?? 1;
    return typeof idOrName === "number"
      ? parkOp({ op: "buy_item_state", shop_id: shopId, id: idOrName, qty: want })
      : parkOp({ op: "buy_item_state", shop_id: shopId, name: idOrName, qty: want });
  },
  // `sellItemState(idOrName, qty?)`: typed sell. `moved` is the clamped
  // amount that actually left the backpack; `limit` is `maximumShopSells`.
  sellItemState(idOrName: number | string, qty?: number): unknown {
    const want = qty ?? 1;
    return typeof idOrName === "number"
      ? parkOp({ op: "sell_item_state", id: idOrName, qty: want })
      : parkOp({ op: "sell_item_state", name: idOrName, qty: want });
  },
  // `tempState(idOrName)`: read-only temp-inventory query — the list a map
  // click grants. Resumes `{id, name, presence, qty}`; `presence` is
  // `unknown` only when the list could not be read, and an empty list is
  // `absent`. The granted id need not equal the map item id.
  tempState(idOrName: number | string): unknown {
    return typeof idOrName === "number"
      ? parkOp({ op: "temp_state", id: idOrName })
      : parkOp({ op: "temp_state", name: idOrName });
  },
  // `dropState(idOrName)`: read-only floor query — the client's own pending
  // drop stack, and the bag once a claim lands. Resumes
  // `{id, name, presence, qty, source}` with `source` one of `floor`,
  // `inventory`, `absent` or `unknown`. It reads; `pickupNow` claims.
  dropState(idOrName: number | string): unknown {
    return typeof idOrName === "number"
      ? parkOp({ op: "drop_state", id: idOrName })
      : parkOp({ op: "drop_state", name: idOrName });
  },
  // `bankDeposit(name)`: move one stack from the backpack into the bank. The
  // movie resolves the name and calls the client's own send, so its gates —
  // a class, an equipped item, a full bank — decide. Resumes
  // `{ok, mode, name, id, status, banked}`; `status` is `banked`, `refused`,
  // `timeout` or `unverified`, and a refusal is a verdict, not an error.
  bankDeposit(name: string): unknown {
    return parkOp({ op: "bank_deposit", name });
  },
  // `bankWithdraw(name)`: one stack out of the bank. Same answer shape, with
  // `status: "withdrawn"`. The bank is loaded first, because an unloaded bank
  // reads identically to an empty one.
  bankWithdraw(name: string): unknown {
    return parkOp({ op: "bank_withdraw", name });
  },
  // `bankSwap(bagName, bankName)`: the bank item out, the backpack item in, in
  // one exchange — the way out of a full bag, which refuses a plain withdraw.
  bankSwap(bagName: string, bankName: string): unknown {
    return parkOp({ op: "bank_swap", bank: bankName, bag: bagName });
  },
  // `me()`: read-only player snapshot — identity, equipped class, wallet,
  // vitals, combat state, location, capacity. No travel, no polling, no
  // packets. Resumes the detail object; raw counts only, scripts subtract.
  // `inCombat` is the client's own `intState == 2`, so a dead avatar reads
  // `false`. `class`/`classRank`/`classPoints`/`classPointsToRank` are the
  // client's own `strClassName`/`iRank`/`iCP`/`iCPToRank`: rank 10 reads
  // 302 500 points and a zero `classPointsToRank`.
  me(): unknown {
    return parkOp({ op: "me" });
  },
  // `rep(idOrName)`: read-only faction query — the record for a `FactionID`
  // or an exact `sName` (the SWF's own either/or lookup). Resumes
  // `{"found":true,"id","name","rep","rank","repToRank"}` (or `found:false`
  // with zeroed fields). A miss reads `rank: 0`, so check `found` once when
  // writing a rank loop — `while (bot.rep("Good").rank < 10)` spins forever
  // on a typo'd name.
  rep(idOrName: number | string): unknown {
    return typeof idOrName === "number"
      ? parkOp({ op: "rep", id: idOrName })
      : parkOp({ op: "rep", name: idOrName });
  },
  // `questValue(slot)`: read-only quest progression slot — `slot` is
  // uncapped (`strQuests`, `strQuests2`, …). Resumes the bare number (`-1`
  // when unset, the SWF's own miss signal).
  questValue(slot: number): unknown {
    return parkOp({ op: "quest_value", slot });
  },
  // `setQuestValue(slot, value)`: write a progression slot (map/cutscene
  // `qs` locks and quest/shop gates read these same local strings, so a
  // landed write unlocks immediately). `value` must be 0–35 — one base-36
  // digit per slot, anything more corrupts to `"0"`. Resumes bare
  // `true`/`false`: `false` when the server echo never lands.
  setQuestValue(slot: number, value: number): unknown {
    return parkOp({ op: "set_quest_value", slot, value });
  },
  // `align(side)`: switch alignment — `"good"`, `"evil"` or `"chaos"`
  // (Skua's `ChangeAlignment`, same `updateQuest` packet, slot 41).
  // Fire-and-forget past the paced send: no readable echo exists, so a
  // gated quest's accept is the real check. Resumes bare `true`.
  align(side: string): unknown {
    return parkOp({ op: "align", side });
  },
  // `pickupNow(idOrName)` / `pickupNow("*")`: typed one-shot pickup.
  // `{ok, requested, claimed, remaining, reason}` where `reason` is
  // `claimed`, `partial`, `timeout`, `absent`, `empty`, or `unreadable`.
  // Each id gets its own claim deadline, so one slow drop cannot consume
  // the whole budget. Mission-scoped drops use `pickup` on the mission
  // instead; this is the explicit one-shot.
  pickupNow(idOrName: number | string): unknown {
    return typeof idOrName === "number"
      ? parkOp({ op: "pickup_state", id: idOrName })
      : parkOp({ op: "pickup_state", name: idOrName });
  },
  // `mapItem(id)`: one map click through the client's own `getMapItem`. The
  // movie gates it on its own cooldown, so a repeat inside the window sends
  // nothing — that is Grimoire's "wait for GetMapItem to be available", done
  // by the client. There is no server ack, so the reply is the click it made,
  // `{id}`; `gatherState` is the form that waits for the grant.
  mapItem(id: number): unknown {
    return parkOp({ op: "map_item", id });
  },
  // `clickMapItem(id)`: the `mapItem` that waits out the client's own one-second
  // cooldown before returning, so every call lands a click. `mapItem` alone is
  // the raw gesture - a burst of them inside one window sends one or two - and
  // `gatherState` waits for a grant, which throws when the map item is bound to
  // some other quest. On a candidate list this is the click that neither drops
  // nor fails: click, wait, then let the caller read the quest's own counts.
  clickMapItem(id: number): unknown {
    const click = parkOp({ op: "map_item", id });
    parkOp({ op: "wait", ms: 1200 });
    return click;
  },
  // `sendPacket(frame)`: one raw client frame, for the imported `.gbot` steps
  // that have no client gesture. The verb is checked in the engine against a
  // fixed list and the run must carry the player's consent, so a first-party
  // script cannot post one at all. Resumes `{sent, verb}`.
  sendPacket(frame: string): unknown {
    return parkOp({ op: "send_packet", frame });
  },
  // `aggro()`: one taunt pass over the cell the avatar stands in, through the
  // client's own `World.aggroAllMon`. Resumes `{ok, aggro}` with how many
  // monsters the pass found.
  aggro(): unknown {
    return parkOp({ op: "aggro" });
  },
  // `fish({ bait?, casts?, castMs? })`: one fishing cast at the fishing map.
  // `bait` is the *tool* the cast names, `Dynamite` by default — the server
  // spends the Fishing Dynamite item on it — and `casts` is how many fish the
  // cast asks for (8 by default, the size whose window is 2.8 s). The op sends
  // the cast, waits the window the server answers with (`castWait`), lets the
  // clip claim, and reports `caught` from the server's own `CatchResult`.
  // `castMs` is only the fallback for a cast whose reply never arrives.
  // Resumes `{ok, bait, casts, window_ms, server, caught}`.
  fish(opts?: { bait?: string; casts?: number; castMs?: number }): unknown {
    return parkOp({
      op: "fish",
      bait: opts?.bait,
      casts: opts?.casts,
      cast_ms: opts?.castMs,
    });
  },
  // `notify(message)`: explicit bot notification — posts a high-visibility
  // Android notification (default sound) and logs the line. No game touch,
  // no waiting: resumes bare `true` once queued. Reserve it for milestones
  // and failures the player must act on, not routine quest completion.
  notify(message: string): unknown {
    return parkOp({ op: "notify", message });
  },
};
