# minerva-scripts

Shared AQW automation scripts. Anyone can PR; minerva reviews before merge.

## Read these, in this order

- **`GUIDELINES.md`** — the authoring contract. Read it before writing anything.
- **`API-EXAMPLES.md`** — a worked file per job. Its code blocks are checked.
- **`lib/bot.ts`** — the API. If a call is not there, it does not exist.
- **`MAINTAINERS.md`** — id lookups and engine notes. Needs the engine checkout.

## Layout

The folder is the kind; `index.json` is the version.

```
bots/      durable workflows (missions, plans, quest plans)
classes/   combat rotations (one file per class/build)
lib/       stdlib, evaluated before every entry — never run directly
```

Bots are classic scripts: no `import`, no `export`, no top-level `await`. Every
file under `bots/` and `classes/` starts with `/// name:`, and an optional
`/// desc:`. Nothing else goes in the header.

## Commands

```
bun tools/check.ts        # headers, shape, bot.* names and arity, index freshness
bun tools/gen-index.ts    # regenerate index.json — never hand-edit it
```

Both run on Bun with no dependencies. Commit the regenerated index; CI fails
when it drifts from the tree.
