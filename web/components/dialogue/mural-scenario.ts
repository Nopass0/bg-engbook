import type { Scenario } from "./model";

/** Practise proposing an option, naming an owner, and agreeing on a next step. */
export const muralScenario = {
  id: "mural-planning", title: "Дворовая роспись: какой будет первый шаг?",
  level: "B1", visual: "mural", start: "wall",
  goal: "Согласуйте небольшой тест, бумажный макет или перенос работы.",
  scenes: {
    wall: {
      speaker: "Maya · mural team",
      line: "I like both colours, but they may look different on the bricks. What do you suggest?",
      situation: "Свободен только маленький участок; эскиз ещё можно изменить.",
      replies: [
        { id: "test", line: "I suggest testing two colours first.", next: "supplies",
          note: "Suggest + testing называет действие, не назначая исполнителя.",
          consequence: "Майя предлагает выбрать, кто принесёт образцы." },
        { id: "paper", line: "How about making a paper mock-up first?", next: "sketch",
          note: "How about + making предлагает другой способ, а не объявляет решение.",
          consequence: "Майя раскладывает эскиз и ищет образцы для бумажного макета." },
      ],
    },
    supplies: {
      speaker: "Jon · mural team",
      line: "Maya can get the samples. Do we have enough time for a test patch?",
      situation: "Выкрас возможен, если сначала принести образцы; всю стену сегодня не распишут.",
      replies: [
        { id: "assign", line: "I suggest that Maya bring the samples. Let’s start with the lower corner.", next: "test-done",
          note: "В that-части есть подлежащее Maya, а bring остаётся базовой формой. Let’s включает говорящего.",
          consequence: "Майя приносит образцы, группа проверяет два цвета в нижнем углу." },
        { id: "wait", line: "I suggest not starting until everyone is here.", next: "wait-done",
          note: "Not + starting отрицает предлагаемое действие, а не саму готовность обсуждать.",
          consequence: "Сегодня краску не открывают; команда договаривается вернуться завтра." },
      ],
    },
    sketch: {
      speaker: "Maya · mural team",
      line: "A paper mock-up works for me. Who should bring the samples, and what do we do first?",
      situation: "Можно начать с обратимого макета или подождать всю команду.",
      replies: [
        { id: "mockup", line: "I suggest that Jon bring the samples. Let’s compare them on paper.", next: "paper-done",
          note: "That Jon bring явно назначает исполнителя; let’s + compare переводит план в совместный шаг.",
          consequence: "Команда делает бумажный макет; краска на стене остаётся нетронутой." },
        { id: "postpone", line: "I suggest waiting until the other volunteers arrive.", next: "wait-done",
          note: "Waiting обозначает само предлагаемое действие. Имя исполнителя не нужно.",
          consequence: "Эскиз оставляют, а проект пока не запускают." },
      ],
    },
    "test-done": { speaker: "Maya · mural team", line: "The blue reads well on the bricks. Let’s keep it.", situation: "Есть результат пробного выкраса; вся стена ещё не окрашена.", outcome: "resolved" },
    "paper-done": { speaker: "Jon · mural team", line: "The paper mock-up is ready. We can scale it up next time.", situation: "Есть согласованный бумажный вариант, но цвета ещё не проверяли на стене.", outcome: "compromise" },
    "wait-done": { speaker: "Maya · mural team", line: "All right. I’ll put the samples away for now.", situation: "Работа отложена; ни выкрас, ни макет не сделаны.", outcome: "unresolved" },
  },
} satisfies Scenario;
