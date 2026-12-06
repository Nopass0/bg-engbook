import type { Scenario } from "./model";

export const nightBusScenario = {
  id: "night-bus", title: "На остановке: найти ночной маршрут", level: "A2",
  goal: "Уточните направление, время отправления и остановку, где нужно выйти.",
  visual: "transit", start: "closed",
  scenes: {
    closed: {
      speaker: "Lee · station staff",
      line: "The number 24 isn’t running tonight. Where are you going?",
      situation: "23:05. Вы у Depot и хотите доехать до гостиницы возле Market Square.",
      replies: [
        { id: "destination", line: "To Market Square, please. Does the N8 go there?", next: "north",
          note: "Does + the N8 + go: после does глагол без -s.", consequence: "Сотрудник подтверждает направление и время ночного автобуса." },
        { id: "direction", line: "Which way does the 31 go?", next: "library",
          note: "Which way спрашивает направление, не остановку для выхода.", consequence: "Маршрут 31 довезёт до Library; оттуда можно продолжить поездку." },
        { id: "wait", line: "I’ll just wait for the 24.", next: "stuck",
          note: "Isn’t running tonight означает, что рейсов этого маршрута сегодня ночью не будет.", consequence: "Вы остаётесь у остановки отменённого автобуса." },
      ],
    },
    north: {
      speaker: "Lee · station staff",
      line: "Yes. It leaves from Stop B at eleven twenty. The ride takes fifteen minutes.",
      situation: "N8 идёт напрямую. Уточните, где выйти.",
      replies: [
        { id: "off", line: "Thanks. Where do I get off?", next: "direct",
          note: "Get off — выйти из автобуса. Stop B — место посадки, не выхода.", consequence: "Вы отделили отправление от остановки у гостиницы." },
        { id: "repeat", line: "So the number 24 leaves at eleven twenty?", next: "stuck",
          note: "Время относится к N8, а не к 24. Повторите номер вместе со временем.", consequence: "Вы не подтвердили ни правильный маршрут, ни место посадки." },
      ],
    },
    library: {
      speaker: "Lee · station staff",
      line: "The 31 leaves from Stop A at eleven ten. It goes to Library, not Market Square.",
      situation: "До Library можно доехать раньше, но там нужна пересадка.",
      replies: [
        { id: "change", line: "Where do I change buses for Market Square?", next: "change-at-library",
          note: "Change buses — сменить автобус, не просто выйти. At Library отвечает на where.", consequence: "Вы получили номер следующего автобуса и место пересадки." },
        { id: "assume", line: "Great. I’ll stay on the 31 until Market Square.", next: "stuck",
          note: "Not Market Square исключает поездку до площади на этом же автобусе.", consequence: "Если не пересесть, вы не попадёте на нужную площадь." },
      ],
    },
    direct: { speaker: "Lee · station staff", line: "Get off at Market Square. The hotel is an eight-minute walk from there.", situation: "Вы знаете номер, время, место посадки и название остановки для выхода.", outcome: "resolved" },
    "change-at-library": { speaker: "Lee · station staff", line: "Get off at Library and take the N5 at eleven twenty-five. It goes to Market Square.", situation: "Маршрут с пересадкой подтверждён. Вы не путаете два автобуса.", outcome: "compromise" },
    stuck: { speaker: "Lee · station staff", line: "Check the route number again before you get on.", situation: "Маршрут пока не выбран. Вернитесь к табло и спросите о конкретном автобусе.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
