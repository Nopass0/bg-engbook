import type { Scenario } from "./model";

/** Separate observable symptoms, prior checks and permission to perform work. */
export const repairScenario = {
  id: "laptop-repair-intake",
  title: "Мастерская: согласовать диагностику ноутбука",
  level: "A2–B1",
  goal: "Объясните, что уже проверили, и отделите оценку стоимости от согласия на ремонт.",
  visual: "repair",
  start: "intake",
  scenes: {
    intake: {
      speaker: "Jo · repair technician",
      line: "Hi. What happens when you press the power button?",
      situation: "Чёрный экран, но индикатор зарядки горит. Ноутбук нужен к четвергу.",
      replies: [
        { id: "observable", line: "The charging light comes on, but the screen stays black.", next: "checks", consequence: "Мастер различает питание и экран и спрашивает о предыдущих проверках.", note: "But соединяет два факта, которые полезно знать вместе. Это не диагноз." },
        { id: "guess", line: "The battery is dead. Just replace it.", next: "clarify", consequence: "Мастер не может подтвердить неисправность по одному выводу.", note: "Replace спрашивает уже о замене. Сначала объясните, что видите." },
      ],
    },
    clarify: {
      speaker: "Jo · repair technician",
      line: "I’d need to test it first. Does the screen show anything at all?",
      situation: "Можно дать наблюдение или уйти, не оставляя устройство.",
      replies: [
        { id: "correct", line: "No. The screen stays black even though the charging light is on.", next: "checks", consequence: "Мастер возвращается к диагностике.", note: "Even though противопоставляет два факта: индикатор горит, экран всё равно чёрный." },
        { id: "leave", line: "In that case, I’ll take it home for now.", next: "undecided", consequence: "Ноутбук не принят в мастерскую.", note: "For now означает «пока что». Позже можно вернуться." },
      ],
    },
    checks: {
      speaker: "Jo · repair technician",
      line: "Did you try another charger?",
      situation: "Да, вчера была одна попытка. Результат не изменился.",
      replies: [
        { id: "attempt", line: "I tried a different charger yesterday, but nothing changed.", next: "offer", consequence: "Мастер записывает действие и его результат, затем предлагает диагностику.", note: "После yesterday здесь tried: это законченная попытка." },
        { id: "timeline", line: "Yes, I did. But I need it back by Thursday. Can you look at it today?", next: "limited", consequence: "Мастер сначала сверяет срок: сегодня проверить ноутбук не получится.", note: "By Thursday — крайний срок, не обещание забрать именно в четверг." },
      ],
    },
    offer: {
      speaker: "Jo · repair technician",
      line: "We can diagnose it tomorrow. A repair might take longer.",
      situation: "Диагностику можно согласовать, не разрешая ремонт.",
      replies: [
        { id: "estimate", line: "A diagnosis is fine. Please call me with an estimate before you start the repair.", next: "confirmed", consequence: "Принята только диагностика. Мастер позвонит до ремонта.", note: "Before you start задаёт момент звонка. Не путайте estimate и согласие на работу." },
        { id: "booking", line: "I can’t leave it overnight. Can I book a time for next week instead?", next: "appointment", consequence: "Вы сохраняете ноутбук сейчас и договариваетесь записаться на следующую неделю.", note: "Instead меняет предложенный вариант, а не добавляет вторую диагностику." },
      ],
    },
    limited: {
      speaker: "Jo · repair technician",
      line: "I can’t promise a repair by Thursday. We could book you in for next week.",
      situation: "Мастер не гарантирует возврат к сроку. Можно отложить или отказаться.",
      replies: [
        { id: "next-week", line: "Next week works. Can I bring it in on Monday morning?", next: "appointment", consequence: "Согласован визит на следующую неделю; ноутбук остаётся у вас.", note: "On Monday morning привязывает визит к конкретному утру." },
        { id: "no-booking", line: "Thanks. I’ll check another shop first.", next: "undecided", consequence: "Записи нет. Вы ещё ищете вариант.", note: "First показывает, что сначала проверите другую мастерскую." },
      ],
    },
    confirmed: { speaker: "Jo · repair technician", line: "Diagnosis only. I’ll call you with an estimate first.", situation: "Ноутбук принят на диагностику. Ремонт не разрешён.", outcome: "resolved" },
    appointment: { speaker: "Jo · repair technician", line: "Let’s book Monday morning. Keep the laptop with you until then.", situation: "Визит назначен. Сегодня устройство не оставляете.", outcome: "compromise" },
    undecided: { speaker: "Jo · repair technician", line: "No problem. Come back if you’d like us to take a look.", situation: "Устройство не принято, запись не создана.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
