import type { Scenario } from "./model";

/** Agree on a loan, make a same-day compromise, or leave with no tool reserved. */
export const toolLibraryScenario = {
  id: "tool-library", title: "Стойка выдачи: договоритесь о дрели",
  visual: "tools", level: "A2", start: "queue",
  goal: "Назовите инструмент, а затем договоритесь о реальном сроке или варианте использования.",
  scenes: {
    queue: {
      speaker: "Ava · volunteer", line: "We have a hand drill. Do you need it here or at home?",
      situation: "Дрель в наличии. Унести её домой и использовать на месте можно по разным правилам.",
      replies: [
        { id: "home", line: "Could you lend me the hand drill, please? I need it at home.", next: "schedule",
          note: "С you волонтёр — дающий. Me — получатель, поэтому lend me the hand drill.",
          consequence: "Эйва предлагает оформить выдачу, но сначала проверяет срок возврата." },
        { id: "onsite", line: "Could I use it here for ten minutes?", next: "bench",
          note: "Could I use … here? просит разрешения на использование на месте, а не на выдачу домой.",
          consequence: "Эйва показывает верстак и спрашивает, подойдёт ли вам такой вариант." },
      ],
    },
    schedule: {
      speaker: "Ava · volunteer", line: "The return desk closes at six. Can you bring it back by then?",
      situation: "В шесть стойка закрывается. Если вы не успеваете, лучше не обещать возврат сегодня.",
      replies: [
        { id: "on-time", line: "Yes. I’ll return the drill to the desk by six.", next: "issued",
          note: "Return … to the desk называет место, by six задаёт крайний срок.",
          consequence: "Эйва записывает выдачу и время. Дрель можно забрать домой." },
        { id: "later", line: "I can’t get back by six. I’ll try again tomorrow.", next: "no-loan",
          note: "I’ll try again не означает, что вы оформили бронь. Если нужна бронь, спросите о ней отдельно.",
          consequence: "Эйва не выдаёт и не бронирует дрель. Завтра её наличие надо проверить снова." },
      ],
    },
    bench: {
      speaker: "Ava · volunteer", line: "You can use the drill here. Could you give it back before you leave?",
      situation: "Согласуйте возврат на той же стойке или честно скажите, что нужна работа дома.",
      replies: [
        { id: "accept", line: "Yes. I’ll return it to you before I leave.", next: "on-site",
          note: "To you указывает получателя, before I leave называет границу по событию.",
          consequence: "Эйва даёт дрель на верстак, но не оформляет вынос." },
        { id: "decline", line: "Thanks, but I need to use it at home. I’ll come back tomorrow.", next: "no-loan",
          note: "Thanks, but … вежливо объясняет отказ. Бронь этой фразой не создаётся.",
          consequence: "Договорённости нет. Дрель остаётся в библиотеке." },
      ],
    },
    issued: { speaker: "Ava · volunteer", line: "Here’s the drill. Please sign here and bring it back by six.", situation: "Вы забираете дрель и знаете, когда и куда вернуть.", outcome: "resolved" },
    "on-site": { speaker: "Ava · volunteer", line: "The bench is ready. Let me know when you’ve finished.", situation: "Инструмент использован на месте, затем его вернут волонтёру.", outcome: "compromise" },
    "no-loan": { speaker: "Ava · volunteer", line: "No problem. Please check whether it’s available tomorrow.", situation: "Вы уходите без дрели и без брони.", outcome: "unresolved" },
  },
} satisfies Scenario;
