import type { Scenario } from "./model";

/** Practice clarifying an existing reservation before the desk closes. */
export const hotelScenario = {
  id: "hotel-after-midnight",
  title: "Отель: заселиться после полуночи",
  level: "A2–B1",
  goal: "Сообщить о задержке, договориться о входе и перепроверить инструкцию.",
  visual: "hotel",
  start: "call",
  scenes: {
    call: {
      speaker: "Maya · front desk",
      line: "Good evening, North Pier Hotel. How can I help?",
      situation: "Вы звоните до закрытия стойки. На телефоне открыто подтверждение HN42.",
      replies: [
        { id: "clear", line: "My booking reference is HN42. I expect to arrive around twelve twenty a.m.", next: "closed", consequence: "Майя находит бронь на нужную ночь и объясняет, что изменится после одиннадцати.", note: "Номер, примерное время и a.m. помогают быстро найти заказ и не перепутать полдень с ночью." },
        { id: "vague", line: "I’ll be there later. Bye!", next: "uncertain", consequence: "Майя останавливает разговор и просит уточнить, кто вы и когда ждать.", note: "Later не даёт ни времени, ни способа найти вашу бронь." },
      ],
    },
    uncertain: {
      speaker: "Maya · front desk",
      line: "Could you tell me your booking reference and when you’ll arrive?",
      situation: "Бронь ещё не найдена. Можно восстановить разговор.",
      replies: [
        { id: "recover", line: "Of course. It’s HN42. I should be there around twenty past midnight.", next: "closed", consequence: "Майя находит заказ и называет условие доступа.", note: "Twenty past midnight однозначно указывает на 00:20." },
        { id: "leave", line: "I don’t know. I’ll just try the main door.", next: "unresolved", consequence: "Стойка не может подтвердить заселение, а главный вход ночью закрывается.", note: "Just try не подтверждает способ входа. Лучше назвать бронь и спросить, что делать после полуночи." },
      ],
    },
    closed: {
      speaker: "Maya · front desk",
      line: "We can hold your room, but the front desk closes at eleven.",
      situation: "Номер сохранён, но обычный вход к приезду закрыт.",
      replies: [
        { id: "ask", line: "If I arrive after midnight, how do I get in?", next: "entry", consequence: "Майя объясняет, где дежурный сможет вас встретить.", note: "В условии — If I arrive, а how do I get in? спрашивает о конкретном действии." },
        { id: "assume", line: "Great. I’ll come to the main desk at midnight.", next: "compromise", consequence: "Майя повторяет, что стойка закрыта, и предлагает связаться с ночным администратором отдельно.", note: "Hold your room означает сохранить номер, а не оставить стойку открытой." },
      ],
    },
    entry: {
      speaker: "Maya · front desk",
      line: "Use the side entrance and ring the bell. The night manager will let you in.",
      situation: "Вы услышали два действия: боковой вход и звонок.",
      replies: [
        { id: "readback", line: "Let me check: the side entrance, then ring the bell, right?", next: "resolved", consequence: "Майя подтверждает оба шага и отмечает время в брони.", note: "Повторение двух действий даёт сотруднику возможность исправить неточность." },
        { id: "miss", line: "So I just walk in through the main door?", next: "compromise", consequence: "Администратор поправляет вас; для инструкций понадобится ещё один звонок ночному сотруднику.", note: "Main и side entrance — разные двери. Лучше повторить ключевые слова из полученной инструкции." },
      ],
    },
    resolved: { speaker: "Maya · front desk", line: "That’s right. We’ll expect you around twelve twenty.", situation: "Номер и порядок входа подтверждены.", outcome: "resolved" },
    compromise: { speaker: "Maya · front desk", line: "The main door will be locked. Please call the night manager for directions.", situation: "Номер остаётся за вами, но путь нужно уточнить отдельно.", outcome: "compromise" },
    unresolved: { speaker: "Maya · front desk", line: "I can’t confirm late check-in without your booking details.", situation: "Заселение не подтверждено. Переиграйте звонок с номером брони.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
