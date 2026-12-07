import type { Scenario } from "./model";

/** Leave with a suitable pot, borrow a jar, or return after measuring the shelf. */
export const plantSwapScenario = {
  id: "plant-swap", title: "Обмен растениями: горшок или банка?", level: "B1", visual: "plants",
  goal: "Назовите препятствие, проверьте подходящий вариант и озвучьте следующий шаг.", start: "booth",
  scenes: {
    booth: {
      speaker: "Lina · volunteer", line: "Your shelf is eighteen centimetres wide. The large pot is twenty-five across.",
      situation: "Через полчаса стойку закроют. Есть маленький горшок и банка, которую можно взять на день.",
      replies: [
        { id: "small", line: "The large pot is too wide for the shelf. Could I see the smaller one?", next: "small-pot",
          note: "Too wide сразу называет препятствие. Too и very не взаимозаменяемы: very только усиливает признак.",
          consequence: "Лина достаёт горшок шириной 14 см и проверяет запас грунта." },
        { id: "jar", line: "I’m not sure the shelf is wide enough. Can I take the cutting in a jar instead?", next: "borrow",
          note: "Wide enough описывает допустимую ширину, instead предлагает альтернативу без обещания пересадить сейчас.",
          consequence: "Лина ставит банку справа и объясняет, когда её можно вернуть." },
      ],
    },
    "small-pot": {
      speaker: "Lina · volunteer", line: "The small pot is fourteen centimetres wide. We have enough potting mix for one pot.",
      situation: "Маленький горшок помещается, но может оказаться, что вы перепутали размеры двух полок.",
      replies: [
        { id: "take", line: "The shelf is wide enough for that one. I’ll take it, thanks.", next: "take-home",
          note: "После прилагательного wide стоит enough. That one ссылается именно на меньший горшок.",
          consequence: "Вы забираете черенок в маленьком горшке и используете одну порцию грунта." },
        { id: "measure", line: "I’m not sure it’s wide enough. I’ll measure again before I take a pot.", next: "return-later",
          note: "Not sure + wide enough оставляет сомнение, а не утверждает, что горшок точно не подходит.",
          consequence: "Горшок остаётся на стойке, вы записываете ширину и уходите без брони." },
      ],
    },
    borrow: {
      speaker: "Lina · volunteer", line: "The jar is narrow enough for the shelf. Can you bring it back tomorrow?",
      situation: "Банка решает вопрос ширины на сегодня, но её нужно вернуть завтра.",
      replies: [
        { id: "borrow-it", line: "Yes. I have enough time to repot it tonight. I’ll bring the jar back tomorrow.", next: "borrowed",
          note: "Enough time говорит о достаточном количестве времени; tomorrow подтверждает срок возврата.",
          consequence: "Вы забираете банку на один день; горшок и грунт остаются на обмене." },
        { id: "no-time", line: "I don’t have enough time to repot it tonight. I’ll come back another day.", next: "return-later",
          note: "Перед существительным time ставим enough. Не обещайте возврат, если не успеете.",
          consequence: "Банку не выдавали, черенок остаётся у Лины. Договорённости на сегодня нет." },
      ],
    },
    "take-home": { speaker: "Lina · volunteer", line: "Here’s the smaller pot. It’s narrow enough for your shelf.", situation: "Вы ушли с подходящим горшком и черенком, возвращать ничего не нужно.", outcome: "resolved" },
    borrowed: { speaker: "Lina · volunteer", line: "Here’s the jar. Please bring it back tomorrow.", situation: "Вы взяли черенок в банке на день, горшок выберете позже.", outcome: "compromise" },
    "return-later": { speaker: "Lina · volunteer", line: "No problem. Bring your measurements next time.", situation: "Ни горшок, ни банка не выданы. Можно вернуться после замера.", outcome: "unresolved" },
  },
} satisfies Scenario;
