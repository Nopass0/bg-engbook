import type { Scenario } from "./model";

/** A valid forest turn, an agreed bridge detour, or a stopped illegal move. */
export const lanternTrailScenario = {
  id: "lantern-trail", title: "Lantern Trail: объясните правила за столом", visual: "lantern",
  level: "B1", start: "setup", goal: "Исправьте путаницу в правилах и проведите новичка по разрешённой тропе.",
  scenes: {
    setup: {
      speaker: "Lina · host", line: "I’ve put my piece on the board. Can I move now?",
      situation: "Перед движением обязательно берут одну карту. На ней обозначен мост или лес.",
      replies: [
        { id:"draw", line:"Not yet. You have to draw one card first.", next:"forest",
          note:"Have to описывает обязательное начало хода. First подчёркивает порядок.",
          consequence:"Лина тянет карту леса и останавливается на клетке подсказки." },
        { id:"ask", line:"Do you want me to show you the river on the practice board first?", next:"river",
          note:"Show you предлагает демонстрацию; practice board отделяет её от настоящего хода.",
          consequence:"Вы откладываете настоящий ход и разыгрываете переправу на учебной карте." },
      ],
    },
    forest: {
      speaker:"Lina · host", line:"Do I have to spend a token to stay on this square?",
      situation:"Подсказка стоит жетон, но без подсказки тоже можно закончить ход.",
      replies:[
        { id:"optional", line:"You don’t have to spend one. You can save it for later.", next:"camp",
          note:"Don’t have to оставляет выбор; can явно разрешает сохранить жетон.",
          consequence:"Лина идёт по лесу и сохраняет жетон для следующего раунда." },
        { id:"detour", line:"You can save it and try the bridge on your next turn.", next:"later",
          note:"Can предлагает другой легальный план. On your next turn уточняет, когда.",
          consequence:"Сейчас Лина остаётся в лесу и планирует мост на следующий ход." },
      ],
    },
    river: {
      speaker:"Lina · host", line:"Can I cross here? I can see the camp on the other side.",
      situation:"Здесь река без моста. На учебной карте можно показать мост выше по течению.",
      replies:[
        { id:"stop", line:"You mustn’t cross here. You can take the bridge upstream.", next:"later",
          note:"Mustn’t запрещает переправу в этом месте; can даёт рабочую альтернативу.",
          consequence:"Лина находит мост и понимает, как обойти реку в настоящем ходе." },
        { id:"mix", line:"You don’t have to cross at the bridge.", next:"reset",
          note:"Don’t have to делает мост необязательным и не передаёт запрет.",
          consequence:"Лина ведёт фишку прямо через реку. Ведущий останавливает учебный ход." },
      ],
    },
    camp:{speaker:"Lina · host",line:"I’ll keep the token. My forest turn is done.",situation:"Верный лесной ход завершён без траты жетона.",outcome:"resolved"},
    later:{speaker:"Lina · host",line:"I’ll use the bridge rather than cross here.",situation:"Вы нашли легальный объезд; фишка не пересекает реку вне моста.",outcome:"compromise"},
    reset:{speaker:"Lina · host",line:"Oh, I thought the bridge was optional. Can we try that again?",situation:"Ход остановлен. Вернитесь и сформулируйте запрет явно.",outcome:"unresolved"},
  },
} satisfies Scenario;
