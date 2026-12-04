/// name: Chaos Saga - Hero
/// desc: Complete the final Hero chapter of the Chaos Saga.

const LAST = 3881;

if (!bot.quest(LAST).done()) {
  bot.questPlan(3578, {});
  bot.questPlan(3579, {});
  bot.questPlan(3580, {});
  bot.questPlan(3581, {});
  bot.questPlan(3582, {});
  bot.questPlan(3583, {});
  bot.questPlan(3584, {});
  bot.questPlan(3585, {});
  bot.questPlan(3586, {});
  bot.questPlan(3587, {});
  bot.questPlan(3588, {});
  bot.questPlan(3589, {});
  bot.questPlan(3590, {});
  bot.questPlan(3591, {});
  bot.questPlan(3764, {});
  bot.questPlan(3765, {
    "24361": [{ gather: { id: 2726, map: "mountdoomskull" } }],
  });
  bot.questPlan(3766, {});
  bot.questPlan(3779, {});
  bot.questPlan(3781, {
    "25796": [{ farm: { item: 25796, monster: "Alliance Virago", map: "newfinale", source: "temp" } }],
  });
  bot.questPlan(3788, {
    "25782": [{ farm: { item: 25782, monster: "Chaos Challenger", map: "newfinale", source: "temp" } }],
  });
  bot.questPlan(3783, {
    "25798": [{ farm: { item: 25798, monster: "Alliance Virago", map: "newfinale", source: "temp" } }],
  });
  bot.questPlan(3789, {
    "25803": [{ farm: { item: 25803, monster: "Chaorrupted Lycan Hunter", map: "newfinale", source: "temp" } }],
  });
  bot.questPlan(3785, {
    "25800": [{ farm: { item: 25800, monster: "Alliance Virago", map: "newfinale", source: "temp" } }],
  });
  bot.questPlan(3790, {
    "25804": [{ farm: { item: 25804, monster: "Memory of Vampires", map: "newfinale", source: "temp" } }],
  });
  bot.questPlan(3787, {
    "25802": [{ farm: { item: 25802, monster: "Alliance Virago", map: "newfinale", source: "temp" } }],
  });
  bot.questPlan(3608, {});
  bot.questPlan(3618, {});
  bot.questPlan(3609, {});
  bot.questPlan(3610, {});
  bot.questPlan(3611, {});
  bot.questPlan(3612, {});
  bot.questPlan(3613, {});
  bot.questPlan(3614, {});
  bot.questPlan(3615, {});
  bot.questPlan(3616, {});
  bot.questPlan(3617, {});
  bot.questPlan(3619, {});
  bot.questPlan(3791, {});
  bot.questPlan(3792, {});
  bot.questPlan(3794, {
    "25813": [{ farm: { item: 25813, monster: "Alliance Soldier", map: "newfinale", source: "temp" } }],
  });
  bot.questPlan(3795, {
    "25862": [{ gather: { id: 2894, map: "drakathfight" } }],
  });
  bot.questPlan(3620, {
    "26272": [{ farm: { item: 26272, monster: "Darkness Elemental", map: "shadowrise", source: "temp" } }],
  });
  bot.questPlan(3796, {
    "25863": [{ gather: { id: 2895, map: "shadowrise" } }],
  });
  bot.questPlan(3797, {});
  bot.questPlan(3798, {
    "25903": [
      { travel: { map: "shadowattack" } },
      { gather: { id: 2896, map: "shadowattack" } },
    ],
  });
  bot.questPlan(3799, {
    "26000": [{ farm: { item: 26000, monster: "Death", map: "shadowattack", source: "temp" } }],
  });
  bot.quest(3875).accept();
  bot.travel("confrontation");
  bot.questPlan(3875, {});
  bot.questPlan(3876, {
    "26875": [{ farm: { item: 26875, monster: "Drakath", id: 1, map: "finalbattle", cell: "r1", source: "temp" } }],
  });
  bot.questPlan(3877, {
    "26876": [{ farm: { item: 26876, monster: "Drakath", id: 14, map: "finalbattle", cell: "r4", source: "temp" } }],
  });
  bot.questPlan(3878, {
    "26877": [{ farm: { item: 26877, monster: "Drakath", id: 23, map: "finalbattle", cell: "r9", source: "temp" } }],
  });
  bot.travel("whitemap");
  bot.questPlan(3879, {
    "26879": [{ farm: { item: 26879, monster: "Alteon", map: "chaosrealm", cell: "r24", source: "temp" } }],
  });
  bot.travel("whitemap");
  bot.questPlan(3880, {
    "26880": [{ farm: { item: 26880, monster: "*", map: "chaoslord", cell: "r2", source: "temp" } }],
  });
  bot.travel("whitemap");
  bot.questPlan(3881, {
    "26881": [{ farm: { item: 26881, monster: "*", map: "finalshowdown", cell: "r2", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Hero complete");
} else {
  bot.notify("Chaos Saga - Hero already complete");
}
