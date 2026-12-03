# API examples

Worked shapes for the `bot.*` API, one per job. This file is a cookbook, not a
reference — the other documents own the facts:

- **`GUIDELINES.md`** — what a script may write, and why. Read it first.
- **`lib/bot.ts`** — every signature and every accepted field. It wins.
- **`MAINTAINERS.md`** — where ids come from and what a call does in the engine.
- **this file** — what a whole file looks like when it does one of these jobs.

Every `ts` block below is scanned by `bun tools/check.ts` for known method
names and arity, so an example cannot outlive the API it demonstrates. That
scan does not know field meanings: take fields from `lib/bot.ts` and result
shapes from `MAINTAINERS.md`.

Each example is a whole file, header included. Every id, name and map in one
was resolved from the game data, never from memory.

## 1. Farm an item floor with no quest behind it

```ts
/// name: Monster trophy stock
/// desc: Keep five Monster Trophies in the backpack.

const TROPHY = 23690;
const NEED = 5;

const held = bot.itemState(TROPHY) as { qty: number };
if (held.qty >= NEED) {
  bot.notify("trophy: already " + held.qty + "/" + NEED);
} else {
  bot.farm({
    item: TROPHY,
    qty: NEED,
    monster: "Dread Klunk",
    map: "towerofdoom",
    noProgressTimeout: 0,
    notify: "trophy {held}/{qty}",
  });
  bot.notify("trophy: " + NEED + " held");
}
```

- `qty` is a held-item floor, never a kill count; the farm stops on the count,
  so a re-run after a stop does not farm from zero.
- `itemState` before the farm is what makes the run resumable. Without it a
  stopped bot repeats the whole floor.
- `noProgressTimeout: 0` says a dry streak is this drop's normal state. A
  `notify` template reports each gain, so a long dry spell still looks alive.

## 2. Quest plan with mixed fills and a reward choice

```ts
/// name: Termina Temple
/// desc: Complete the Termina Temple chapter of the Age of Ruin saga.

const MAP = "terminatemple";
const LAST = 9214;

if (!bot.quest(LAST).done()) {

  bot.questPlan(9213, {
    "77584": [
      { farm: { item: 77584, monster: "Termina Defender", map: MAP, source: "temp" } },
    ],
    "77585": [{ gather: { id: 11625, map: MAP } }],
    "77586": [{ gather: { id: 11626, map: MAP } }],
    "77587": [{ gather: { id: 11627, map: MAP } }],
  });

  bot.questPlan(9214, {
    "77588": [
      { farm: { item: 77588, monster: "Clandestine Guard", map: MAP, source: "temp" } },
    ],
    "77589": [{ gather: { id: 11628, map: MAP } }],
  });

  bot.notify("Termina Temple complete");
}
```

- Keys are requirement item ids written as strings; values are step arrays.
  There is no `fill` object and no callback — see `GUIDELINES.md` §Quests.
- `qty` is omitted inside a handler: the plan targets the requirement's own
  `need`. Add `{ choice: n }` as the third argument only for a quest with
  rewards, where the first reward is index 0.
- The `if (!bot.quest(LAST).done())` guard is what makes a finished chapter a
  no-op. `questPlan` skips completed once-only quests, not a chapter re-entry.
- `source: "temp"` for a drop that lands in the temp inventory; the default
  counts the backpack.

## 3. Order a chain that guards a quest value slot

```ts
/// name: Tower of Doom floors
/// desc: Walk the ten Tower of Doom floors from the top.

const FLOORS = [9341, 9342, 9343];

function climbFloor(quest: number): void {
  // The map refuses r10 and up below its own unlock, and the check runs on the
  // arrival frame, so the value has to be set before the travel, not after it.
  openQuestSlot("tower of doom", 159, 10);
  bot.questPlan(quest, {
    "49853": [{ farm: { item: 49853, monster: "Dread Klunk", map: "towerofdoom", source: "temp" } }],
  });
}

for (const floor of FLOORS) climbFloor(floor);
```

- `openQuestSlot` is the `lib/gates.ts` helper: it raises the slot before the
  travel and ends the run when the client's own write does not take.
- A repeatable chain cannot resume from the slot alone — its slot can read
  ahead of the server's count. Walk such a chain from the top every run.
- Run gates like `requireLevel` / `requireRank` before the first quest, not
  inside a handler: a gate that fires mid-plan wastes the travel.

## 4. Boss with a blocker, a long fight and a survival rule

```ts
/// name: Escherion helm
/// desc: Farm the First Lord of Chaos helm, clearing the staff that guards him.

bot.questPlan(8738, {
  "1173": [
    {
      farm: {
        item: 1173,
        monster: "Escherion",
        map: "escherion",
        cell: "Boss",
        blockers: "Staff of Inversion",
        timeout: 1800,
        rules: [{ when: { selfHpBelow: 0.4 }, use: "potion" }],
        notify: "helm {held}/{qty}",
      },
    },
  ],
});
```

- `blockers` engage but never count, and they are checked in the mission's own
  cell only. A guard that lives elsewhere is a prerequisite mission.
- `timeout` is the per-fight ceiling in seconds. Declare it on the boss that
  needs it; never raise the default for the whole run.
- `rules` are evaluated before the class rotation. V1 has one action, the
  equipped potion slot. For a fight with a telegraph, key on the message:

  ```ts
  rules: [{ when: { anim: "The skies rumble" }, use: "potion", oncePerFight: true }]
  ```

## 5. Buy from a shop, then bank what is spare

```ts
/// name: War-Torn Memorabilia
/// desc: Buy the quest item from Yulgar and bank the leftovers.

const SHOP = 41;
const ITEM = 52824;

// A shop answers only in its own map; loading it from anywhere else is
// unanswered and can drop the session.
bot.travel("yulgar");

const bought = bot.buyItemState(SHOP, ITEM, 1) as {
  status: string;
  moved: number;
  after: number;
  limit: number;
};
if (bought.moved < 1) {
  bot.notify("yulgar: " + bought.status + " at " + bought.after + "/" + bought.limit);
} else if (bought.after > 1) {
  bot.bankDeposit("War-Torn Memorabilia");
}
```

- `buyItemState` is the typed form: `status` separates `ok`, `absent`,
  `not_stocked`, `gated` and `timeout`, so nothing has to be inferred from a
  boolean.
- Take the shop's map from Skua's own `BuyItem(map, shop, …)` call, not from
  the map the quest turns in at.
- `bankDeposit`/`bankWithdraw`/`bankSwap` move one stack through the client's
  own bank requests; a refusal is a verdict in `status`, not a failed step.

## 6. A map object whose grant is a floor drop

```ts
/// name: Dwakel Decoder
/// desc: Claim the decoder from map object 106 and turn the quest in.

const CRASH = "crashsite";
const QUEST = 4498;

if (!bot.quest(QUEST).done()) {
  const quest = bot.quest(QUEST);
  if (!quest.active()) quest.accept();

  const decoder = (quest.info().turnin || []).find((req) => req.id === 4733);
  if (!decoder || (decoder.have ?? 0) < decoder.need) {
    bot.farm({ item: 30995, monster: "Infernal Knight", map: CRASH, qty: 1, source: "temp" });
    bot.gatherState(106, CRASH, 1, QUEST);
    const claimed = bot.pickupNow(4733) as { reason: string };
    const held = bot.itemState(4733) as { presence: string };
    if (held.presence !== "present") {
      throw new Error("Dwakel Decoder not claimed: " + claimed.reason);
    }
  }

  bot.questPlan(QUEST, {
    "30995": [
      { farm: { item: 30995, monster: "Infernal Knight", map: CRASH, source: "temp" } },
    ],
  });
}
```

- A gather handler only sees temp inventory and quest requirements, so it can
  never finish for an object that pays a floor drop. Accept the quest by hand,
  click the object, claim the drop, and let `questPlan` turn it in — it finds
  the requirement held and skips the fill.
- `gatherState` is the form that waits for a grant; `mapItem` is one blind
  click and `pickupNow` is one claim. Do not loop around either.
- Throw when the claim did not land. An engine call that fails stops the run,
  so a script's own check is the only place a missing grant can be named.

## 7. A short ordered flow with no quest

```ts
/// name: Eridani sweep
/// desc: Travel to eridani, enter r3, and clear three of anything.

bot.plan([
  { travel: { map: "eridani", cell: "r3" } },
  { kill: { monster: "*", count: 3, pickup: [4733] } },
  { travel: { map: "battleon" } },
]);
```

- A step is one action: `{ travel }`, `{ dungeon }`, `{ waitFor }`, `{ gather }`,
  `{ attack }`, `{ kill }`, `{ clear }`, `{ farm }`. The scheduler applies one
  per tick, pauses on death and cutscene, and resumes where it was.
- `pickup` on the mission is the whole drop scope; there is no global want
  list to maintain.
- Reach for `plan` when the order matters and nothing decides between steps.
  A decision (a slot, a count, a branch) belongs in `if` / `while` around typed
  reads instead.

## 8. A class rotation

```ts
/// name: Healer safety
/// desc: Keep hp above the melee line and refresh the shield.
/// autoload: Healer

function policy(s) {
  const me = s.self;
  if (!me || !me.alive) return null;

  const hurt = me.maxHp > 0 && me.hp / me.maxHp < 0.55;
  if (hurt && s.usable("Heal")) return "Heal";
  if (!me.aura("Shield") && s.usable("Shield")) return "Shield";
  return null;
}
```

- `policy(s)` is called every tick with the live snapshot and returns one skill
  name, or `null` to hold. Hp is `me.hp` over `me.maxHp`; readiness is the
  snapshot's own answer via `s.usable`, so a rotation never guesses cooldowns.
- `/// autoload: <Class>` lets the combat runtime claim the file for that class.
  One claimant per class, case-insensitive.
- Combat rules on a mission run before this function; keep the rotation about
  auras and skills, not about survival potions.

## 9. A dungeon behind its own queue

```ts
/// name: Grimgaol clear
/// desc: Queue into the gaol, clear every screen, and hand the run in.

const MAP = "grimgaol";
const OUT = "whitemap";
const QUEST = 9467;
const CLEARED = 81293;

// A dungeon is not in the world graph and the server refuses `/join` on it, so
// `travel` cannot reach one: the queue is the only door, and the screens are
// cells inside it.
const GAOL = [
  { dungeon: { map: MAP } },
  { clear: { monster: "*", timeout: 900 } },
  { travel: { map: MAP, cell: "r2" } },
  { clear: { monster: "*", timeout: 600 } },
  { travel: { map: OUT } },
];

const handlers: Record<string, unknown> = {};
handlers[String(CLEARED)] = GAOL;
bot.questPlan(QUEST, handlers);
```

- `{ dungeon: { map } }` queues `map-100000`, the public room; a `room` names a
  private instance, and a name that already carries one goes as written.
- Join out before the next pass: `{ dungeon }` on the map we already stand in
  is a no-op, so a second run would fight an empty room.
- `timeout` on a boss screen is the per-fight ceiling; a screen of trash takes
  none.
