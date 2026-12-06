import type { Scenario } from "./model";

/** Explain what was brought, resolve a mix-up, or get an exact list for next time. */
export const ceramicsScenario = {
  id: "ceramics-class", title: "Гончарная студия: выясните, что нужно принести",
  visual: "ceramics", level: "B2", start: "bench",
  goal: "Отделите уже сделанное от требований на следующий раз.",
  scenes: {
    bench: {
      speaker: "Sam · first class",
      line: "I have my apron here, but I see the studio has one ready. Was mine necessary?",
      situation: "Свой фартук точно принесли. Выданный студией лежит на столе.",
      replies: [
        { id: "past", line: "You needn’t have brought yours. There’s one for each student.", next: "tools",
          note: "Needn’t have brought признаёт, что действие уже произошло и было лишним.",
          consequence: "Сэм откладывает лишний фартук и проверяет, что ещё входит в комплект." },
        { id: "future", line: "You don’t need to bring one next time. Would you like to use yours today?", next: "choice",
          note: "Don’t need to сообщает правило на будущее, но оставляет выбор на сегодня.",
          consequence: "Сэм решает, использовать ли свой фартук, и спрашивает о следующем визите." },
      ],
    },
    tools: {
      speaker: "Lea · studio host",
      line: "The tools are included too. Did you bring a trimming tool?",
      situation: "Резец уже лежит в сумке. Можно оставить его запасным или уточнить список.",
      replies: [
        { id: "use-studio", line: "I needn’t have brought mine, then. I’ll use the studio’s tool.", next: "supplied",
          note: "Brought подтверждает лишнее действие, а I’ll use объявляет решение.",
          consequence: "Сэм и Лиа сверяют комплект и начинают занятие без своих инструментов." },
        { id: "ask", line: "I didn’t need to bring a tool, but I brought one anyway. Could you confirm what to bring next week?", next: "wait",
          note: "Anyway прямо подтверждает факт, независимо от отсутствия необходимости.",
          consequence: "Лиа обещает уточнить список для следующего занятия; пока он не подтверждён." },
      ],
    },
    choice: {
      speaker: "Sam · first class",
      line: "I’ll wear mine today. Will the studio supply everything next week too?",
      situation: "Фартук можно использовать сейчас, но будущий список ещё не известен.",
      replies: [
        { id: "apron", line: "You don’t need to bring an apron. Let’s check the tool list separately.", next: "own-apron",
          note: "Не надо приносить фартук не значит, что приносить его нельзя. Инструменты уточняются отдельно.",
          consequence: "Сегодня используют свой фартук и выданные инструменты; фартук в следующий раз не обязателен." },
        { id: "check-list", line: "I’m not sure about the tools. Could we check the list with Lea?", next: "wait",
          note: "Не переносите правило о фартуке на инструменты без уточнения.",
          consequence: "Сэм записывает вопрос, но ещё не знает полного списка." },
      ],
    },
    supplied: { speaker: "Lea · studio host", line: "Here are your apron and tools. You’re ready to start.", situation: "Комплект студии согласован, лишние вещи отложены.", outcome: "resolved" },
    "own-apron": { speaker: "Sam · first class", line: "I’ll keep my apron on and use the studio’s tools.", situation: "Свой фартук оставили по желанию; остальное выдала студия.", outcome: "compromise" },
    wait: { speaker: "Lea · studio host", line: "I’ll check the list before you buy anything else.", situation: "Ничего покупать не решили; будущий список пока не подтверждён.", outcome: "unresolved" },
  },
} satisfies Scenario;
