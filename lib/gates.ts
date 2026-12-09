// Run gates shared by quest bots.
//
// Each gate reads one typed record, names the shortfall and ends the run. The
// message is posted as a notification because it is a failure the player has to
// act on, not a step of the run.

/// `stopRun(message)`: the one failure verb. Notifies, then throws, so a run
/// that cannot continue says the same thing in the log and on the phone. The
/// notification is capped at 200 chars by the host, so an overlong message is
/// trimmed there while the thrown error keeps every word.
function stopRun(message: string): never {
  bot.notify(message.length > 200 ? message.slice(0, 197) + "..." : message);
  throw new Error(message);
}

/// `requireLevel(who, level)`: ends the run when the character is below the
/// quest's level. `who` is the bot's name, used in the message.
function requireLevel(who: string, level: number): void {
  const found = (bot.me() as { level: number }).level;
  if (found >= level) return;
  stopRun(who + " needs level " + level + ", this character is level " + found);
}

/// `requireRank(who, faction, rank)`: ends the run when the faction is missing
/// or below `rank`. A name that does not resolve reads rank 0 forever, so a miss
/// is its own failure instead of a silent farm.
function requireRank(who: string, faction: string, rank: number): void {
  const record = bot.rep(faction) as { found: boolean; rank: number };
  if (!record.found) stopRun(who + ": no " + faction + " faction on this character");
  if (record.rank >= rank) return;
  stopRun(
    who +
      " needs " +
      faction +
      " rank " +
      rank +
      ", the character is rank " +
      record.rank +
      "; run " +
      faction +
      " reputation first"
  );
}

/// `openQuestSlot(who, slot, value)`: raises a quest value slot to at least
/// `value`. A room reads the slot on the entry frame and jails the avatar below
/// it, so this lands before the travel. The client's own write answers whether
/// it took, so the slot is not read back a second time.
function openQuestSlot(who: string, slot: number, value: number): void {
  if ((bot.questValue(slot) as number) >= value) return;
  if (bot.setQuestValue(slot, value) as boolean) return;
  stopRun(who + ": quest slot " + slot + " did not take " + value);
}

/// `requireDaily(who, quest)`: ends the run when the client has not opened this
/// chain value yet. A daily chain hands out one value per reset, so "not open"
/// is the normal answer for every link after today's, and it must read as that
/// instead of as a failure inside the quest.
function requireDaily(who: string, quest: number): void {
  if (bot.quest(quest).available()) return;
  stopRun(who + ": quest " + quest + " is not open yet, the daily continues after the reset");
}

/// `planQuest(quest, handlers, opts?)`: `bot.questPlan` with the one refusal that
/// means "ask again in a moment".
///
/// `Missing Quest Progress` is the server's copy of the quest counters running a
/// beat behind the client's: the last drop raised the client's own object, the
/// plan trusted it and turned in, and the server had not counted the gain yet.
/// Nothing is missing from the bag — handing the same plan back re-reads the
/// projection and either turns the quest in or farms the requirement the server
/// says is short, which is the right answer either way.
function planQuest(quest: number, handlers: QuestPlanHandlers, opts?: QuestPlanOpts): void {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      bot.questPlan(quest, handlers, opts ?? {});
      return;
    } catch (error) {
      if (String(error).indexOf("Missing Quest Progress") < 0 || attempt === 2) throw error;
      bot.pickupNow("*");
    }
  }
}
