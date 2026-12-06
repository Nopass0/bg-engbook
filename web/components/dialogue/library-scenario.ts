import type { Scenario } from "./model";

export const libraryScenario = {
  id: "library-renewal", title: "В библиотеке: успеть сдать книгу", level: "A2–B1",
  visual: "library", start: "desk",
  goal: "Получите точный срок возврата или договоритесь, где дочитать книгу.",
  scenes: {
    desk: {
      speaker: "Alex · librarian", line: "Your guide is due on Friday. Can I help?",
      situation: "Книга нужна во вторник. Пока неизвестно, можно ли её продлить.",
      replies: [
        { id: "renew", line: "Could I renew the loan for another week?", next: "copies", note: "For называет длительность. Новую точную дату ещё нужно подтвердить.", consequence: "Алекс проверяет бронирования и находит два варианта." },
        { id: "assume", line: "I’ll return it until Tuesday, then.", next: "repair", note: "Until не задаёт крайний срок для возврата; кроме того, продление ещё не согласовано.", consequence: "Алекс переспрашивает: держать книгу или сдать во вторник?" },
      ],
    },
    repair: {
      speaker: "Alex · librarian", line: "Do you need to keep it until Tuesday? I haven’t renewed it yet.",
      situation: "Уточните просьбу либо уйдите со старой квитанцией.",
      replies: [
        { id: "clarify", line: "Yes. Can I keep it until Tuesday, please?", next: "copies", note: "Keep until описывает период, а Can I…? спрашивает разрешение.", consequence: "Алекс проверяет, свободен ли экземпляр." },
        { id: "leave", line: "Never mind, I’ll check later.", next: "old", note: "Обещание проверить позже не меняет срок. Опираться нужно на старую квитанцию.", consequence: "Продление не оформлено." },
      ],
    },
    copies: {
      speaker: "Alex · librarian", line: "I can renew this copy until Tuesday at six, or you can use a reference copy here on Tuesday.",
      situation: "Можно взять книгу домой до шести либо сдать её в пятницу и дочитать в зале во вторник.",
      replies: [
        { id: "deadline", line: "Please renew it. I’ll return it by six on Tuesday.", next: "renewed", note: "By six — не позже шести. Вы подтвердили число и час, а не только день.", consequence: "В новой квитанции вторник, 18:00." },
        { id: "room", line: "I’ll return this one by Friday and use the reference copy here on Tuesday.", next: "reading", note: "By обозначает срок сдачи, on — конкретный день визита.", consequence: "Срок не меняется, но есть подтверждённый способ дочитать." },
      ],
    },
    renewed: { speaker: "Alex · librarian", line: "Done. Your new deadline is Tuesday at six p.m.", situation: "Продление подтверждено на квитанции.", outcome: "resolved" },
    reading: { speaker: "Alex · librarian", line: "That works. Ask for the reference copy when you come in.", situation: "Экземпляр останется в зале, а вы вернёте свой по старому сроку.", outcome: "compromise" },
    old: { speaker: "Alex · librarian", line: "No problem. The book is still due on Friday.", situation: "Новую договорённость не оформили, старый срок действует.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
