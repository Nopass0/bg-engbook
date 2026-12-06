import type { Scenario } from "./model";

export const museumScenario = {
  id: "museum-source-check", title: "Музей: записать аудиогид о компасе", level: "B1",
  goal: "Сошлитесь на этикетку, перескажите слова Маи и не выдайте версию о пилоте за подтверждённый факт.",
  visual: "museum", start: "label",
  scenes: {
    label: {
      speaker: "Jules · audio editor", line: "What does the label actually say about the compass?",
      situation: "На этикетке написано, что компас поступил в музей в 1924 году. Даты изготовления нет.",
      replies: [
        { id: "attribute", line: "According to the gallery label, the compass arrived in 1924.", next: "donor", note: "According to указывает источник; arrived говорит о поступлении, не о создании.", consequence: "Джулс сохраняет эту строку и просит уточнить историю дарителя." },
        { id: "invent", line: "According to the label, it was made in 1924.", next: "correct", note: "Даже точный год вводит в заблуждение, если приписать ему другое событие.", consequence: "Джулс ставит запись на паузу и возвращает этикетку на сверку." },
      ],
    },
    correct: {
      speaker: "Jules · audio editor", line: "Was it made in 1924, or did it arrive in 1924?",
      situation: "У вас есть возможность исправить реплику, не меняя достоверный год.",
      replies: [
        { id: "repair", line: "It arrived in 1924. The label doesn’t say when it was made.", next: "donor", note: "Две короткие фразы отделяют известное от неизвестного.", consequence: "Ошибка исправлена, обсуждение продолжается." },
        { id: "insist", line: "Let’s keep the line about when it was made.", next: "hold", note: "Keep the line — оставить реплику. Здесь это оставит непроверенный факт в тексте.", consequence: "Редактор блокирует выпуск на фактчек." },
      ],
    },
    donor: {
      speaker: "Jules · audio editor", line: "And what did Maya tell your group about the donor?",
      situation: "Мая сказала группе, что имя дарителя неизвестно. В записке есть лишь предположение о прежнем владельце.",
      replies: [
        { id: "version", line: "Maya told us that the donor was unknown. A note says that it might have belonged to a pilot.", next: "record", note: "Told us показывает адресата. Might have belonged оставляет версию версией.", consequence: "В запись войдут и слова Маи, и явно отмеченная версия из записки." },
        { id: "omit", line: "Maya said that the donor was unknown. Let’s leave the pilot story out for now.", next: "short", note: "Said передаёт содержание без адресата. For now оставляет возможность пересмотреть решение.", consequence: "Редактор сдаёт короткую запись без истории о пилоте." },
        { id: "overstate", line: "Maya told us that a pilot donated it.", next: "hold", note: "Вы поменяли не только уверенность, но и роль: прежний владелец и даритель не обязательно один человек.", consequence: "Редактор не публикует запись, пока источники не сверят." },
      ],
    },
    record: { speaker: "Jules · audio editor", line: "Good. We’ll record the label and add the pilot story as an unconfirmed possibility.", situation: "Полный аудиогид готов к записи; обе версии ясно атрибутированы.", outcome: "resolved" },
    short: { speaker: "Jules · audio editor", line: "Good. The short track is ready. We can add the story if we find a better source.", situation: "Короткая версия готова к выпуску без версии о пилоте.", outcome: "compromise" },
    hold: { speaker: "Jules · audio editor", line: "Let’s hold the recording until we’ve checked the source.", situation: "Запись задержана: выбранная реплика не подтверждается источником.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
