#!/usr/bin/env bun
// Static checks for the scripts tree. Zero dependencies, Bun only.
//
// v1 rules:
// - tree shape: required `/// name:`, autoload only in classes/, unique claim
// - classic scripts: no import/export/await/async (the engine only suspends
//   from a plain synchronous call stack)
// - `bot.*` calls in bots/: known method, right arity, from a table parsed
//   out of lib/bot.ts itself so the table cannot drift from the stdlib
// - the same scan over every `ts` fence in API-EXAMPLES.md, so an example
//   cannot outlive the API it demonstrates
// - no `bot.*` call inside a native method's callback (`arr.some(…)`, `.map(…)`,
//   `.forEach(…)`, …): the engine suspends the script's own frame, and a
//   callback frame cannot be suspended, so such a call throws
//   `this call cannot be suspended` after the run has started
// - every file parses: the engine parses the shipped text with its own JS
//   parser and a file that does not parse is a bot that cannot start at all
//   (the phone reports it as `INTERNAL · expecting '{'` at file:line:col)
// - every classes/ file defines `function policy(s)`
// - index.json matches the tree (same bytes gen-index would write)

import * as fs from "node:fs";
import * as path from "node:path";
import {
  ROOT,
  buildIndexText,
  collectEntries,
  validateEntries,
} from "./lib.ts";

interface Failure {
  path: string;
  line: number | null;
  message: string;
}

/// Blank comments and strings to spaces (newlines kept), so later scans see
/// code only while every offset still maps to its original line. Handles
/// template `${}` nesting and a regex-vs-division heuristic.
function stripCode(src: string): string {
  const out = src.split("");
  const blank = (i: number): void => {
    if (out[i] !== "\n") out[i] = " ";
  };
  const n = src.length;
  let i = 0;
  // Template bodies vs code: `${` leaves the body for code, and the `}`
  // closing it returns. Each stack frame counts `{}` depth inside one `${}`.
  let inTpl = false;
  const frames: number[] = [];

  // The word (or single char) before `from`, for the regex-vs-division call.
  const prevWord = (from: number): string => {
    let j = from;
    while (j >= 0 && (out[j] === " " || out[j] === "\n" || out[j] === "\t" || out[j] === "\r")) j--;
    const end = j;
    while (j >= 0 && /[\w$]/.test(out[j])) j--;
    return out.slice(j + 1, end + 1);
  };
  const REGEX_AFTER_WORD = new Set([
    "return", "typeof", "void", "delete", "throw", "in", "of",
    "instanceof", "new", "do", "else", "case", "yield", "await",
  ]);

  while (i < n) {
    const c = src[i];
    const d = src[i + 1] ?? "";
    if (inTpl) {
      if (c === "\\") {
        blank(i);
        if (i + 1 < n) blank(i + 1);
        i += 2;
        continue;
      }
      if (c === "`") {
        blank(i);
        i++;
        inTpl = false;
        continue;
      }
      if (c === "$" && d === "{") {
        blank(i);
        blank(i + 1);
        i += 2;
        frames.push(0);
        inTpl = false;
        continue;
      }
      blank(i);
      i++;
      continue;
    }
    if (c === "/" && d === "/") {
      blank(i);
      blank(i + 1);
      i += 2;
      while (i < n && src[i] !== "\n") {
        blank(i);
        i++;
      }
      continue;
    }
    if (c === "/" && d === "*") {
      blank(i);
      blank(i + 1);
      i += 2;
      while (i < n && !(src[i] === "*" && src[i + 1] === "/")) {
        blank(i);
        i++;
      }
      if (i < n) {
        blank(i);
        blank(i + 1);
        i += 2;
      }
      continue;
    }
    if (c === "'" || c === '"') {
      // Leave a marker: even an empty string is one argument, and blanking
      // the contents must not make a call look arg-less to later scans.
      out[i] = "#";
      i++;
      while (i < n && src[i] !== c && src[i] !== "\n") {
        if (src[i] === "\\") {
          blank(i);
          i++;
        }
        blank(i);
        i++;
      }
      if (i < n && src[i] === c) {
        blank(i);
        i++;
      }
      continue;
    }
    if (c === "`") {
      out[i] = "#";
      i++;
      inTpl = true;
      continue;
    }
    if (frames.length > 0 && (c === "{" || c === "}")) {
      const top = frames.length - 1;
      if (c === "{") {
        frames[top]++;
      } else if (frames[top] === 0) {
        frames.pop();
        inTpl = true;
      } else {
        frames[top]--;
      }
      i++;
      continue;
    }
    if (c === "/" && d !== "/" && d !== "*") {
      // Regex literal only where an expression can start; else division.
      const p = prevWord(i - 1);
      if (p === "" || "(,=:[!&|?{};".includes(p) || REGEX_AFTER_WORD.has(p)) {
        blank(i);
        i++;
        let inClass = false;
        while (i < n && (src[i] !== "/" || inClass) && src[i] !== "\n") {
          if (src[i] === "\\") {
            blank(i);
            i++;
          } else if (src[i] === "[") {
            inClass = true;
          } else if (src[i] === "]") {
            inClass = false;
          }
          blank(i);
          i++;
        }
        if (i < n && src[i] === "/") {
          blank(i);
          i++;
          while (i < n && /[gimsuy]/.test(src[i])) {
            blank(i);
            i++;
          }
        }
        continue;
      }
      i++;
      continue;
    }
    i++;
  }
  return out.join("");
}

function lineAt(src: string, index: number): number {
  let line = 1;
  for (let k = 0; k < index; k++) if (src[k] === "\n") line++;
  return line;
}

/// `name(min,max)` per method, parsed from lib/bot.ts signatures so the
/// checker enforces the stdlib as written. `accept`/`turnIn`/`completed`
/// are the chained calls on the object `quest(id)` returns.
function botTable(libSrc: string): Map<string, [number, number]> {
  const table = new Map<string, [number, number]>();
  for (const match of libSrc.matchAll(/^\s*(\w+)\s*\(([^)]*)\)/gm)) {
    const name = match[1];
    if (name === "park") continue;
    const raw = match[2].trim();
    if (raw === "") {
      table.set(name, [0, 0]);
      continue;
    }
    const params = raw.split(",");
    const required = params.filter((p) => {
      const head = p.split(":")[0].trim();
      return head !== "" && !head.endsWith("?") && !p.includes("=");
    }).length;
    if (!table.has(name)) table.set(name, [required, params.length]);
  }
  // `quest` is a callable with statics (`Object.assign(questStep, {...})`), so
  // the parse above cannot see it or its helpers: declare them here.
  if (!table.has("quest")) table.set("quest", [1, 3]);
  for (const [name, bounds] of [
    ["register", [1, 2]],
    ["unregister", [0, 1]],
    ["registered", [0, 0]],
    ["sweep", [0, 0]],
  ] as [string, [number, number]][]) {
    if (!table.has(name)) table.set(name, bounds);
  }
  // The chained calls live on quest()'s return; ensure all are known even
  // if the parse above missed them.
  if (!table.has("accept")) table.set("accept", [0, 0]);
  if (!table.has("turnIn")) table.set("turnIn", [0, 2]);
  if (!table.has("completed")) table.set("completed", [0, 0]);
  table.delete("park");
  return table;
}

/// Argument count of the call whose `(` sits at `open`: top-level commas
/// plus one, zero when empty. Runs on stripped code, so strings and comments
/// cannot fake commas or parens.
function argCount(stripped: string, open: number): { count: number; close: number } {
  let depth = 0;
  let commas = 0;
  let seen = false;
  let i = open;
  for (; i < stripped.length; i++) {
    const c = stripped[i];
    if (c === "(" || c === "[" || c === "{") depth++;
    else if (c === ")" || c === "]" || c === "}") {
      depth--;
      if (depth === 0 && c === ")") break;
    } else if (c === "," && depth === 1) {
      commas++;
      seen = true;
    } else if (depth >= 1 && c !== " " && c !== "\n" && c !== "\t" && c !== "\r") {
      seen = true;
    }
  }
  return { count: seen ? commas + 1 : 0, close: i };
}

function checkBotsCalls(
  where: { path: string; src: string },
  stripped: string,
  table: Map<string, [number, number]>,
  failures: Failure[],
): void {
  const fail = (index: number, message: string): void => {
    failures.push({ path: where.path, line: lineAt(where.src, index), message });
  };
  const checkArity = (
    name: string,
    display: string,
    index: number,
    count: number,
  ): void => {
    const bounds = table.get(name);
    if (!bounds) {
      fail(index, `unknown bot method ${display}`);
      return;
    }
    const [min, max] = bounds;
    if (count < min || count > max) {
      const want = min === max ? `${min}` : `${min}-${max}`;
      fail(index, `${display} takes ${want} arg(s), saw ${count}`);
    }
  };

  // `const q = bot.quest(id)` aliases: the lib itself blesses this shape.
  const aliases = new Set<string>();
  for (const match of stripped.matchAll(/(?<![\w$.])(\w+)\s*=\s*bot\.quest\s*\(/g)) {
    aliases.add(match[1]);
  }

  for (const match of stripped.matchAll(/\bbot\.([A-Za-z_$][\w$]*)\s*\(/g)) {
    const name = match[1];
    const open = match.index + match[0].length - 1;
    const { count, close } = argCount(stripped, open);
    checkArity(name, `bot.${name}`, match.index, count);
    if (name === "quest" && table.has("quest")) {
      const rest = stripped.slice(close + 1);
      const chain = rest.match(/^\s*\.(accept|turnIn|completed)\s*\(/);
      if (chain) {
        const cOpen = close + 1 + chain[0].length - 1;
        const cArgs = argCount(stripped, cOpen);
        checkArity(chain[1], `bot.quest(...).${chain[1]}`, close + 1, cArgs.count);
      }
    }
  }
  // `bot.quest.register(...)` and friends: statics on the quest handle.
  for (const match of stripped.matchAll(
    /(?<![\w$.])bot\.quest\.([A-Za-z_$][\w$]*)\s*\(/g,
  )) {
    const open = match.index + match[0].length - 1;
    const { count } = argCount(stripped, open);
    checkArity(match[1], `bot.quest.${match[1]}`, match.index, count);
  }
  for (const alias of aliases) {
    const re = new RegExp(`\\b${alias}\\.(accept|turnIn|completed)\\s*\\(`, "g");
    for (const match of stripped.matchAll(re)) {
      const open = match.index + match[0].length - 1;
      const { count } = argCount(stripped, open);
      checkArity(match[1], `${alias}.${match[1]}`, match.index, count);
    }
  }
}

/// Native methods that call back into the script from C++-side iteration. A
/// `bot.*` call there cannot suspend: the engine parks the script's own frame,
/// and the frame it would have to resume is an argument to a native method, so
/// the call throws `this call cannot be suspended` mid-run instead of failing
/// at load. Arrays are walked with `for (const x of xs)` in this corpus.
const NATIVE_CALLBACKS =
  /\.\s*(some|every|map|filter|forEach|find|findIndex|findLast|flatMap|reduce|reduceRight|sort|toSorted|reverse)\s*\(/g;

/// Functions whose own body parks. A callback that calls one suspends just as
/// surely as a callback that calls `bot.*` directly, and that is the shape the
/// first version of this rule missed: `pets.some((pet) => owns(pet))`.
function suspendingFunctions(stripped: string): Set<string> {
  const out = new Set<string>();
  const heads =
    /(?<![\w$.])(?:function\s+([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*(?::\s*[^{;]*)?\{|(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:function\b|\())/g;
  for (const match of stripped.matchAll(heads)) {
    const name = match[1] ?? match[2];
    if (!name) continue;
    const brace = stripped.indexOf("{", match.index ?? 0);
    if (brace < 0) continue;
    let depth = 0;
    let end = brace;
    for (let i = brace; i < stripped.length; i++) {
      if (stripped[i] === "{") depth++;
      else if (stripped[i] === "}") {
        depth--;
        if (depth === 0) {
          end = i;
          break;
        }
      }
    }
    if (/\bbot\.[A-Za-z_$][\w$]*\s*\(/.test(stripped.slice(brace, end))) out.add(name);
  }
  return out;
}

function checkNativeCallbacks(
  where: { path: string; src: string },
  stripped: string,
  failures: Failure[],
): void {
  const reported = new Set<number>();
  const parks = suspendingFunctions(stripped);
  const parksRe =
    parks.size === 0
      ? null
      : new RegExp(`(?<![\\w$.])(?:${[...parks].map((name) => name.replace(/\$/g, "\\$")).join("|")})\\s*\\(`, "g");
  for (const match of stripped.matchAll(NATIVE_CALLBACKS)) {
    const open = match.index + match[0].length - 1;
    const { close } = argCount(stripped, open);
    const body = stripped.slice(open, close);
    const calls = [
      ...body.matchAll(/\bbot\.[A-Za-z_$][\w$]*\s*\(/g),
      ...(parksRe ? [...body.matchAll(parksRe)] : []),
    ];
    for (const call of calls) {
      const at = open + (call.index ?? 0);
      if (reported.has(at)) continue;
      reported.add(at);
      failures.push({
        path: where.path,
        line: lineAt(where.src, at),
        message: `bot.* inside a native ${match[1]}() callback cannot be suspended; walk it with a for…of loop`,
      });
    }
  }
}

/// Top-level names a file declares. lib files share one global scope with the
/// entry, so a bot that declares `step` while `lib/bot.ts` does too replaces
/// the API's own helper — a stack overflow at the first call, not a clean
/// failure. Only column-zero declarations count; helpers inside a function
/// cannot collide.
function declaredNames(src: string): Map<string, number> {
  const out = new Map<string, number>();
  for (const match of src.matchAll(
    /^(?:declare\s+)?(?:function|const|let|var)\s+([A-Za-z_$][\w$]*)/gm,
  )) {
    const line = lineAt(src, match.index ?? 0);
    if (!out.has(match[1])) out.set(match[1], line);
  }
  return out;
}

/// Every ```ts block in a markdown doc, with the heading it sits under. The
/// fence indent is stripped so an example nested in a list still parses.
function docFences(src: string): { heading: string; src: string }[] {
  const out: { heading: string; src: string }[] = [];
  const lines = src.split("\n");
  let heading = "";
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const head = line.match(/^##\s+(.+)$/);
    if (head) heading = head[1].trim();
    const open = line.match(/^(\s*)```(\w*)\s*$/);
    if (open) {
      const indent = open[1].length;
      const body: string[] = [];
      i++;
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
        const text = lines[i];
        let lead = 0;
        while (lead < indent && text[lead] === " ") lead++;
        body.push(text.slice(lead));
        i++;
      }
      if (/^(ts|typescript|js)$/.test(open[2])) out.push({ heading, src: body.join("\n") });
    }
    i++;
  }
  return out;
}

function main(): void {
  const failures: Failure[] = [];
  const entries = collectEntries();
  for (const error of validateEntries(entries)) {
    failures.push({ path: "<tree>", line: null, message: error });
  }

  const libEntry = entries.find((entry) => entry.path === "lib/bot.ts");
  const table = libEntry ? botTable(libEntry.src) : new Map();

  // A syntax error is fatal in a way no later rule can be: the run dies at load
  // with `INTERNAL · expecting '{'` and nothing in the file ever runs. Bun's own
  // parser is the cheapest gate that sees it, and it sees the shapes a hand scan
  // does not - `String(id): [...]` as an object key parses as far as a reader
  // is concerned and is not JavaScript.
  const transpiler = new Bun.Transpiler({ loader: "ts" });
  for (const entry of entries) {
    try {
      transpiler.transformSync(entry.src);
    } catch (error) {
      const message = String((error as Error).message).split("\n")[0];
      failures.push({
        path: entry.path,
        line: null,
        message: `does not parse (${message}) - the bot would stop at load`,
      });
    }
  }

  // Every lib file is loaded before the entry and shares its scope.
  const libNames = new Map<string, string>();
  for (const entry of entries) {
    if (entry.kind !== "lib") continue;
    for (const [name] of declaredNames(entry.src)) {
      if (!libNames.has(name)) libNames.set(name, entry.path);
    }
  }

  for (const entry of entries) {
    if (entry.kind === "lib") continue;
    const stripped = stripCode(entry.src);
    for (const match of stripped.matchAll(/\b(import|export|await|async)\b/g)) {
      failures.push({
        path: entry.path,
        line: lineAt(entry.src, match.index),
        message: `\`${match[1]}\` is banned in classic scripts (durable stack only)`,
      });
    }
    for (const [name, line] of declaredNames(stripped)) {
      const owner = libNames.get(name);
      if (owner) {
        failures.push({
          path: entry.path,
          line,
          message: `\`${name}\` is declared by ${owner}; a script replaces the lib global of that name`,
        });
      }
    }
    if (entry.kind === "bots") {
      checkBotsCalls(entry, stripped, table, failures);
      checkNativeCallbacks(entry, stripped, failures);
    }
    if (entry.kind === "classes" && !/function\s+policy\s*\(\s*s\s*\)/.test(stripped)) {
      failures.push({ path: entry.path, line: null, message: "classes/ file defines no policy(s)" });
    }
  }

  const indexPath = path.join(ROOT, "index.json");
  // The example doc is code, not prose: its `ts` fences get the same method and
  // arity scan as a bot, so an example cannot describe a call that is gone.
  const examplesPath = path.join(ROOT, "API-EXAMPLES.md");
  if (fs.existsSync(examplesPath)) {
    const doc = fs.readFileSync(examplesPath, "utf-8");
    for (const block of docFences(doc)) {
      checkBotsCalls(
        { path: `API-EXAMPLES.md (${block.heading})`, src: block.src },
        stripCode(block.src),
        table,
        failures,
      );
    }
  }

  const expected = buildIndexText(entries);
  let actual: string | null = null;
  try {
    actual = fs.readFileSync(indexPath, "utf-8");
  } catch {
    actual = null;
  }
  if (actual !== expected) {
    failures.push({
      path: "index.json",
      line: null,
      message: "drifted from the tree, regenerate with: bun tools/gen-index.ts",
    });
  }

  if (failures.length > 0) {
    for (const failure of failures) {
      const where = failure.line === null ? failure.path : `${failure.path}:${failure.line}`;
      console.error(`${where}: ${failure.message}`);
    }
    process.exit(1);
  }
  const ruled = entries.filter((entry) => entry.kind !== "lib").length;
  console.log(`check ok (${ruled} entries, index.json fresh)`);
}

main();
