// Grimoire .gbot interpreter: runs a serialized Grimoire command list on the
// bots engine, so an imported bot stays a file instead of becoming code.
//
// A `.gbot` is a flat list of steps plus an index cursor. This walks it the
// way `Bot.RunCommands` does: one step, the configured delay, `Index++`,
// wrapping at the end. A statement is an inverted guard — when its test fails,
// the step after it is skipped. A jump sets the cursor where Grimoire sets
// `Index`, so the off-by-ones are reproduced rather than tidied.
//
// Every step becomes an ordinary `bot.*` call, which parks this frame until
// the host answers. A step this build cannot map refuses at the index that
// reached it; nothing is skipped silently.
//
//   gbotRun({ Commands: [...], BotDelay: 500, bots: { "sub.gbot": {...} } })
//
// `bots` carries nested files resolved at import, keyed by the name a loading
// step names.

declare function park(v: unknown): unknown;

/** Step handlers return the next cursor, or nothing to advance by one. */
type GbotStep = (
  step: any,
  pc: number,
  labels: Record<string, number>,
) => number | "return" | "stop" | void;

const GBOT_VAR = /\[(?!Class Item)[^)]*\]/;
const GBOT_INDEX = { Up: 0, Down: 1, Goto: 2 };

let gbotVars: Record<string, string> = {};
let gbotInts: Record<string, number> = {};
let gbotDocs: Record<string, any> = {};
let gbotDoc: any = null;
let gbotCount = 0;
let gbotShop = 0;

/** `"Grimoire.Botting.Commands.Map.CmdJoin, Grimoire"` -> `"CmdJoin"`. */
function gbotType(step: any): string {
  const raw = String((step && step["$type"]) || (step && step.type) || "");
  const bare = raw.indexOf(",") >= 0 ? raw.substring(0, raw.indexOf(",")) : raw;
  return bare.substring(bare.lastIndexOf(".") + 1).trim();
}

/** Grimoire's `Value()`: a string carrying `[name]` is replaced whole. */
function gbotValue(raw: any, missing: string): string {
  if (raw === null || raw === undefined) return missing;
  const text = String(raw);
  if (!GBOT_VAR.test(text)) return text;
  const key = text.replace(/[\[\]']+/g, "");
  const hit = gbotVars[key];
  return hit === undefined ? missing : hit;
}

function gbotNumber(raw: any, missing: number): number {
  const value = Number(gbotValue(raw, String(missing)));
  return isFinite(value) ? value : missing;
}

function gbotMe(): any {
  return bot.me();
}

/** Newtonsoft writes every list as `{"$type": …, "$values": [...]}`. */
function gbotList(raw: any): any[] {
  if (Array.isArray(raw)) return raw;
  const values = raw && raw["$values"];
  return Array.isArray(values) ? values : [];
}

function gbotQuest(id: number): any {
  return bot.quest(id);
}

/**
 * What the quest is still short of, as one readable line. `wants()` is the
 * client's own turn-in gate - the same list that refuses the hand-in - so a stop
 * can name the item instead of saying "not ready" and leaving the player to guess
 * which of five counters is the one.
 */
function gbotShortfall(id: number): string {
  const short = gbotQuest(id).wants();
  if (!short || short.length === 0) return "";
  let text = "";
  for (const req of short) {
    text += (text === "" ? "" : ", ") + req.name + " " + req.have + "/" + req.need;
  }
  return text;
}

/// Grimoire's accept does not read the answer. `Player.AcceptQuest` sends the
/// packet and the engine moves on, so a quest that will not take - the five
/// permanent items are missing, the action lock is closed, it was already done -
/// costs a log line and no more, and the statements after it decide what to
/// farm. Failing the run here broke every bot of the "try it, farm what is
/// short, loop back" shape at its first step. The refusal is now one notify that
/// names what the quest is short of.
function gbotAccept(id: number): void {
  try {
    gbotQuest(id).accept();
  } catch (error: any) {
    const short = gbotShortfall(id);
    const why = error && error.message ? error.message : String(error);
    bot.notify(
      "quest " + id + " did not accept: " + why + (short === "" ? "" : " (short: " + short + ")")
    );
  }
}

function gbotLocate(name: string): any {
  return bot.locate(name);
}

function gbotItem(name: string): any {
  return bot.itemState(name);
}

/** Temp inventory is its own list: a click grants under its own id. */
function gbotTemp(name: string): any {
  return bot.tempState(name);
}

/** The floor: a drop still on the stack, or the bag once it is claimed. */
function gbotDrop(name: string): any {
  return bot.dropState(name);
}

/**
 * Monsters where the bot stands, counted the way Grimoire counts them:
 * `World.MonstersInCell(Player.Cell)`, never the room at large. `alive` narrows
 * it to the awake ones, which is what its "visible" variant asks.
 */
function gbotCellMonsters(alive: boolean): number {
  const cell = bot.me().cell;
  const here = (bot.locate("*").cells || []).find((entry: any) => entry.cell === cell);
  if (!here) return 0;
  return alive ? here.alive : here.count;
}

/** Quest id from any shape a step carries: `Value1` on a statement, or the
 *  `QuestID` / `Quest` a command carries. */
function gbotQuestId(step: any): number {
  if (step.QuestID !== undefined && step.QuestID !== null) return gbotNumber(step.QuestID, 0);
  if (gbotValue(step.Value1, "") !== "") return gbotNumber(step.Value1, 0);
  const quest = step.Quest;
  if (quest && typeof quest === "object") {
    const id = quest.QuestID !== undefined ? quest.QuestID
      : quest.Id !== undefined ? quest.Id
      : quest.ID;
    return gbotNumber(id, 0);
  }
  return quest === undefined || quest === null ? 0 : gbotNumber(quest, 0);
}

/** `safiria-1e99` is Grimoire's "any room": the base map is what joins. */
function gbotMap(name: string): string {
  return name.replace(/-1e99$/i, "").replace(/-100000$/, "");
}

/**
 * `Wait` and `Blank` are not map cells. Grimoire's `Player.MoveToCell` and its
 * `CmdCellIs`/`CmdCellIsNot` both read them as `Enter`.
 */
function gbotCell(name: string): string {
  return name === "Wait" || name === "Blank" ? "Enter" : name;
}

function gbotInt(key: string): number {
  const hit = gbotInts[key];
  return hit === undefined ? gbotNumber(key, 0) : hit;
}

/** A failed guard skips one step: the cursor moves two. */
function gbotGuard(pass: boolean, pc: number): number {
  return pass ? pc + 1 : pc + 2;
}

/** Grimoire's `*` means "any amount": one. A named count must be met. */
function gbotHolds(state: any, raw: any): boolean {
  const need = gbotValue(raw, "*") === "*" ? 1 : gbotNumber(raw, 1);
  return state.presence === "present" && state.qty >= need;
}

/** Health or mana as a percentage of its pool; an unreadable pool reads 0. */
function gbotPoolPercent(value: number, max: number): number {
  return max > 0 ? (value / max) * 100 : 0;
}

/**
 * Grimoire's HP/MP gate before a press. `CmdUseSkill` compares both values as
 * written, so 100/100 always passes; `CmdUseSkill2` reads 100 as "no cap on
 * this pool" and presses ungated when neither is set.
 */
function gbotSkillAllowed(step: any, compareBoth: boolean): boolean {
  const hp = gbotNumber(step.SafeHp, 100);
  const mp = gbotNumber(step.SafeMp, 100);
  const me = gbotMe();
  const hpPct = gbotPoolPercent(me.hp, me.maxHp);
  const mpPct = gbotPoolPercent(me.mp, me.maxMp);
  if (compareBoth) return hpPct <= hp && mpPct <= mp;
  const onHp = hp !== 100;
  const onMp = mp !== 100;
  if (!onHp && !onMp) return true;
  return onHp ? hpPct <= hp : mpPct <= mp;
}

/** Longest a `Wait` press keeps retrying a skill the client is not ready for. */
const GBOT_CAST_WAIT_MS = 15000;

/** `MoveOutOfCombat`: ten tries half a second apart, like Grimoire's own. */
const GBOT_LEAVE_COMBAT_TRIES = 10;
const GBOT_LEAVE_COMBAT_WAIT = 500;

/** Ceiling for the policy lists, so a document cannot turn one step into a
 *  hundred reads. */
const GBOT_PICKUP_NAMES = 12;
const GBOT_NOTIFY_NAMES = 8;
const GBOT_ITEM_NAMES = 24;

/** How often a provoked cell may be taunted again. Grimoire spams from a
 *  background task; a step loop gets one pass per step, no more often. */
const GBOT_AGGRO_GAP = 1500;

/** The gap Grimoire leaves between two bank transfers. */
const GBOT_BANK_GAP = 70;

/** How long a short hunt stands in a cell before the rotation steps on. The
 *  fork's own figure: `WaitUntil(available, interval: 50)` with `WaitUntil`'s
 *  default fifteen iterations, so 750 ms per cell. */
const GBOT_HUNT_POLL = 50;
const GBOT_HUNT_TRIES = 15;

/** Its one item that is never banked on stop. */
const GBOT_TREASURE_POTION = "Treasure Potion";

/**
 * One press, by 1-based slot. With `Wait`, the cooldown is waited out the way
 * Grimoire does — it sleeps `SkillAvailable` — by retrying the press instead,
 * so a gate that opens later is caught too. A slot the bar does not carry is
 * no press at all, which is what the client does with Grimoire's own call.
 */
function gbotPressSkill(index: number, wait: boolean): void {
  const slot = String(index + 1);
  const deadline = Date.now() + GBOT_CAST_WAIT_MS;
  while (true) {
    let reply: any = null;
    try {
      reply = bot.castSkill(slot);
    } catch (_) {
      return;
    }
    if (!wait || (reply && reply.sent === true)) return;
    if (!reply || reply.reason !== "not ready") return;
    if (Date.now() >= deadline) return;
    gbotPause(200);
  }
}

function gbotPause(ms: number): void {
  if (ms > 0) park({ op: "wait", ms });
}

function gbotRefusal(step: any, pc: number, why?: string): Error {
  const name = gbotType(step) || "unknown";
  return new Error(
    "gbot step " + pc + " " + name + ": " + (why || "not supported by this build"),
  );
}

/**
 * Text of a file that carries no action at all — labels, blanks and jumps
 * only. Authors publish these as placeholders ("moved to another community"),
 * and running one looks exactly like a broken bot, so the file says its mind
 * instead.
 */
function gbotNotice(steps: any[]): string | null {
  const acts = steps.some((step) => {
    const name = gbotType(step);
    return name.indexOf("CmdBlank") !== 0 && name !== "CmdLabel" && name !== "CmdGotoLabel";
  });
  if (acts) return null;
  // Decorative bars are common in these placeholders; the message is the
  // longest line that actually carries letters.
  let best = "";
  for (const step of steps) {
    if (gbotType(step).indexOf("CmdBlank") !== 0) continue;
    const text = String(step.Text || "").replace(/\[\d+,\d+,\d+\]/g, "").trim();
    if (!/[A-Za-z]/.test(text) || text === "(Write Text Here)") continue;
    if (text.length > best.length) best = text;
  }
  return best || "the file has no commands";
}

function gbotLabels(steps: any[]): Record<string, number> {
  const labels: Record<string, number> = {};
  for (let i = 0; i < steps.length; i++) {
    if (gbotType(steps[i]) !== "CmdLabel") continue;
    const name = gbotValue(steps[i].Name, "").toLowerCase();
    if (name && labels[name] === undefined) labels[name] = i;
  }
  return labels;
}

// ------------------------------------------------------------ policies

/**
 * What a document's `Configuration` asks of the runtime between its steps.
 *
 * Grimoire runs these on every loop iteration rather than as commands, so a bot
 * authored with `RestIfHp` rests even though no step is a rest command. An
 * interpreter that only ran steps would stand still and die there, which reads
 * as a broken engine rather than as a missing setting.
 *
 * Only settings a document can carry and a run can honour are read. Client
 * policy (`WalkSpeed`, `ProvokeMonsters`), login policy and anything that
 * rewrites the client stay refused: they are not bot actions.
 */
interface GbotPolicy {
  restIfHp: boolean;
  restHp: number;
  restIfMp: boolean;
  restMp: number;
  exitCombatBeforeRest: boolean;
  exitCombatBeforeQuest: boolean;
  pickupAll: boolean;
  pickupOn: boolean;
  pickupNames: string[];
  dropDelay: number;
  notifyDrops: string[];
  items: string[];
}

let gbotPolicyRef: GbotPolicy | null = null;

/** A name list, from strings or from item objects: the writer is not consistent
 *  between Grimoire versions, and both carry a name. */
function gbotNames(raw: any): string[] {
  const out: string[] = [];
  for (const entry of gbotList(raw)) {
    const name = typeof entry === "string" ? entry : entry && entry.Name;
    const text = name === null || name === undefined ? "" : String(name).trim();
    if (text !== "") out.push(text);
  }
  return out;
}

function gbotPolicy(doc: any): GbotPolicy {
  return {
    restIfHp: doc.RestIfHp === true,
    restHp: gbotNumber(doc.RestHp, 0),
    restIfMp: doc.RestIfMp === true,
    restMp: gbotNumber(doc.RestMp, 0),
    exitCombatBeforeRest: doc.ExitCombatBeforeRest === true,
    exitCombatBeforeQuest: doc.ExitCombatBeforeQuest === true,
    pickupAll: doc.EnablePickupAll === true,
    pickupOn: doc.EnablePickup === true,
    pickupNames: gbotNames(doc.Drops),
    dropDelay: Math.max(0, gbotNumber(doc.DropDelay, 0)),
    notifyDrops: gbotNames(doc.NotifyUponDrop),
    items: gbotNames(doc.Items),
  };
}

/** Grimoire's pool check: at or below the configured percentage. An unreadable
 *  pool is not a reason to rest — its own division reads NaN, which is false. */
function gbotBelow(limit: number, health: boolean): boolean {
  const me = gbotMe();
  const value = health ? me.hp : me.mp;
  const max = health ? me.maxHp : me.maxMp;
  if (!(max > 0)) return false;
  return gbotPoolPercent(value, max) <= limit;
}

/**
 * Out of combat the way `BotUtilities.MoveOutOfCombat` does it: a move in the
 * current cell, then waiting for the state to clear, capped at its own ten
 * tries. There is no cancel-target op, so this is the nudge it also sends
 * first rather than the cancel it only sends when the bot stops.
 */
function gbotLeaveCombat(): void {
  for (let attempt = 0; attempt < GBOT_LEAVE_COMBAT_TRIES; attempt++) {
    const me = gbotMe();
    if (me.inCombat !== true) return;
    bot.cell(String(me.cell));
    gbotPause(GBOT_LEAVE_COMBAT_WAIT);
  }
}

/** The two rest checks, run before every step, in Grimoire's order. */
function gbotRestCheck(policy: GbotPolicy): void {
  if (policy.restIfHp && gbotBelow(policy.restHp, true)) gbotRest(policy);
  if (policy.restIfMp && gbotBelow(policy.restMp, false)) gbotRest(policy);
}

function gbotRest(policy: GbotPolicy): void {
  if (policy.exitCombatBeforeRest) gbotLeaveCombat();
  // The client's own loop fills both pools, so `until_full` is close to
  // Grimoire's "wait for this pool to reach its maximum".
  bot.rest(true);
}

/**
 * Grimoire picks drops from its drop event, not from a command: everything
 * when `EnablePickupAll`, otherwise only the names the document lists and only
 * while `EnablePickup` is on (`Bot.cs:188-198` gates the name branch on it, so a
 * leftover `Drops` list with pickup switched off picks nothing up). Its
 * `EnablePickupAcTagged` needs the client's AC tag, which is not a read here,
 * so it stays inert rather than picking up the wrong things.
 */
function gbotPickup(policy: GbotPolicy): void {
  if (policy.pickupAll) {
    gbotPause(policy.dropDelay);
    bot.pickupNow("*");
    return;
  }
  if (!policy.pickupOn) return;
  let left = GBOT_PICKUP_NAMES;
  for (const name of policy.pickupNames) {
    if (left-- <= 0) break;
    if (gbotDrop(name).presence !== "present") continue;
    gbotPause(policy.dropDelay);
    bot.pickupNow(name);
  }
}

/** `NotifyUponDrop` is a desktop beep; here it is the banner `CmdBeep` maps to,
 *  naming the drop it fired for. */
function gbotNotifyDrops(policy: GbotPolicy): void {
  let left = GBOT_NOTIFY_NAMES;
  for (const name of policy.notifyDrops) {
    if (left-- <= 0) break;
    if (gbotDrop(name).presence !== "present") continue;
    bot.notify("Dropped " + name);
  }
}

/**
 * The fine whitelist as a mission pickup scope. Grimoire takes a whitelisted
 * drop from its drop *event*, the moment it lands; a step here first runs to
 * its own end, so the same names have to ride the mission and be claimed after
 * each of its fights. `EnablePickupAll` names nothing, so it adds nothing: the
 * sweep that follows the step drains the rest.
 */
function gbotPickupScope(): string[] | undefined {
  const policy = gbotPolicyRef;
  if (policy === null || !policy.pickupOn || policy.pickupAll) return undefined;
  return policy.pickupNames.length > 0 ? policy.pickupNames : undefined;
}

/** The drop hook: notify, then pick up, exactly where Grimoire's event does. */
function gbotDropsAfter(): void {
  const policy = gbotPolicyRef;
  if (policy === null) return;
  gbotNotifyDrops(policy);
  gbotPickup(policy);
}

/** `ExitCombatBeforeQuest`: both turn-in commands leave combat first. */
function gbotBeforeTurnIn(): void {
  const policy = gbotPolicyRef;
  if (policy !== null && policy.exitCombatBeforeQuest) gbotLeaveCombat();
}

/** Back into the bank on an explicit stop, the way `OnCancel` does it. */
function gbotOnStop(): void {
  const policy = gbotPolicyRef;
  if (policy !== null) gbotBankItems(policy);
}

// ------------------------------------------------------------- packets

let gbotProvoke = false;
let gbotAggroAt = 0;

/**
 * Grimoire's frame text with its own placeholders filled. Only the two that a
 * step can answer are replaced: `{GETMAP}` and `PLAYERNAME` come from the
 * avatar, where `{ROOM_ID}` and `{ROOM_NUMBER}` live on the client's socket and
 * have no read here — a frame carrying them is refused rather than posted with
 * a placeholder inside it, which the server would read as a room name.
 */
function gbotFrame(raw: string): string {
  const text = String(raw || "").trim();
  if (text === "") return "";
  if (text.indexOf("{ROOM_ID}") >= 0 || text.indexOf("{ROOM_NUMBER}") >= 0) return "";
  const me = gbotMe();
  let frame = text
    .replace(/\{GETMAP\}/g, String(me.map || ""))
    .replace(/PLAYERNAME/g, String(me.name || ""));
  // Grimoire's own two tidy-ups: runs of dashes collapse, and a `1e<N>` room
  // becomes a random instance number.
  while (frame.indexOf("--") >= 0) frame = frame.replace(/-{1,}/g, "-");
  frame = frame.replace(/(1e)[0-9]+/gi, () => String(1001 + Math.floor(Math.random() * 98998)));
  return frame;
}

/**
 * The frame verbs whose effect an op already owns. Those are run as the op, so
 * the client's own gating applies and no bytes are posted on its behalf; every
 * other allowlisted verb is sent as written.
 *
 * Only the three whose argument slots are certain are here. `buyItem` carries
 * `[item, shop, shopItem, qty?]` followed by the room number, so the frame
 * cannot say whether its fourth slot is a quantity or a room — it goes out as
 * written instead of being guessed at.
 */
function gbotFrameAsOp(frame: string): boolean {
  const parts = frame.split("%");
  const verb = parts[3] || "";
  const num = (index: number): number => {
    const value = Number(parts[index]);
    return isFinite(value) && value > 0 ? value : 0;
  };
  if (verb === "getMapItem") {
    const id = num(4);
    if (id > 0) {
      bot.mapItem(id);
      return true;
    }
    return false;
  }
  if (verb === "moveToCell") {
    const cell = parts[5] || "";
    if (cell === "") return false;
    bot.cell(cell, parts[6] || undefined);
    return true;
  }
  if (verb === "equipItem") {
    const id = num(4);
    if (id > 0) {
      bot.equip(id);
      return true;
    }
    return false;
  }
  return false;
}

/**
 * `CmdPacket` / `CmdPacket2`: one frame, translated when an op owns its effect
 * and posted as written otherwise. The engine checks the verb and the run's
 * consent, so a refused verb names itself in the refusal.
 */
function gbotPacket(step: any, pc: number, delay: number, garDelay: number): void {
  if (step.Client === true) {
    throw gbotRefusal(step, pc, "client-side frames stay refused");
  }
  const frame = gbotFrame(gbotValue(step.Packet, ""));
  if (frame === "") {
    throw gbotRefusal(step, pc, "the step carries no usable frame");
  }
  if (!gbotFrameAsOp(frame)) {
    bot.sendPacket(frame);
  }
  // `CmdPacket` gives a `gar` frame a short beat and every other frame two
  // seconds; `CmdPacket2` has no rule of its own and keeps its `Delay`.
  gbotPause(garDelay > 0 && frame.indexOf("%xt%zm%gar%") >= 0 ? garDelay : delay);
}

/**
 * The provoke toggle, as a step loop can honour it: one aggro pass per step,
 * no more often than `GBOT_AGGRO_GAP`, through the client's own
 * `World.aggroAllMon`. The client builds and sends the frame; no packet here.
 */
function gbotProvokeCheck(): void {
  if (!gbotProvoke) return;
  const now = Date.now();
  if (now - gbotAggroAt < GBOT_AGGRO_GAP) return;
  gbotAggroAt = now;
  bot.aggro();
}

/** `UnbankOnStart`: the bot's item list, out of the bank when the bag lacks it. */
function gbotUnbankItems(policy: GbotPolicy): void {
  for (const name of policy.items.slice(0, GBOT_ITEM_NAMES)) {
    const state = gbotItem(name);
    if (state.presence === "present" || state.banked !== "present") continue;
    bot.bankWithdraw(name);
    gbotPause(GBOT_BANK_GAP);
  }
}

/**
 * `BankOnStop`: the item list goes back into the bank. Grimoire walks the bag,
 * skipping what is equipped, its `Class` category and the treasure potion; a
 * category is not a read here, so the equipped check and that potion are the
 * parts of it a step can honour.
 */
function gbotBankItems(policy: GbotPolicy): void {
  for (const name of policy.items.slice(0, GBOT_ITEM_NAMES)) {
    if (name === GBOT_TREASURE_POTION) continue;
    const state = gbotItem(name);
    if (state.presence !== "present" || state.equipped === true) continue;
    bot.bankDeposit(name);
    gbotPause(GBOT_BANK_GAP);
  }
}

// ---------------------------------------------------------- short hunt

/**
 * What a `CmdShortHunt` waits on, the way the fork reads it: a comma list of
 * item names with a comma list of counts, every pair met at once
 * (`CmdShortHunt.cs` splits `ItemName` and `Quantity` the same way), or — when
 * the step names no item — the quest whose turn-in gate ends the hunt.
 */
interface GbotHunt {
  names: string[];
  counts: number[];
  temp: boolean;
  quest: number;
}

function gbotHunt(step: any): GbotHunt {
  // The fork reads `QuestId` first and takes that branch whenever it parses,
  // item list or not, so a step carrying both ends on the quest's gate.
  const quest = gbotNumber(step.QuestId, 0);
  const names: string[] = [];
  const counts: number[] = [];
  if (quest <= 0) {
    const raw = gbotValue(step.Quantity, "").split(",");
    let at = 0;
    for (const entry of gbotValue(step.ItemName, "").split(",")) {
      const name = entry.trim();
      at++;
      if (name === "") continue;
      if (names.length >= GBOT_ITEM_NAMES) break;
      names.push(name);
      counts.push(Math.max(1, gbotNumber(raw[at - 1], 1)));
    }
  }
  const temp = step.ItemType === 1 || step.ItemType === "TempItems";
  return {
    names,
    counts,
    temp,
    quest,
  };
}

/** Every named item at its own count, or the quest can be handed in — the
 *  fork's two ends, whichever the step named. `CmdKillFor` already waits the
 *  same item floor, so the count, not the presence, is what ends a hunt. */
function gbotHuntDone(hunt: GbotHunt): boolean {
  if (hunt.names.length === 0) {
    return hunt.quest > 0 && gbotQuest(hunt.quest).ready() === true;
  }
  for (let i = 0; i < hunt.names.length; i++) {
    const state = hunt.temp ? gbotTemp(hunt.names[i]) : gbotItem(hunt.names[i]);
    if (!gbotHolds(state, String(hunt.counts[i]))) return false;
  }
  return true;
}

/**
 * The fork's monitor question — `World.IsMonsterAvailable(Monster)` — read
 * where its monitor reads it: the awake monsters in the cell the avatar stands
 * in, never the room at large. `"*"` is any monster, which is how the corpus
 * writes a hunt for drops.
 */
function gbotHuntHere(monster: string): boolean {
  if (monster === "*") return gbotCellMonsters(true) > 0;
  const cell = String(gbotMe().cell || "");
  const here = (gbotLocate(monster).cells || []).find((entry: any) => entry.cell === cell);
  return here !== undefined && here.alive > 0;
}

/**
 * Grimlite-Li's `CmdShortHunt` (`Grimoire/Botting/Commands/Combat/CmdShortHunt.cs`,
 * a command of that fork and not one of GrimliteRev's 162): `CmdKillFor` that
 * holds its own cells. The fork fights in one task and walks a `Cell`/`Pad`
 * list in another, so a monster that spawns in the next cell is met instead of
 * waited out where the bot happens to stand.
 *
 * This interpreter runs one step at a time and cannot hold two tasks, so the
 * same shape is one loop: stand in the cell the rotation names, wait there out
 * the fork's own 750 ms for the monster to be awake, kill it, and step to the
 * next cell. An empty cell is a beat in the rotation, not a stop. The floor is
 * `CmdKillFor`'s — the held count, read off the bag or the temp list — and the
 * hunt ends on it, not on a kill count.
 *
 * `KillPriority` and `AntiCounter` ride the fork's kill; this build's `kill`
 * takes blockers by name and has no counter reading, so a step that carries
 * them hunts without them, the same way the `CmdKillFor` adapter does.
 */
function gbotShortHunt(step: any, pc: number): void {
  const hunt = gbotHunt(step);
  if (hunt.names.length === 0 && hunt.quest <= 0) {
    throw gbotRefusal(step, pc, "short hunt names no item and no quest");
  }
  if (gbotHuntDone(hunt)) return;

  const cells: string[] = [];
  for (const entry of gbotValue(step.Cell, "").split(",")) {
    const cell = gbotCell(entry.trim());
    if (cell !== "" && cells.indexOf(cell) < 0) cells.push(cell);
  }
  if (cells.length === 0) throw gbotRefusal(step, pc, "short hunt needs a cell");
  const pads: string[] = [];
  for (const entry of gbotValue(step.Pad, "").split(",")) pads.push(entry.trim());
  const padAt = (i: number): string => pads[i] || pads[0] || "Spawn";

  const monster = gbotValue(step.Monster, "*").trim() || "*";
  const delay = Math.max(0, gbotNumber(step.DelayAfterKill, 50));
  const map = gbotMap(gbotValue(step.Map, ""));
  // The fought drop is the hunt's own: Grimoire's kill-for has it in scope,
  // and the `CmdKillFor` adapter here gets it from `farm`. A wave is one
  // `kill`, so the names ride the mission's pickup instead — a floor claim,
  // resolved from the drop that names it, which is what a never-held item
  // needs. A temp item never lies on the floor, so it adds nothing there.
  const pickup = hunt.temp
    ? gbotPickupScope()
    : (gbotPickupScope() || []).concat(hunt.names);
  // `BlankFirst` is the fork's own join help — leave combat before the join,
  // the retreat this build already owns. An empty `Map` is "hunt where you
  // stand", the same as the fork's `Map` check before its join.
  if (step.BlankFirst === true) gbotLeaveCombat();
  if (map !== "") bot.travel(map, cells[0], padAt(0));
  // The fork's quest branch takes the quest before it fights and ends on the
  // turn-in gate instead of on a count.
  if (hunt.quest > 0) {
    const taken = gbotQuest(hunt.quest);
    if (taken.active() !== true) taken.accept();
  }

  let at = 0;
  while (!gbotHuntDone(hunt)) {
    if (String(gbotMe().cell || "").toLowerCase() !== cells[at].toLowerCase()) {
      bot.cell(cells[at], padAt(at));
    }
    // The fork's monitor patience, per cell: poll for a spawn, and let the
    // rotation step on when the cell stays empty rather than holding the bot
    // there for the whole hunt.
    let here = gbotHuntHere(monster);
    let pat = 0;
    while (!here && pat < GBOT_HUNT_TRIES) {
      gbotPause(GBOT_HUNT_POLL);
      pat += 1;
      here = gbotHuntHere(monster);
    }
    if (here) {
      bot.kill({ monster, count: 1, map, pickup });
      gbotDropsAfter();
      gbotPause(delay);
    }
    at = at + 1 >= cells.length ? 0 : at + 1;
  }
}

// -------------------------------------------------------------- steps

const GBOT_STEPS: Record<string, GbotStep> = {
  CmdBlank: () => {},
  CmdBlank2: () => {},
  CmdBlank3: () => {},

  CmdKill: (step) => {
    bot.kill({
      monster: gbotValue(step.Monster, "*"),
      count: 1,
      pickup: gbotPickupScope(),
    });
    gbotDropsAfter();
  },
  CmdAttack: (step) => {
    bot.attack({ monster: gbotValue(step.Monster, "*"), pickup: gbotPickupScope() });
    gbotDropsAfter();
  },
  CmdKillFor: (step) => {
    const temp = step.ItemType === 1 || step.ItemType === "TempItems";
    bot.farm({
      monster: gbotValue(step.Monster, "*"),
      itemName: gbotValue(step.ItemName, ""),
      qty: gbotNumber(step.Quantity, 1),
      source: temp ? "temp" : "inventory",
      pickup: gbotPickupScope(),
    });
    gbotDropsAfter();
  },
  CmdShortHunt: (step, pc) => {
    gbotShortHunt(step, pc);
  },
  // The class file owns the rotation, so the skill-set label has nothing to
  // select here.
  CmdSkillSet: () => {},
  // A cosmetic label for Grimoire's own bot list; no game effect.
  CmdChange: () => {},

  CmdJoin: (step) => {
    bot.travel(
      gbotMap(gbotValue(step.Map, "")),
      gbotCell(gbotValue(step.Cell, "Enter")),
      gbotValue(step.Pad, "Spawn"),
    );
  },
  CmdJoin2: (step) => {
    const map = gbotMap(gbotValue(step.Map, ""));
    const room = gbotValue(step.Room, "");
    // `1e99` is Grimoire's "any room"; a named room rides on the map name,
    // which the engine's own travel already understands.
    const target = room && room !== "1e99" ? map + "-" + room : map;
    bot.travel(target, gbotCell(gbotValue(step.Cell, "Enter")), gbotValue(step.Pad, "Spawn"));
  },
  CmdMoveToCell: (step) => {
    // A jump to `Wait` or `Blank` parks the avatar on the map's blank area,
    // where no arrival ever comes; Grimoire sends both as `Enter`.
    const frame = gbotCell(gbotValue(step.Cell, ""));
    if (frame === "") return;
    bot.cell(frame, gbotValue(step.Pad, "Spawn"));
  },
  // Grimoire's `CmdWalk`: a point inside the cell the avatar stands in, or a
  // random one when `Type` reads `"Random"` (the reference's own 150..700 by
  // 320..450 box, kept as written). The engine's walk plans the route round
  // the cell's props and keeps ticking, so the step waits for arrival rather
  // than for the reference's fixed 3 s guess — and a leg the client refuses
  // (an aura, or PvP's move rate) is retried instead of being lost.
  CmdWalk: (step) => {
    const random = gbotValue(step.Type, "") === "Random";
    const x = random
      ? 150 + Math.floor(Math.random() * (700 - 150))
      : gbotNumber(step.X, 0);
    const y = random
      ? 320 + Math.floor(Math.random() * (450 - 320))
      : gbotNumber(step.Y, 0);
    bot.walk(x, y);
  },
  // Grimoire has no Yulgar class in the reference sources; the collection
  // writes it as the map's own name, and the engine's travel already joins
  // and lands on `Enter`/`Spawn`.
  CmdYulgar: () => {
    bot.travel("yulgar", "Enter", "Spawn");
  },

  // A bar press. Grimoire's `Index` is 0-based into the bar, the potion at 5;
  // the movie takes 1-based slots.
  CmdUseSkill: (step) => {
    if (!gbotSkillAllowed(step, true)) return;
    gbotPressSkill(gbotNumber(step.Index, 0), step.Wait === true);
  },
  CmdUseSkill2: (step) => {
    if (!gbotSkillAllowed(step, false)) return;
    gbotPressSkill(gbotNumber(step.Index, 0), step.Wait === true);
  },
  CmdRest: (step) => {
    bot.rest(step.Full === true);
  },

  // Grimoire logs a refused accept and moves on; here the refusal is what the
  // dialog shows, so it carries the requirement list with it.
  CmdAcceptQuest: (step) => {
    gbotAccept(gbotQuestId(step));
  },
  CmdAcceptQuest2: (step) => {
    gbotAccept(gbotQuestId(step));
  },
  // Grimoire checks `CanComplete` first and, when the client says no, logs a
  // line and moves to the next step — the run does not end there. `ready()`
  // is that same client gate (`canTurnInQuest`).
  CmdCompleteQuest: (step) => {
    const id = gbotQuestId(step);
    if (gbotQuest(id).ready() !== true) {
      const short = gbotShortfall(id);
      bot.notify("quest " + id + " is not ready to turn in" + (short === "" ? "" : " (short: " + short + ")"));
      return;
    }
    gbotBeforeTurnIn();
    gbotQuest(id).turnIn();
  },
  CmdCompleteQuest2: (step) => {
    const id = gbotQuestId(step);
    if (gbotQuest(id).ready() !== true) {
      const short = gbotShortfall(id);
      bot.notify("quest " + id + " is not ready to turn in" + (short === "" ? "" : " (short: " + short + ")"));
      return;
    }
    gbotBeforeTurnIn();
    // Grimoire passes the reward as `null` when the field is blank, which is the
    // client's "no choice" - not row zero. An empty string here used to turn
    // every such hand-in into a row-0 pick.
    const raw = step.ItemID;
    const choice =
      raw === undefined || raw === null || String(raw).trim() === ""
        ? -1
        : gbotNumber(raw, -1);
    gbotQuest(id).turnIn(choice);
  },
  CmdQuestlist: (step) => {
    const id = gbotQuestId(step);
    const mode = gbotNumber(step.state, 0);
    if (mode === 2) {
      // Clear: the list, not the game.
      bot.quest.unregister();
      return;
    }
    if (id <= 0) return;
    if (mode === 0) bot.quest.register(id);
    else bot.quest.unregister(id);
  },

  CmdBuy: (step) => {
    gbotShop = gbotNumber(step.ShopId, 0);
    gbotLeaveCombat();
    bot.buyItemState(gbotShop, gbotValue(step.ItemName, ""), 1);
  },
  CmdBuy2: (step) => {
    gbotShop = gbotNumber(step.ShopId, 0);
    gbotLeaveCombat();
    bot.buyItemState(gbotShop, gbotValue(step.ItemName, ""), 1);
  },
  // The fast forms act on the open shop; `CmdLoad` records which one.
  CmdBuyFast: (step, pc) => {
    if (gbotShop <= 0) throw gbotRefusal(step, pc, "no shop loaded before this step");
    gbotLeaveCombat();
    bot.buyItemState(gbotShop, gbotValue(step.ItemName, ""), 1);
  },
  CmdBuyByID: (step) => {
    gbotShop = gbotNumber(step.ShopID, 0);
    gbotLeaveCombat();
    bot.buyItemState(gbotShop, gbotNumber(step.ItemID, 0), 1);
  },
  CmdBuyFastByID: (step) => {
    const shop = gbotNumber(step.ShopID, gbotShop);
    if (shop > 0) gbotShop = shop;
    gbotLeaveCombat();
    bot.buyItemState(shop, gbotNumber(step.ItemID, 0), 1);
  },
  // Grimoire's own step sells one unit, by name. `Qty` is this build's
  // addition, so a stack — a refund armor, a bag of junk — leaves in one step
  // instead of one step per unit; a step without it stays Grimoire's one.
  CmdSell: (step) => {
    const qty = gbotNumber(step.Qty, 1);
    gbotLeaveCombat();
    bot.sellItemState(gbotValue(step.ItemName, ""), qty > 0 ? qty : 1);
  },
  // The reference leaves combat before an equip the client gates, but only
  // when the step asks for it (`Safe`); a buy and a sell do it regardless,
  // inside the shop call itself.
  CmdEquip: (step) => {
    if (step.Safe === true) gbotLeaveCombat();
    bot.equip(gbotValue(step.ItemName, ""));
  },
  // One map click. There is no ack to wait for — Grimoire's step does not
  // wait either; the statements after it are what watch for the grant.
  CmdMapItem: (step) => {
    const id = gbotNumber(step.ItemId, 0);
    if (id > 0) bot.mapItem(id);
  },
  // The same click, with Grimoire's own 1.5 s beat after it, which its
  // second form adds because a following statement reads state the grant
  // changes.
  CmdMapItem2: (step) => {
    const id = gbotNumber(gbotValue(step.ItemId, ""), 0);
    if (id > 0) bot.mapItem(id);
    gbotPause(1500);
  },
  // A bank move names one item; the movie resolves it and the client's own
  // gates decide, so a refused move is a step that did nothing, not a stop.
  CmdBankTransfer: (step) => {
    const item = gbotValue(step.ItemName, "");
    if (item === "") return;
    if (step.TransferFromBank === true) bot.bankWithdraw(item);
    else bot.bankDeposit(item);
  },
  CmdBankSwap: (step) => {
    const bag = gbotValue(step.InventoryItemName, "");
    const bank = gbotValue(step.BankItemName, "");
    if (bag === "" || bank === "") return;
    bot.bankSwap(bag, bank);
  },
  CmdGetDrop: (step) => {
    bot.pickupNow(gbotValue(step.ItemName, "*"));
  },
  // A shop trade loads its own shop, so naming one is all that is left to do.
  CmdLoad: (step) => {
    gbotShop = gbotNumber(step.ShopId, 0);
  },
  CmdLoad2: (step) => {
    gbotShop = gbotNumber(step.ShopId, 0);
  },
  // Mission pickups name their own ids, so the whitelist has no reader here.
  CmdWhitelist: () => {},

  CmdDelay: (step) => {
    gbotPause(gbotNumber(step.Delay, 0));
  },
  // Grimoire's inter-command delay is mutable at run time; the cursor reads
  // it after every step, so the write lands on the next one.
  CmdBotDelay: (step) => {
    gbotDoc.BotDelay = gbotNumber(step.Delay, 0);
  },
  CmdBotDelay2: (step) => {
    gbotDoc.BotDelay = gbotNumber(step.Delay, 0);
  },

  CmdLog: (step) => {
    const line = gbotValue(step.Text, "");
    if (line) bot.notify(line.substring(0, 200));
  },
  // The frame the step carries, through the engine's allowlist. `CmdPacket`
  // waits two seconds after its send, `CmdPacket2` its own `Delay`.
  CmdPacket: (step, pc) => {
    gbotPacket(step, pc, 2000, 700);
  },
  CmdPacket2: (step, pc) => {
    gbotPacket(step, pc, gbotNumber(step.Delay, 0), 0);
  },
  // Provoke on/off. Grimoire's own version spams an aggro frame; this is one
  // pass per step, and `ProvokePacket` is ignored because the client builds
  // the frame. `CmdToggleProvokeInMap` does nothing in the reference at all.
  CmdToggleProvoke: (step) => {
    const kind = gbotNumber(step.Type, 2);
    gbotProvoke = kind === 1 ? true : kind === 0 ? false : !gbotProvoke;
  },
  CmdToggleProvokeInMap: () => {},
  CmdBeep: () => {},
  CmdStop: () => {
    gbotOnStop();
    return "stop";
  },
  CmdStopBotWithMessage: (step) => {
    const line = gbotValue(step.Message, "");
    if (line) bot.notify(line.substring(0, 200));
    gbotOnStop();
    return "stop";
  },
  CmdReturn: () => "return",
  CmdLoadBot: (step, pc) => {
    const rel = gbotValue(step.BotFileName, "") || gbotValue(step.BotFilePath, "");
    const key = rel.substring(rel.lastIndexOf("\\") + 1).replace(/\.gbot$/i, "");
    const nested = gbotDocs[rel] || gbotDocs[key];
    if (!nested) throw gbotRefusal(step, pc, "nested bot " + rel + " was not bundled");
    return gbotBot(nested) === "stopped" ? "stop" : undefined;
  },

  CmdLabel: () => {},
  CmdGotoLabel: (step, pc, labels) => {
    const at = labels[gbotValue(step.Label, "").toLowerCase()];
    return at === undefined ? undefined : at + 1;
  },
  CmdIndex: (step, pc) => {
    const kind = step.Type === undefined
      ? 0
      : typeof step.Type === "string"
        ? GBOT_INDEX[step.Type] ?? 0
        : gbotNumber(step.Type, 0);
    const n = gbotNumber(step.Index, 0);
    if (kind === GBOT_INDEX.Up) return n + 1 > 0 && pc - n >= 0 ? pc - n : undefined;
    if (kind === GBOT_INDEX.Down) {
      return n - 1 > 0 && pc + n < gbotCount ? pc + n : undefined;
    }
    return n - 1 > 0 ? n : undefined;
  },

  CmdInt: (step) => {
    const key = gbotValue(step.Int, "");
    if (!key) return;
    const kind = gbotNumber(step.type, 0);
    if (kind === 1) gbotInts[key] = gbotInt(key) + 1;
    else if (kind === 2) gbotInts[key] = gbotInt(key) - 1;
    else gbotInts[key] = gbotNumber(step.Value, 0);
  },
  CmdClearTemp: () => {
    gbotVars = {};
    gbotInts = {};
  },
  CmdGotoPlayer: (step, pc) => {
    const name = gbotValue(step.PlayerName, gbotValue(step.Player, ""));
    const spot = gbotLocate(name);
    if (!spot.found) throw gbotRefusal(step, pc, "player not in the room");
    bot.travel(spot.map, spot.cell);
  },
};

// --------------------------------------------------------- statements

const GBOT_STATEMENTS: Record<string, GbotStep> = {
  CmdMapIs: (step, pc) => {
    const want = gbotValue(step.Value1, "").split("-")[0];
    return gbotGuard(String(gbotMe().map).toLowerCase() === want.toLowerCase(), pc);
  },
  CmdMapIsNot: (step, pc) => {
    const want = gbotValue(step.Value1, "").split("-")[0];
    return gbotGuard(String(gbotMe().map).toLowerCase() !== want.toLowerCase(), pc);
  },
  // `Wait` and `Blank` are not map cells in either place: Grimoire's own
  // `_cell` reads both as `Enter`, the same swap `CmdMoveToCell` makes.
  CmdCellIs: (step, pc) => {
    const want = gbotCell(gbotValue(step.Value1, ""));
    return gbotGuard(String(gbotMe().cell).toLowerCase() === want.toLowerCase(), pc);
  },
  CmdCellIsNot: (step, pc) => {
    const want = gbotCell(gbotValue(step.Value1, ""));
    return gbotGuard(String(gbotMe().cell).toLowerCase() !== want.toLowerCase(), pc);
  },
  // `intState == 2` is the client's own combat state, and a dead avatar reads
  // 0: "not in combat" is also true while dead, which is what Grimoire says.
  CmdInCombat: (step, pc) => gbotGuard(gbotMe().inCombat === true, pc),
  CmdNotInCombat: (step, pc) => gbotGuard(gbotMe().inCombat !== true, pc),
  CmdHealthGreaterThan: (step, pc) => gbotGuard(gbotMe().hp > gbotNumber(step.Value1, 0), pc),
  CmdHealthLessThan: (step, pc) => gbotGuard(gbotMe().hp < gbotNumber(step.Value1, 0), pc),
  CmdHealthPercentageGreaterThan: (step, pc) => {
    const me = gbotMe();
    return gbotGuard(me.maxHp > 0 && (me.hp / me.maxHp) * 100 > gbotNumber(step.Value1, 0), pc);
  },
  CmdHealthPercentageLessThan: (step, pc) => {
    const me = gbotMe();
    return gbotGuard(me.maxHp > 0 && (me.hp / me.maxHp) * 100 < gbotNumber(step.Value1, 0), pc);
  },
  CmdManaGreaterThan: (step, pc) => gbotGuard(gbotMe().mp > gbotNumber(step.Value1, 0), pc),
  CmdManaLessThan: (step, pc) => gbotGuard(gbotMe().mp < gbotNumber(step.Value1, 0), pc),
  CmdGoldGreaterThan: (step, pc) => gbotGuard(gbotMe().gold > gbotNumber(step.Value1, 0), pc),
  CmdGoldLessThan: (step, pc) => gbotGuard(gbotMe().gold < gbotNumber(step.Value1, 0), pc),
  CmdLevelIs: (step, pc) => gbotGuard(gbotMe().level === gbotNumber(step.Value1, 0), pc),
  CmdLevelGreaterThan: (step, pc) => gbotGuard(gbotMe().level > gbotNumber(step.Value1, 0), pc),
  CmdLevelLessThan: (step, pc) => gbotGuard(gbotMe().level < gbotNumber(step.Value1, 0), pc),
  CmdIsMember: (step, pc) => gbotGuard(gbotMe().upgraded === true, pc),
  CmdIsNotMember: (step, pc) => gbotGuard(gbotMe().upgraded !== true, pc),
  CmdFactionRankGreaterThan: (step, pc) => gbotGuard(
    bot.rep(gbotValue(step.Value1, "")).rank > gbotNumber(step.Value2, 0),
    pc,
  ),
  CmdFactionRankLessThan: (step, pc) => gbotGuard(
    bot.rep(gbotValue(step.Value1, "")).rank < gbotNumber(step.Value2, 0),
    pc,
  ),
  CmdInInventory: (step, pc) => gbotGuard(
    gbotHolds(gbotItem(gbotValue(step.Value1, "")), step.Value2),
    pc,
  ),
  // Grimoire's `Player.Inventory.ContainsItem(name, qty)`, which compares the
  // count when the step gives one: "not in inventory, 100" stays true until the
  // bag holds 100, not merely one. Presence alone ends a counter farm early.
  CmdNotInInventory: (step, pc) => gbotGuard(
    !gbotHolds(gbotItem(gbotValue(step.Value1, "")), step.Value2),
    pc,
  ),
  // Temp items are their own list — a map click grants under a server id that
  // need not be the map's — and Grimoire compares the count when it gives one.
  CmdInTemp: (step, pc) => gbotGuard(
    gbotHolds(gbotTemp(gbotValue(step.Value1, "")), step.Value2),
    pc,
  ),
  CmdNotInTemp: (step, pc) => gbotGuard(
    !gbotHolds(gbotTemp(gbotValue(step.Value1, "")), step.Value2),
    pc,
  ),
  // "Has dropped": the client's drop stack, on the floor or already claimed
  // into the bag — the same question a bot asks before and after its pickup.
  // Not a room census: an unclaimed drop is not in the bag, so its name is
  // matched in the stack itself.
  CmdItemPickupable: (step, pc) => gbotGuard(
    gbotDrop(gbotValue(step.Value1, "")).presence === "present",
    pc,
  ),
  CmdItemNotPickupable: (step, pc) => gbotGuard(
    gbotDrop(gbotValue(step.Value1, "")).presence !== "present",
    pc,
  ),
  // Grimoire asks the bag for one of each (`ContainsItem(x, "1")`); presence
  // alone also counts what sits in the bank. Walked, never `every`: a `bot.*`
  // call inside a native callback cannot be suspended.
  CmdListInInv: (step, pc) => {
    const items = gbotList(gbotDoc.Items);
    let held = true;
    for (const name of items) {
      if (!gbotHolds(gbotItem(name), "1")) {
        held = false;
        break;
      }
    }
    return gbotGuard(held, pc);
  },
  CmdEquipped: (step, pc) => gbotGuard(
    gbotItem(gbotValue(step.Value1, "")).equipped === true,
    pc,
  ),
  CmdNotEquipped: (step, pc) => gbotGuard(
    gbotItem(gbotValue(step.Value1, "")).equipped !== true,
    pc,
  ),
  CmdInBank: (step, pc) => gbotGuard(
    gbotItem(gbotValue(step.Value1, "")).banked === "present",
    pc,
  ),
  CmdNotInBank: (step, pc) => gbotGuard(
    gbotItem(gbotValue(step.Value1, "")).banked !== "present",
    pc,
  ),
  // Grimoire's `Player.House.ContainsItem`. The house is one of the scopes the
  // client's own lookup walks (`items` -> `houseitems` -> `tempitems` -> bank),
  // so a house item reads as `present` here — the build has no house-only
  // query. That makes this "owned, house included": it can fire the skip on an
  // item sitting in the bag, and it never misses one standing in the house,
  // which is the direction a guard like this is asked to be wrong in.
  CmdInHouse: (step, pc) => gbotGuard(
    gbotHolds(gbotItem(gbotValue(step.Value1, "")), step.Value2),
    pc,
  ),
  CmdNotInHouse: (step, pc) => gbotGuard(
    !gbotHolds(gbotItem(gbotValue(step.Value1, "")), step.Value2),
    pc,
  ),
  CmdQuestInProgress: (step, pc) => gbotGuard(
    gbotQuest(gbotQuestId(step)).active() === true,
    pc,
  ),
  CmdQuestNotInProgress: (step, pc) => gbotGuard(
    gbotQuest(gbotQuestId(step)).active() !== true,
    pc,
  ),
  CmdQuestCompleted: (step, pc) => gbotGuard(
    gbotQuest(gbotQuestId(step)).ready() === true,
    pc,
  ),
  CmdQuestNotCompleted: (step, pc) => gbotGuard(
    gbotQuest(gbotQuestId(step)).ready() !== true,
    pc,
  ),
  // The client's own gate: level, member, chain slot, class points, faction
  // rank, and the guild gate. Not "the quest is missing from the tracker" —
  // an unavailable quest can be perfectly well known.
  CmdQuestAvailable: (step, pc) => gbotGuard(
    gbotQuest(gbotQuestId(step)).available() === true,
    pc,
  ),
  CmdQuestNotAvailable: (step, pc) => gbotGuard(
    gbotQuest(gbotQuestId(step)).available() !== true,
    pc,
  ),
  CmdMonsterInRoom: (step, pc) => gbotGuard(
    gbotLocate(gbotValue(step.Value1, "")).found === true,
    pc,
  ),
  CmdMonsterNotInRoom: (step, pc) => gbotGuard(
    gbotLocate(gbotValue(step.Value1, "")).found !== true,
    pc,
  ),
  // The count family reads where the bot stands, not the room: Grimoire
  // counts `World.MonstersInCell(Player.Cell)`, and its "visible" variant
  // counts only the awake ones. An empty cell is zero, not a miss.
  CmdMonstersGreaterThan: (step, pc) => gbotGuard(
    gbotCellMonsters(false) > gbotNumber(step.Value1, 0),
    pc,
  ),
  CmdMonstersLessThan: (step, pc) => gbotGuard(
    gbotCellMonsters(false) < gbotNumber(step.Value1, 0),
    pc,
  ),
  CmdAvailableMonstersGreaterThan: (step, pc) => gbotGuard(
    gbotCellMonsters(false) > gbotNumber(step.Value1, 0),
    pc,
  ),
  CmdAvailableMonstersLessThan: (step, pc) => gbotGuard(
    gbotCellMonsters(false) < gbotNumber(step.Value1, 0),
    pc,
  ),
  CmdVisibleMonstersGreaterThan: (step, pc) => gbotGuard(
    gbotCellMonsters(true) > gbotNumber(step.Value1, 0),
    pc,
  ),
  CmdVisibleMonstersLessThan: (step, pc) => gbotGuard(
    gbotCellMonsters(true) < gbotNumber(step.Value1, 0),
    pc,
  ),
  CmdIntIs: (step, pc) => gbotGuard(
    gbotInt(gbotValue(step.Value1, "")) === gbotNumber(step.Value2, 0),
    pc,
  ),
  CmdIntIsNot: (step, pc) => gbotGuard(
    gbotInt(gbotValue(step.Value1, "")) !== gbotNumber(step.Value2, 0),
    pc,
  ),
  // Grimoire's own test is `Tempvalues[v] < n` for the skip, so "greater than"
  // holds at equality too; every other comparison in the reference uses `<=`.
  CmdIntGreaterThan: (step, pc) => gbotGuard(
    gbotInt(gbotValue(step.Value1, "")) >= gbotNumber(step.Value2, 0),
    pc,
  ),
  CmdIntLessThan: (step, pc) => gbotGuard(
    gbotInt(gbotValue(step.Value1, "")) < gbotNumber(step.Value2, 0),
    pc,
  ),
  CmdIntEqualInt: (step, pc) => gbotGuard(
    gbotInt(gbotValue(step.Value1, "")) === gbotInt(gbotValue(step.Value2, "")),
    pc,
  ),
  CmdIntNotEqualInt: (step, pc) => gbotGuard(
    gbotInt(gbotValue(step.Value1, "")) !== gbotInt(gbotValue(step.Value2, "")),
    pc,
  ),
  CmdSetVar: (step) => {
    gbotVars[gbotValue(step.Value1, "")] = gbotValue(step.Value2, "");
  },
  // Grimoire skips the next step when the variable it updates is not set.
  CmdUpdateVar: (step, pc) => {
    const key = gbotValue(step.Value1, "");
    if (gbotVars[key] === undefined) return pc + 2;
    gbotVars[key] = gbotValue(step.Value2, "");
  },
};

/** Steps Grimoire exempts from the inter-command delay (`RequiresDelay`). */
function gbotRequiresDelay(name: string): boolean {
  if (name === "CmdIndex" || name === "CmdLabel" || name === "CmdGotoLabel") return false;
  if (name === "CmdSkillSet") return false;
  if (name.indexOf("CmdBlank") === 0) return false;
  return GBOT_STATEMENTS[name] === undefined;
}

// --------------------------------------------------------------- run

/** Runs one document to its end. Nested documents come pre-resolved. */
function gbotRun(doc: any): string {
  gbotVars = {};
  gbotInts = {};
  gbotShop = 0;
  gbotDocs = (doc && doc.bots) || {};
  gbotProvoke = false;
  gbotAggroAt = 0;
  const notice = gbotNotice(gbotList(doc && doc.Commands));
  if (notice !== null) throw new Error("gbot: the file has no commands — " + notice);
  // `UnbankOnStart` runs once, before the cursor starts, like the bot's own
  // start path: a bot that fights in gear it never took out of the bank would
  // otherwise begin already failed.
  const policy = gbotPolicy(doc);
  if (policy.items.length > 0) gbotUnbankItems(policy);
  return gbotBot(doc);
}

/**
 * Runs one step, naming it if it throws. An op's own error is the useful
 * part, but without the index it says nothing about where the run died.
 */
function runStep(handler: GbotStep, step: any, pc: number, labels: Record<string, number>): any {
  try {
    return handler(step, pc, labels);
  } catch (error: any) {
    const why = error && error.message ? error.message : String(error);
    if (why.indexOf("gbot step ") === 0) throw error;
    throw gbotRefusal(step, pc, why);
  }
}

/** One configuration: its steps, its delay, and its cursor. */
function gbotBot(doc: any): string {
  const steps = gbotList(doc && doc.Commands);
  if (steps.length === 0) return "done";
  gbotDoc = doc;
  gbotPolicyRef = gbotPolicy(doc);
  gbotCount = steps.length;
  const labels = gbotLabels(steps);
  const skipDelay = doc.SkipDelayIndexIf === true;
  let pc = 0;
  while (true) {
    if (pc < 0 || pc >= steps.length) {
      // A cycle whose steps all park nothing would hold the runtime with no
      // way to stop it. One short park per wrap keeps STOP reachable.
      gbotPause(1);
      pc = 0;
    }
    const step = steps[pc];
    const name = gbotType(step);
    const handler = GBOT_STEPS[name] || GBOT_STATEMENTS[name];
    if (!handler) throw gbotRefusal(step, pc);
    gbotRestCheck(gbotPolicyRef);
    gbotProvokeCheck();
    const out = runStep(handler, step, pc, labels);
    if (out === "stop") return "stopped";
    if (out === "return") return "returned";
    const next = typeof out === "number" ? out : pc + 1;
    const delay = Math.max(0, gbotNumber(doc.BotDelay, 0));
    if (delay > 0 && (!skipDelay || gbotRequiresDelay(name))) gbotPause(delay);
    pc = next;
  }
}
