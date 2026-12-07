import type { Scenario } from "./model";

/** Find a shared listening plan, split the time, or return without buying. */
export const recordFairScenario = {
  id: "record-fair", title: "Ярмарка винила: успеем послушать?", visual: "records",
  level: "B1", start: "crate",
  goal: "Покажите, где ваши вкусы и ограничения совпадают. Договоритесь, что проверить перед покупкой.",
  scenes: {
    crate: {
      speaker: "Sam · friend", line: "I listen to jazz at home. Shall we try the blue pressing?",
      situation: "У стола можно прослушивать пластинки. Вы хотите проверить одну вместе или подобрать разные жанры.",
      replies: [
        { id: "jazz", line: "So do I. Let’s hear the first track before we decide.", next: "station", note: "Listen — обычный глагол в настоящем, поэтому So do I. Вы согласны послушать, но ещё ничего не покупаете.", consequence: "Вы выбираете синее издание и подходите к проигрывателю." },
        { id: "soul", line: "I usually listen to soul instead. Could we try one track each?", next: "split", note: "Вкусы различаются. Instead выражает отличие; фраза с could сразу предлагает общий план.", consequence: "Сэм берёт джаз, вы находите соул. У каждого будет свой трек." },
      ],
    },
    station: {
      speaker: "Sam · friend", line: "I heard this album yesterday. But I can’t stay after six.",
      situation: "Сейчас без пяти шесть; можно услышать начало трека или уйти без решения.",
      replies: [
        { id: "listen", line: "So did I. Neither can I. Let’s play the first minute, then go.", next: "resolved", note: "Did соответствует heard. Neither can I повторяет ограничение без второго отрицания.", consequence: "Вы слушаете ровно минуту и уходите вовремя. Покупку можно решить позже." },
        { id: "postpone", line: "Neither can I. Let’s leave it for today.", next: "unresolved", note: "Neither can I относится к can't stay, не к heard. Следующая фраза закрывает план на сегодня.", consequence: "Прослушивания и брони нет; пластинка остаётся у продавца." },
      ],
    },
    split: {
      speaker: "Sam · friend", line: "Two listening stations are free. I can listen now, but only for two minutes.",
      situation: "Можно сравнить разные записи отдельно, а потом встретиться у выхода.",
      replies: [
        { id: "compare", line: "So can I. Let’s meet at the exit in two minutes.", next: "compromise", note: "Can сохраняется в коротком ответе. At the exit и in two minutes уточняют место и время.", consequence: "Вы слушаете разные записи и встречаетесь у выхода с двумя заметками." },
        { id: "leave", line: "I can’t listen now. Let’s come back another day.", next: "unresolved", note: "Это не согласие: полная фраза с can't честно показывает, что возможности разные.", consequence: "Станции остаются свободными для других; вы ничего не резервируете." },
      ],
    },
    resolved: { speaker: "Sam · friend", line: "I liked the opening. We’ve heard enough to compare this pressing later.", situation: "Один трек начали вместе и ушли до шести; покупку не подтвердили.", outcome: "resolved" },
    compromise: { speaker: "Sam · friend", line: "Mine was bright; yours was warmer. Let’s trade notes outside.", situation: "Послушали разные пластинки, не выдавая разные вкусы за согласие.", outcome: "compromise" },
    unresolved: { speaker: "Sam · friend", line: "No problem. Let’s check the opening hours before we come back.", situation: "Прослушивание отложено: пластинки не оплачены и не отложены.", outcome: "unresolved" },
  },
} satisfies Scenario;
