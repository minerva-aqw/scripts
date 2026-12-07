/// name: Chaos Saga - Chaos Saga Extra
/// desc: Complete the Falconreach Tower epilogue of the Chaos Saga.

const LAST = 3824;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(3812).done()) bot.questPlan(3812, {});
  if (!bot.quest(3813).done()) bot.questPlan(3813, {});
  if (!bot.quest(3814).done()) bot.questPlan(3814, {});
  if (!bot.quest(3815).done()) bot.questPlan(3815, {
    "55768": [{ farm: { item: 55768, monster: "Sir Knight", map: "falcontower", source: "temp" } }],
  });
  if (!bot.quest(3816).done()) bot.questPlan(3816, {
    "55768": [{ farm: { item: 55768, monster: "Sir Knight", map: "falcontower", source: "temp" } }],
  });
  if (!bot.quest(3817).done()) bot.questPlan(3817, {
    "55768": [{ farm: { item: 55768, monster: "Sir Knight", map: "falcontower", source: "temp" } }],
  });
  if (!bot.quest(3818).done()) bot.questPlan(3818, {
    "55768": [{ farm: { item: 55768, monster: "Sir Knight", map: "falcontower", source: "temp" } }],
  });
  if (!bot.quest(3819).done()) bot.questPlan(3819, {
    "55768": [{ farm: { item: 55768, monster: "Sir Knight", map: "falcontower", source: "temp" } }],
  });
  if (!bot.quest(3820).done()) bot.questPlan(3820, {
    "55768": [{ farm: { item: 55768, monster: "Sir Knight", map: "falcontower", source: "temp" } }],
  });
  if (!bot.quest(3821).done()) bot.questPlan(3821, {
    "26100": [{ farm: { item: 26100, monster: "DragonLord", map: "falcontower", source: "temp" } }],
  });
  if (!bot.quest(3822).done()) bot.questPlan(3822, {
    "26101": [{ farm: { item: 26101, monster: "Dragon Drakath", map: "falcontower", source: "temp" } }],
  });
  if (!bot.quest(3823).done()) bot.questPlan(3823, {
    "26102": [{ farm: { item: 26102, monster: "Sepulchure", map: "falcontower", source: "temp" } }],
  });
  if (!bot.quest(3824).done()) bot.questPlan(3824, {
    "26103": [{ farm: { item: 26103, monster: "Alteon", map: "falcontower", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Chaos Saga Extra complete");
} else {
  bot.notify("Chaos Saga - Chaos Saga Extra already complete");
}
