import type { Scenario } from "./model";

export const observatoryScenario = {
  id: "observatory-night", title: "Обсерватория: оставить наблюдение или перейти в зал", level: "B1",
  visual: "observatory", start: "forecast",
  goal: "Назовите, что отменит наблюдение, и отделите запасной план от подготовки заранее.",
  scenes: {
    forecast: {
      speaker: "Ellis · guide", line: "The clouds are moving in. What should I tell the group about the dome?",
      situation: "Пока купол работает по плану. Если облачность усилится, наблюдение придётся отменить.",
      replies: [
        { id: "exception", line: "We’ll open the dome unless the clouds get thicker.", next: "choice", note: "Unless называет то, что отменит основной план, а не сигнал открыть купол.", consequence: "Гости знают, какой прогноз может изменить план." },
        { id: "reversed", line: "We’ll open the dome if the clouds get thicker.", next: "clarify", note: "If без отрицания меняет смысл: получится, что густые облака помогут открыть купол.", consequence: "Эллис замечает противоречие и не рассылает сообщение." },
      ],
    },
    clarify: {
      speaker: "Ellis · guide", line: "Did you mean we’ll close it if the clouds get thicker?",
      situation: "Исправьте исключение или оставьте решение без ясного условия.",
      replies: [
        { id: "repair", line: "Yes. We’ll open it only if the sky stays clear enough.", next: "choice", note: "Only if с положительным условием исправляет смысл: качество неба теперь задаёт допуск.", consequence: "Эллис может сообщить правило группе." },
        { id: "later", line: "I’ll decide when everyone gets here.", next: "wait", note: "When указывает срок решения, но не помогает гостям подготовиться.", consequence: "Участники приходят к куполу без объявления и ждут." },
      ],
    },
    choice: {
      speaker: "Ellis · guide", line: "The path may get dark before we finish. What should the group do now?",
      situation: "Фонари ещё можно взять у стойки. Если не хочется вести группу на террасу, доступна лекция в зале.",
      replies: [
        { id: "torch", line: "Take a torch in case the path gets dark. We can use the terrace as long as the sky stays clear.", next: "outside", note: "In case даёт действие сейчас; as long as оставляет террасу условной.", consequence: "Гости берут фонари и выходят на террасу после проверки неба." },
        { id: "indoors", line: "Let’s go ahead with the talk indoors. We can save the viewing slot for another evening.", next: "inside", note: "Go ahead with называет то, что состоится. Вы не обещаете наблюдение сегодня.", consequence: "Группа сразу идёт в зал; сеанс наблюдений переносят." },
        { id: "wait", line: "If the path gets dark, come back for a torch.", next: "wait", note: "Это реакция после события, а не подготовка: гости уже будут далеко от стойки.", consequence: "Группа останавливается у тёмной тропинки, сеанс задерживается." },
      ],
    },
    outside: { speaker: "Ellis · guide", line: "There’s a clear patch above the terrace. Let’s go out while we can.", situation: "Условие выполнено, ранняя подготовка помогла: безопасно вернулись с террасы.", outcome: "resolved" },
    inside: { speaker: "Ellis · guide", line: "Everyone’s in the hall. We’ll start the talk here and offer another viewing slot.", situation: "Вечер проходит в зале; телескоп переносится на другую дату.", outcome: "compromise" },
    wait: { speaker: "Ellis · guide", line: "We need to stop here. Some visitors don’t know where to go.", situation: "Группа ждёт нового объявления. Попробуйте вернуться и дать условие и шаг заранее.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
