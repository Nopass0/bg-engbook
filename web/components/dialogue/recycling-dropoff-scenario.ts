import type { Scenario } from "./model";

/** One recycling visit, with separate permission, fallback, and refusal outcomes. */
export const recyclingDropoffScenario = {
  id: "recycling-dropoff", title: "Пункт приёма: куда отнести коробку?", visual: "recycling",
  level: "B1", start: "desk",
  goal: "Попросите показать отсек, уточните разрешение для себя и не оставляйте вещи без ответа.",
  scenes: {
    desk: {
      speaker: "Morgan · staff", line: "Hi. We have a cardboard bay and a mixed-recycling bay. What have you brought?",
      situation: "У вас пустая картонная коробка и пакет со смешанным содержимым. Вывеска не объясняет, что делать с пакетом.",
      replies: [
        { id: "cardboard", line: "Would you mind showing me the cardboard bay?", next: "cardboard", note: "Showing: действие просите выполнить собеседника. Это ещё не разрешение оставить коробку у стойки.", consequence: "Морган показывает отсек для картона и замечает, что коробка не проходит в щель." },
        { id: "mixed", line: "Would you mind if I checked the list for mixed recycling?", next: "mixed", note: "If I checked: действие ваше, прошедшая форма относится к текущей просьбе.", consequence: "Морган показывает список и уточняет, что неизвестное содержимое здесь не принимают." },
      ],
    },
    cardboard: {
      speaker: "Morgan · staff", line: "The box won’t fit as it is. The flat cardboard goes through this slot.",
      situation: "Рядом есть стол. Вы можете спросить разрешение сложить здесь коробку или забрать её с собой.",
      replies: [
        { id: "flatten", line: "Would you mind if I flattened it on this table?", next: "resolved", note: "Вы сами складываете коробку: if I flattened. После No, not at all сотрудник говорит, что именно можно сделать.", consequence: "Сотрудник разрешает использовать стол. Пустой картон можно сдать через щель." },
        { id: "leave", line: "Thanks. I’ll take it back home for now.", next: "unresolved", note: "For now обозначает временное решение. Это не просьба оставить вещь без разрешения.", consequence: "Коробка остаётся у вас. На площадке ничего не оставлено." },
      ],
    },
    mixed: {
      speaker: "Morgan · staff", line: "I can take clean cardboard, but I can’t take the bag without checking what’s inside.",
      situation: "Вы не обязаны оставлять всё сразу. Можно отдельно сдать картон и показать список дома.",
      replies: [
        { id: "separate", line: "Would you mind if I dropped off just the cardboard today?", next: "compromise", note: "If I dropped off: разрешение для вас. Just the cardboard точно ограничивает, что вы оставляете.", consequence: "Картон принимают отдельно. Смешанный пакет остаётся у вас до проверки." },
        { id: "take-home", line: "I see. I’ll take it all back home and check the list.", next: "unresolved", note: "Ясный ответ подтверждает, что вы поняли ограничение, не выдавая его за правило всех пунктов.", consequence: "Вы уходите со всеми вещами; сотрудник ничего не принял." },
      ],
    },
    resolved: { speaker: "Morgan · staff", line: "No, not at all. Go ahead and use the table. Then put the cardboard in here.", situation: "Коробка сложена и принята. Ответ No не был запретом.", outcome: "resolved" },
    compromise: { speaker: "Morgan · staff", line: "No, not at all. Leave the cardboard by the sign and take the bag with you.", situation: "Принят только картон. Согласовано, где оставить его и что забрать обратно.", outcome: "compromise" },
    unresolved: { speaker: "Morgan · staff", line: "That’s fine. Take the items with you and check the list first.", situation: "Ничего не сдано. Вы не оставили вещи в неподтверждённом месте.", outcome: "unresolved" },
  },
} satisfies Scenario;
