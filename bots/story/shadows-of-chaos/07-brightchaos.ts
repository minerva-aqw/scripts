/// name: Shadows of Chaos - Brightchaos
/// desc: Complete the Brightchaos chapter, up to the unending blight.

const MAP = "brightchaos";
// The saga's own progression slot (368); LAST is the value this chapter ends on.
const LAST = 7750;

if (!bot.quest(LAST).done()) {
  // The Situation
  bot.questPlan(7740, {
    "57124": [{ farm: { item: 57124, monster: "Shadowflame Militia", map: MAP, source: "temp", pickup: 57124 } }],
  });

  // A Study In Shadow
  bot.questPlan(7741, {
    "57125": [{ farm: { item: 57125, monster: "Shadowflame Sorcerer", map: MAP, source: "temp", pickup: 57125 } }],
  });

  // Precision Strike
  bot.questPlan(7742, {
    "57126": [{ farm: { item: 57126, monster: "Shadowflame Militia", map: MAP, source: "temp", pickup: 57126 } }],
  });

  // Pants On Fire
  bot.questPlan(7743, {
    "57127": [{ gather: { id: 7731, map: MAP } }],
    "57128": [{ farm: { item: 57128, monster: "Shadow Flame", map: MAP, source: "temp", pickup: 57128 } }],
  });

  // Scared of the Dark
  bot.questPlan(7744, {
    "57130": [{ gather: { id: 7732, map: MAP } }],
    "57129": [{ farm: { item: 57129, monster: "Hidden Monster", map: MAP, source: "temp", pickup: 57129 } }],
  });

  // Go Bye-Bye
  bot.questPlan(7745, {
    "57131": [{ farm: { item: 57131, monster: "Shadow Trap", map: MAP, source: "temp", pickup: 57131 } }],
  });

  // Essential Oils
  bot.questPlan(7746, {
    "57132": [{ farm: { item: 57132, monster: "ShadowBeast", map: MAP, source: "temp", pickup: 57132 } }],
  });

  // What A Mess
  bot.questPlan(7747, {
    "57133": [{ gather: { id: 7733, map: MAP } }],
  });

  // Prosciutto!
  bot.questPlan(7748, {
    "57134": [{ farm: { item: 57134, monster: "ShadowBeast", map: MAP, source: "temp", pickup: 57134 } }],
  });

  // A Blight On Us All
  bot.questPlan(7749, {
    "57135": [{ farm: { item: 57135, monster: "Blight", map: MAP, source: "temp", pickup: 57135 } }],
  });

  // Unending Blight
  bot.questPlan(7750, {
    "57193": [{ farm: { item: 57193, monster: "Blight", map: MAP, source: "temp", pickup: 57193 } }],
  }, { choice: 0 });

  bot.notify("Shadows of Chaos: Brightchaos complete");
}
