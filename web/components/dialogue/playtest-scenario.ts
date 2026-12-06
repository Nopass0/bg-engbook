import type { Scenario } from "./model";

export const playtestScenario = {
  id: "playtest-feedback", title: "Плейтест: заметили ли игроки выход?", level: "B1", visual: "playtest", start: "brief",
  goal: "Отделите наблюдение от цели и предложите проверку, которую команда может повторить.",
  scenes: {
    brief: {
      speaker: "Mina · playtest lead", line: "What happened on the first run? Did everybody notice the alarm?",
      situation: "Двое из трёх не заметили сигнал выхода. Обновлённую сборку ещё не запускали.",
      replies: [
        { id: "result", line: "The alarm was so quiet that two testers missed it.", next: "patch", note: "So quiet that связывает степень признака и наблюдавшийся эффект.", consequence: "Мина записывает результат первого прогона, не переносит его на всех игроков." },
        { id: "guess", line: "The new captions were so clear that everyone read them.", next: "repair", note: "Форма возможна, но это утверждение о результате, которого пока не наблюдали.", consequence: "Мина спрашивает, откуда взялся второй прогон." },
      ],
    },
    repair: {
      speaker: "Mina · playtest lead", line: "Do you mean people read the captions, or that we added them to help?",
      situation: "Отметьте, что вторую сборку не проверяли, либо закончите слишком общим ответом.",
      replies: [
        { id: "precise", line: "We added captions so that players could follow the alarm. We haven’t retested yet.", next: "patch", note: "В первой части цель, а во второй уточняется, что данных о результате ещё нет.", consequence: "Мина исправляет отчёт и обсуждает повтор." },
        { id: "vague", line: "It should just work now.", next: "deferred", note: "Should выражает ожидание, а не доказательство; добавьте конкретную проверку.", consequence: "В команде остаётся только предположение, результат не отмечен." },
      ],
    },
    patch: {
      speaker: "Mina · playtest lead", line: "We have fifteen minutes. What should we check before we write the release note?",
      situation: "Можно повторить тот же маршрут с одним изменением или перенести проверку, обозначив риск.",
      replies: [
        { id: "retest", line: "Let’s repeat the same route to check whether players notice the new captions.", next: "measured", note: "To check обозначает цель теста; whether оставляет оба результата возможными.", consequence: "Те же условия позволяют сравнить два прогона." },
        { id: "defer", line: "Let’s leave it out of the release note so that we don’t promise an untested fix.", next: "queued", note: "So that … don’t объясняет, зачем отложить обещание, не отрицая ценность правки.", consequence: "Правка ждёт отдельного прогона и не выдаётся за законченный результат." },
        { id: "bundle", line: "Let’s change the sound, colours and timing at the same time.", next: "deferred", note: "Фраза задаёт действие, но теперь результат сложнее связать с одной правкой.", consequence: "Даже если кто-то увидит выход, причина останется непроверенной." },
      ],
    },
    measured: { speaker: "Mina · playtest lead", line: "This time all three noticed the exit cue. We can report that, with the sample size.", situation: "В повторном прогоне подписи заметили трое из троих. В отчёте сохранён размер тестовой группы.", outcome: "resolved" },
    queued: { speaker: "Mina · playtest lead", line: "I’ll mark it as pending and keep a retest on tomorrow’s list.", situation: "Тест перенесён, пользователям не обещают проверенный эффект.", outcome: "compromise" },
    deferred: { speaker: "Mina · playtest lead", line: "We can’t say what helped yet. We need a clearer test.", situation: "Нет проверенного вывода. Вернитесь к наблюдению и меняйте по одному параметру.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
