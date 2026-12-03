# Script guidelines

Read this before writing or editing anything in `bots/`, `classes/`, or `lib/`.
It is the authoring contract: `README.md` describes the tree, `lib/bot.ts` is the
API, and this file says how to use them.

## Where this file stands

Four documents describe this layer. They answer different questions and none
of them restates another:

- **this file** — what a script may write, and in what shape. On any disagreement
  about the `bot.*` surface, this file wins.
- **`lib/bot.ts`** — every signature and every accepted field. The API.
- **`API-EXAMPLES.md`** — one worked file per job: a farm floor, a quest
  plan, a chapter, a boss with a blocker, a shop round, a floor-drop object, a
  short plan, a class rotation. Its code blocks are checked, so they cannot
  drift from the API.
- **`MAINTAINERS.md`** — where ids are looked up and what the engine does under
  a call. Needs the engine checkout; a script can be written without it.

The API is `lib/bot.ts`. If a call is not there, it does not exist — including
older design notes for an API that was never built (`hunt`, a `waitFor` with a
predicate, `fill`/`order` quest plans).

## Read in this order

1. This file.
2. `README.md` — layout, the header rule, the two commands.
3. `lib/bot.ts` — the API you may call; its signatures are the arity check.
4. `API-EXAMPLES.md` — the shape of a whole file for the job in front of you.
5. A nearby script in the same folder — shape only, never a contract.

Re-read this file on every task. Do not work from memory of an older bot.

## First-party API only

- Use `bot.*`. It is the engine facade: every call maps to a typed host op and
  parks the script until the server answers.
- Do not hand-roll packets, polling around a call that already waits, or a
  second namespace over `bot`.
- Use the typed reads for anything the script decides on, and the typed writes
  for anything it changes. The surface, by what it is about:
  - position: `travel`, `dungeon`, `cell`, `walk`, `doors`, `door`, `locate`,
    `mapItem`;
  - combat: `kill`, `clear`, `attack`, `farm`, `castSkill`, `rest`, `aggro`;
  - quests: `questPlan`, `plan`, the `quest(id)` handle, `quest.register`;
  - items: `itemState`, `tempState`, `dropState`, `ensureItemState`,
    `gatherState`, `pickupNow`, `equip`;
  - shop and bank: `shopState`, `buyItemState`, `sellItemState`,
    `bankDeposit`, `bankWithdraw`, `bankSwap`;
  - player: `me`, `rep`, `questValue`, `setQuestValue`, `align`, `fish`,
    `sendPacket`, `notify`.
  A call that is not in `lib/bot.ts` does not exist, including every name that
  only appears in an older design note.
- `lib/` files load before the entry as plain globals. There are no imports, so
  an entry calls the API directly. `types/snapshot.ts` is generated from the
  engine and is the only typed surface besides `lib/bot.ts`; do not edit it.
- If the API lacks what the bot needs, ask a maintainer to add it in the engine.
  Do not fake engine behavior inside a script.

## Prefer the simpler shape

Take the first option that works, in this order:

1. One declarative call: `bot.kill`, `bot.farm`, `bot.clear`, `bot.attack`,
   `bot.questPlan`.
2. `bot.plan([...])` for a short ordered flow.
3. Plain `if` / `while` around typed reads, for decisions the declarative form
   cannot express.
4. A helper. Only when three real bots need the same behavior.

Do not reproduce engine behavior in the script: no travel-then-scan loop around
`farm`, no pickup drain loop around a mission, no retry counter around a call
that already waits instead of branching on its result. The scheduler applies one
action per tick, pauses on death and cutscene, and cancels location steps on a
map change; a script that loops over those events fights the engine.

Keep the bot flat: named constants, small functions that read top-down, one
top-level body. Nesting past two levels usually means the step belongs in a
plan.

## Script shape

- Classic scripts only: no `import`, `export`, `await`, `async`. A durable
  `bot.*` call is an ordinary synchronous call from the script's side.
- A `bot.*` call suspends the script's own frame, so it cannot run inside a
  native method's callback: `pets.some((pet) => owns(pet))` throws
  `this call cannot be suspended` once the run is going, even when the `bot.*`
  call sits in a helper the callback calls. Walk arrays with
  `for (const x of xs)`; `tools/check.ts` fails the tree otherwise.
- Leading `///` lines are the headers: `name` required, `desc` optional,
  nothing else.
- Files live under `bots/<domain>/` or `classes/<class>/`; the folder is the
  kind. `classes/` files define `function policy(s)`.
- `index.json` is generated; never edit it by hand.

## Resolve data before writing code

Resolve ids, names, cells, requirements, and shops from data, not from memory:
look them up where `MAINTAINERS.md` says, or ask a maintainer. A live dump of the
room or the item is the fallback when a name does not resolve.

- Map-object ids are not in the quest data. The id a `gather` step needs is the
  one the map's own script passes to `getMapItem`; the requirement `ItemID` is a
  different number.
- A shop is only served in its own map. `bot.travel(map)` before
  `bot.buyItemState`/`bot.shopState`/`bot.sellItemState`, and take the map from
  the reference saga script rather than from the map the quest sits in. Buying
  from anywhere else leaves the load unanswered and can drop the connection.

Use the exact `ItemID` / `sName` spelling the data gives. A guessed name or id
is a bug even when it happens to match. Confirm a name with `bot.itemState`
when the bot reads it back.

## Quests

Three things touch a quest and only one of them runs it. Pick by what owns the
quest, not by which call is shorter:

| The bot has... | Use | Why |
| --- | --- | --- |
| one quest to take, fill and hand in | `bot.questPlan(id, handlers, opts?)` | it owns that quest: per-requirement handlers, per-quest `choice`, skips a completed once-only quest |
| a chain or chapter, in order | `questPlan` per quest, guarded on the last one | same, plus a stopped run resumes at the first unfinished quest |
| repeatable quests to hand in whenever the bag fills during a long farm | `bot.quest.register(ids, opts?)` | housekeeping: the sweep turns them in and takes them again with no plan around it |
| a repeatable quest whose `done()` is unreliable (a slot shared with another quest) | `register` + explicit kill counts | `questPlan` would read it as finished and skip it |
| a quest whose requirements are all held already | `questPlan(id, {})` | no handler is needed when nothing has to be filled |
| a read to decide something | `bot.quest(id).done()` / `.active()` / `.wants()` | a read never takes, fills or hands in |

Never both for one quest: a plan owns its quest, so do not also register that id.

- `bot.questPlan(id, handlers, opts?)` is the default: accept, fill the first
  unmet requirement with its handler, then turn in. The plan validates every
  unsatisfied requirement before it travels.
- `handlers` is an object keyed by the live requirement `ItemID`, written as a
  string (`{ "77584": [{ farm: { ... } }] }`), one key per requirement the bot
  must fill; each value is a `plan` step array. The parser rejects anything that
  is not an item id, so a turn-in name will not work. `opts` is
  `{ choice?, qty?, turnIn? }`.
- There is no `fill` map and no per-requirement callback: a handler is a step
  array, and it gets no `{ requirement, held, need }` argument. Read the
  requirement's own state with `bot.quest(id).info()` when the shape needs to.
- Omit `qty` inside a handler; the plan targets the requirement's own need.
  Keep `qty` only for a step with no live requirement behind it. A `farm`
  handler still names `item` and `monster`: the step parser validates the
  handler before the plan binds the requirement, so it cannot fill those in.
- `gather.id` is the map object id from the data above, not the requirement
  `ItemID` the handler is keyed by.
- Use `source: "temp"` when the item lands in the temp inventory (Skua's
  `tempItem`); the default counts the backpack.
- Pass `{ choice: n }` for any quest with rewards — first reward is index 0.
  Without it the turn-in fails with `needs a reward choice`. The reward ids are
  in the quest data (`MAINTAINERS.md`).
- A raid-scale boss outlives the default 180s fight ceiling, and the run then
  fails as `farm … timed out`. Declare `timeout` (seconds) on that handler —
  never raise the ceiling for the whole run to accommodate one fight.
- A sub-1% drop can stay dry past the engine's progress window, and the run
  then fails as `farm … made no progress`. Declare `noProgressTimeout: 0` on
  that handler so a dry spell never ends the run; a positive value bounds it.
  A `notify` template (`{held}`/`{qty}`) reports each gain.
- `bot.quest.register(ids, opts?)` is only for a tick-swept set with no plan
  around it. A plan owns its own quest; do not register the same id.
- The pre-overhaul calls are **removed**, not deprecated: `bot.quest(id,
  handlers)`, `bot.hunt`, positional `bot.kill`, `bot.gather`, `bot.inventory`,
  `bot.ensureItem`, `bot.buyItem`, `bot.sellItem`, `bot.drops`, and `bot.pickup`
  do not exist in `lib/bot.ts` and fail as `unknown op`. There is nothing to
  migrate from; write the mission or plan form.

## Missions and farms

- `kill` takes an exact count in the cell the avatar is in, `attack` kills one
  instance, `clear` empties the cell, and `farm` repeats until the held item
  floor is met. All four take one object; `monster` and `item` are never
  interchangeable and a wrong target kind fails naming the expected kind.
- `monster: "*"` is a legal name and means any monster in the cell. A farm on
  `"*"` takes the richest cell in the map, which is often the wrong one when a
  specific cell drops the item — name the monster and pin the cell instead.
- Farm a type by name when several spawns exist. `id` pins one MonMapID: when
  that instance dies the farm waits for it to respawn, even if a sibling of the
  same monster is alive. Reserve `id` for a unique boss or a single fixed spawn,
  and still give the parser a non-empty `monster` name.
- A farm with no `cell` picks its own source cell, including for an `id` farm.
  Pin `cell` only for a fixed spawn in a fixed room.
- `splash` decides whether a bystander's death counts toward the mission; it
  defaults to true. Set `splash: false` only when the count must be exactly the
  engaged instance.
- `blockers` are priority names that engage but never count. They are checked
  in the current cell only; a guard in another cell is a prerequisite mission,
  not a blocker.
- `pickup` lists the drops the mission claims after each fight: ids, or names.
  A name is resolved the same way an imported `itemName` is, so a whitelist of
  names works as written. That is the whole drop scope of a plain farm.
- `itemName` without `item` is the imported-bot shape (Grimlite's kill-for step
  carries a name and no id). The engine learns the id from the client's lookup,
  the turn-in list of an active quest, or the drop floor, and fails naming the
  id when no read can. A hand-written bot names `item`.
- A count that never moves while the drop piles up in the *other* inventory is
  a wrong `source`, and the failure says so rather than reporting a dry streak.
  `source: "temp"` counts the temp inventory; the default counts the backpack.

## Story chapters

- One file per chapter under `bots/story/<saga>/`, numbered in the saga's chain
  order. Take the order from the reference saga script or the quest `Slot` /
  `Value` data, not from memory or the filename.
- Guard the file on the chapter's final quest: `if (!bot.quest(LAST).done())`.
  `questPlan` skips an already completed quest only when it is once-only, so a
  repeatable quest in the middle would run again if the file is re-entered. The
  marker guard is what makes a finished chapter a no-op.
- Run the chapter's quests in order with `questPlan`. Met requirements and
  completed once-only quests are skipped, so an interrupted run resumes.
- A repeatable chain cannot be resumed from the slot alone. Its slot can read
  ahead of the server's own count, and the server then refuses the next accept
  with "complete all previous floors". Walk such a chain from the top.
- Two quests can share one slot value: they are alternates, and completing
  either advances the chain. `bot.quest(id).done()` reads that slot, so the
  sibling reads done once the first turns in. That skip is correct.
- Some rooms read a quest value slot and refuse to be crossed while it is low
  (the Tower of Doom floors drop you in `Prison`). The check runs on the frame
  the arrival move plays, so open the slot before the travel, not after it, and
  open it to the chain's top value: frames past the entry frame jail on any
  value below the map's own unlock.

## Dungeons

A dungeon is not in the world graph and the server refuses `/join` on it, so
`travel` cannot reach one. `{ dungeon: { map, room?, cell?, pad? } }` (or
`bot.dungeon(...)`) queues `map-<room>` through the client's own
`World.queueDungeon`, the public `100000` when no room is named, and waits for
the same arrival verdict a travel does. A name that already carries a room goes
as written.

- Join out to a town at the end of the run: `{ dungeon }` on the map we
  already stand in is a no-op, so a second pass would fight an empty gaol.
- The dungeon's screens are cells: `{ travel: { map, cell: "r3" } }` moves
  between them, and the pad comes from the map's own table, not from the
  reference's `Left`.
- Rooms are `{ clear: { monster: "*" } }` unless a boss needs a count; the
  screens refill on entry and empty on a clear.

## Drops

- Plain monster drops go on the mission's own `pickup` ids. Declare them once;
  the mission settles them after the fight.
- Quest drops belong to the handler that fills the requirement. Do not build a
  global want list or a second drop scope.
- A map object can spawn a floor drop instead of granting a temp item (Crash
  Site 106 grants the Dwakel Decoder as item 4733). A `gather` handler only
  sees temp inventory and quest requirements, so it cannot complete for such
  an object. Accept the quest by hand with `quest(id).accept()`, click the
  object with `gatherState`, claim the drop with `pickupNow`, then let
  `questPlan` turn it in — it finds the requirement held and skips the fill.
  `API-EXAMPLES.md` §6 is that file end to end.
- Do not hand-roll a drain or pickup loop around a mission or a plan.

## Re-runs and failure

- An engine call that fails **ends the run**. The script does not get the error
  back and cannot catch it: a `farm` that finds no target, a mission that times
  out, or a refused write stops the bot with that message in the run status.
  Write the script so that stopping is a safe place to stop — every step
  idempotent, every expensive farm guarded by the item count below.
- The status carries a typed `code` (`no_target`, `not_in_map`, `timeout`,
  `stale`, `refused`, `blocked`, …) next to the message. It is for the HUD and
  for reading after a run; it is not a value a script can branch on.
- A script's own `throw new Error(...)` is the only error it controls, and it
  ends the run the same way.
- Check `bot.itemState` before an expensive farm so a stopped bot resumes
  instead of farming from zero. `ensureItemState` is for a turn-in
  precondition, not for gating a plan (the plan already skips met
  requirements).
- Fail loudly with facts: map, cell, monster, and have/want counts.
- Bound every loop that waits on the world. A read that can stay false must
  have a limit and a thrown reason.
- No silent fallback that changes what the bot does. If the fallback is real,
  name it in the script and in the bot's `desc`.

## Comments

- Comment only non-obvious game or engine constraints. No per-call narration,
  no changelog, no artifact notes.
- A comment answers why. The code answers what.

## Shared helpers

- `lib/` is the only shared place. Files are flat, loaded sorted, and become
  globals. Nested files are not loaded.
- Extract after three real bots need the same behavior, never before.
- Name the helper for its contract, keep args generic, and keep single-bot
  logic out of it.
- Helpers are plain functions; `bot.*` stays the only public namespace. Do not
  add a second quest registry or drop-want set.
- Lib files share one global scope with the entry, so a top-level name in a bot
  replaces the lib global of that name. Never declare a helper whose name a lib
  file already uses — `tools/check.ts` fails the tree when you do.

## Before you commit

1. `bun tools/check.ts`
2. `bun tools/gen-index.ts`
3. Read the diff: no debug leftovers, no guessed ids, no unused helper.
4. Commit here; the engine repo's pointer to this tree is bumped by a
   maintainer (`MAINTAINERS.md`).
