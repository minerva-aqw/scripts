/// name: Arcana Invoker - Prerequisites
/// desc: The four gates the class sits behind: level 80, quest 8733 "The World", Swordhaven rank 10, Chaos rank 10.

// The Elegy of Madness saga is delivered by bots/story/elegy-of-madness/, not
// here: this file only says whether the character is allowed to start the
// materials, so a run that cannot finish stops before any farming.
requireLevel("arcana invoker", 80);

if (!bot.quest(8733).done()) {
  stopRun("arcana invoker: quest 8733 The World is not finished, run bots/story/elegy-of-madness first");
}

// BattleMage Armor (shop 749) is gated on Swordhaven; Chaotic Healer (shop 891)
// on Chaos after the 13 Lords of Chaos storyline.
requireRank("arcana invoker", "Swordhaven", 10);
requireRank("arcana invoker", "Chaos", 10);

bot.notify("Arcana Invoker: level 80, The World, Swordhaven 10 and Chaos 10 are in place");
