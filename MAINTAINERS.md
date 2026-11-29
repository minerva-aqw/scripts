# Maintainers

Notes for whoever holds the Minerva engine checkout. Nothing here is needed to
write a script — it is how the ids and the game facts the scripts need get
looked up. Skip it if you only have this repo.

## Where ids come from

Never invent one. A guessed id is a bug even when it happens to match.

| Need | Source |
|---|---|
| quest ids, requirements, rewards, gates | `refs/quest-data.json` in the engine repo |
| items, maps, shop stock, live dumps | `auspex` |
| map-object ids for a `gather` step | the map's own script, at its `getMapItem` call |
| shop → map | the saga's Skua script, at its `BuyItem(map, shop, …)` call |

## Game facts that bite

- A map-object id is **not** the requirement `ItemID`, and the two are rarely
  the same number. A `gather` step takes the map object; the handler key is the
  requirement id.
- A multi-id `MapItemQuest` array is in the map's order, not the quest's. The
  map SWF states the real pair in its `__setProp` blocks (`intItem` beside
  `intMapItem`, or `mapItem` beside `strName`/`strCollectMsg`); a plain
  `mapItem` object only names the map item. Do not infer the pairs from the
  requirement order — `Shared History` (9247), `Childhood Memories` (9821) and
  `Glacial Seal` (9774) all run the other way round.
- A shop answers only in its own map. Loading one from anywhere else is
  unanswered and can drop the session: shop 2320 is in `seavoice` while `Dead
  Sea` turns in at `terminatemple`, and 2467 is in `coldthunder`.
- Some maps gate on a quest value slot, and the check runs on the arrival frame,
  so the slot is raised before the travel. See `lib/gates.ts`.

## Engine side

- `lib/bot.ts` is the whole public API; every call maps to one engine op. A
  missing capability is fixed in the engine (`native/` in the Minerva repo) or
  not at all — never faked inside a script.
- The engine reference (what each call does, which fields it resumes with) is
  the Minerva repo's `docs/automation.md`. The design record is
  `docs/OVERHAUL.md`; its §4 sketches are what was planned, not what shipped —
  names like `hunt`, `waitFor(predicate)` and `fill`/`order` quest plans never
  existed. `lib/bot.ts` is the only authority.
- The soak runbook is `docs/SOAK.md`; the automated lifecycle matrix is
  `docs/SCENARIOS.md`. Neither ships with this repo.
