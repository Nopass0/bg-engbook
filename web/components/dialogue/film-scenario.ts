import type { Scenario } from "./model";

export const filmScenario = {
  id: "film-night", title: "Киновечер: найти подходящий сеанс", level: "B1–B2",
  visual: "film", start: "lobby",
  goal: "Выберите нужный фильм по признаку, затем расскажите о названном сеансе.",
  scenes: {
    lobby: {
      speaker: "Ari · ticket desk", line: "The two films start at the same time. Only one is subtitled. Which screening shall I book?",
      situation: "Название вы не запомнили. Выберите фильм по английским субтитрам.",
      replies: [
        { id: "choose", line: "We’d like the film that has English subtitles, please.", next: "confirm",
          note: "Часть с that определяет нужный фильм. Запятые не нужны; that выполняет действие has.",
          consequence: "Ари находит Lantern Street и спрашивает, как вы объясните выбор остальным." },
        { id: "unclear", line: "We’d like the film. It has subtitles, I think.", next: "repair",
          note: "Здесь ещё не ясно, какой фильм означает the film. Скажите the film that has English subtitles.",
          consequence: "Ари оставляет обе брони незаполненными и показывает две афиши." },
      ],
    },
    repair: {
      speaker: "Ari · ticket desk", line: "Right, let’s check the programme. One of these comes with English subtitles.",
      situation: "Можно попросить подходящего волонтёра или задержать бронь.",
      replies: [
        { id: "volunteer", line: "Could I ask the volunteer who has the programme?", next: "confirm",
          note: "Who has the programme выбирает одного волонтёра. Нельзя убрать who: здесь это подлежащее.",
          consequence: "Волонтёр сверяет язык субтитров и показывает стойку Lantern Street." },
        { id: "leave", line: "Let’s hold off until I can ask the rest of the group.", next: "waiting",
          note: "Так можно честно отложить заказ. Вы ещё не выбрали фильм и не обещали места.",
          consequence: "Заказ не оформлен; группа должна решить, пока ещё есть места." },
      ],
    },
    confirm: {
      speaker: "Ari · ticket desk", line: "Lantern Street. It’s at seven. Need a quick line for the group chat?",
      situation: "Название уже известно. Добавьте справку или сообщите только время.",
      replies: [
        { id: "detail", line: "Lantern Street, which has English subtitles, starts at seven.", next: "ready",
          note: "Which добавляет справку о названном фильме. Между запятыми нельзя заменить which на that.",
          consequence: "Группа видит название, субтитры и время; Ари оформляет места." },
        { id: "short", line: "The film we booked starts at seven. I’ll send the title in a minute.", next: "short-note",
          note: "В we booked местоимение было бы объектом и его можно опустить. Время понятно, название ещё нужно прислать.",
          consequence: "Места забронированы, но группе понадобится второе сообщение." },
      ],
    },
    ready: { speaker: "Ari · ticket desk", line: "Perfect. Here’s your seat reservation for Lantern Street.", situation: "Бронь есть, группа получила все три детали одним сообщением.", outcome: "resolved" },
    "short-note": { speaker: "Ari · ticket desk", line: "You’re booked. Don’t forget to send them the title.", situation: "Показ забронирован, чату пока известно только время.", outcome: "compromise" },
    waiting: { speaker: "Ari · ticket desk", line: "All right. I can’t hold seats without a reservation.", situation: "Решение отложили. Свободные места не закреплены.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
