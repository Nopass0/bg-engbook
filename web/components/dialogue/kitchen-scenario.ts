import type { Scenario } from "./model";

export const kitchenScenario = {
  id: "community-kitchen", title: "Кухня: объявить план на вечер", level: "B1",
  visual: "kitchen", start: "counter",
  goal: "Отделите то, что уже произошло, от возможной нехватки. Решите, что сказать очереди и когда подать десерт.",
  scenes: {
    counter: {
      speaker: "Sam · kitchen coordinator", line: "The extra tray is definitely late. We don’t know if we’ll have enough bowls.",
      situation: "Задержка подтверждена. Количество мисок пока уточняют.",
      replies: [
        { id: "fact", line: "Even though the tray is late, we’re serving the first batch.", next: "bowls", note: "Even though правильно отмечает известную задержку. Волонтёрам можно начать с первой партии.", consequence: "Сэм даёт добро на первую партию и уточняет запас мисок." },
        { id: "confuse", line: "Even though we’ve run short of bowls, let’s cancel dinner.", next: "repair", note: "Не говорите о недостаче как о факте, пока её не подтвердили.", consequence: "Сэм останавливает объявление: миски пересчитывают, отмена не нужна." },
      ],
    },
    repair: {
      speaker: "Sam · kitchen coordinator", line: "We haven’t finished counting. We can use cups if we need to.",
      situation: "Подтвердите план для обеих веток или отложите объявление.",
      replies: [
        { id: "restore", line: "Even if we run short, we can keep serving in cups.", next: "bowls", note: "Если миски закончатся, подача всё равно идёт. Even if передаёт именно это.", consequence: "Команда готовит запасные стаканчики; подачу не отменяют." },
        { id: "hold-message", line: "I’ll wait for the count before I tell the queue anything.", next: "delay", note: "Вы не распространили догадку, но план ещё не сообщили ожидающим.", consequence: "Очередь ждёт объявления, а первая партия остаётся у стойки." },
      ],
    },
    bowls: {
      speaker: "Sam · kitchen coordinator", line: "Dinner can go ahead either way. Shall we promise dessert too?",
      situation: "Ужин состоится в любом случае. Для десерта пока не подтверждены тарелки.",
      replies: [
        { id: "condition", line: "We’ll serve dessert only if we have enough plates.", next: "full", note: "Only if ставит необходимое условие. Обещать десерт всем заранее не нужно.", consequence: "Сэм пересчитывает тарелки, их хватает, и помещение готовят к десерту." },
        { id: "no-promise", line: "Even if there aren’t enough plates, we’ll serve the main course. Let’s announce that first.", next: "main-only", note: "Even if сохраняет план основного блюда. О десерте вы сообщите отдельно.", consequence: "Ужин начали; про десерт лишних обещаний нет." },
      ],
    },
    full: { speaker: "Sam · kitchen coordinator", line: "We have enough plates. Tell them dinner and dessert are on.", situation: "Условие для десерта проверено, объявление точное.", outcome: "resolved" },
    "main-only": { speaker: "Sam · kitchen coordinator", line: "Good. Let’s serve dinner first and check the plates later.", situation: "Основная подача началась, решение по десерту отложено.", outcome: "compromise" },
    delay: { speaker: "Sam · kitchen coordinator", line: "All right. People are still waiting for an update.", situation: "Счёт ещё не подтверждён, объявление не сделано.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
