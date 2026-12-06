import type { Scenario } from "./model";

export const studioScenario = {
  id: "studio-lost-property", title: "Мастерская: чья синяя тетрадь?", level: "B1",
  visual: "studio", start: "desk",
  goal: "Сначала выясните, нашли ли тетрадь. Затем подтвердите приметы или договоритесь, что делать дальше.",
  scenes: {
    desk: {
      speaker: "Nora · studio assistant", line: "Hi! Are you looking for something?",
      situation: "Синяя тетрадь пропала после занятия. На стойке лежат две похожие.",
      replies: [
        { id: "ask", line: "Do you know if anyone handed in a blue sketchbook?", next: "labels", note: "If задаёт вопрос «да или нет». Внутри остаётся anyone handed, без did.", consequence: "Нора показывает две найденные тетради и просит назвать приметы." },
        { id: "jump", line: "Could you tell me where is my sketchbook?", next: "repair", note: "После where нужен порядок my sketchbook is. Сотрудник пока даже не знает, какую вещь искать.", consequence: "Нора уточняет, какая именно тетрадь пропала." },
      ],
    },
    repair: {
      speaker: "Nora · studio assistant", line: "Could you describe it? We found two blue ones.",
      situation: "Назовите примету или остановитесь, не забирая чужую тетрадь.",
      replies: [
        { id: "band", line: "Mine has a yellow elastic band. Do you know if either one has that?", next: "labels", note: "Either one — одна из двух; после if подлежащее раньше глагола.", consequence: "Жёлтая резинка сужает поиск. Нора достаёт нужную тетрадь для сверки." },
        { id: "leave", line: "I’m not sure which one is mine. I’ll check my photo first.", next: "wait", note: "Which one is mine сохраняет порядок: which one и так подлежащее.", consequence: "Тетради остаются на стойке. Вы вернётесь с фотографией." },
      ],
    },
    labels: {
      speaker: "Nora · studio assistant", line: "One has a yellow elastic band. What should I look for on the label?",
      situation: "Тетрадь похожа на вашу. Убедитесь по инициалам; если не помните их, можно попросить отложить вещь, не забирая.",
      replies: [
        { id: "verify", line: "Could you tell me what initials are on the label? Mine are M. K.", next: "found", note: "What initials здесь подлежащее. Не нужна дополнительная перестановка. Две приметы подтверждают владельца.", consequence: "Инициалы совпали. Нора отдаёт тетрадь." },
        { id: "hold", line: "Could you tell me when you open tomorrow? I can bring a photo.", next: "hold", note: "После when: you open, а не do you open. Вы предлагаете надёжную сверку.", consequence: "Нора оставляет тетрадь у стойки до завтра и подтверждает время." },
      ],
    },
    found: { speaker: "Nora · studio assistant", line: "M. K. and a yellow band. This one is yours.", situation: "Обе приметы совпали, тетрадь у вас.", outcome: "resolved" },
    hold: { speaker: "Nora · studio assistant", line: "We open at nine. I’ll keep it at the desk until you bring the photo.", situation: "Тетрадь отложена; её ещё не выдали.", outcome: "compromise" },
    wait: { speaker: "Nora · studio assistant", line: "Of course. We won’t give it to anyone without checking.", situation: "Вещь пока не опознана. Можно вернуться на шаг назад и назвать примету.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
