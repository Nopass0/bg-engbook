import type { Scenario } from "./model";

/** Agree on a test, reserve a remote check, or postpone without buying. */
export const monitorSwapScenario = {
  id: "monitor-swap", title: "Монитор: как договориться о проверке?", visual: "monitor",
  level: "B2", start: "workbench",
  goal: "Скажите, что предпочитаете сделать сами и какую проверку хотите поручить продавцу.",
  scenes: {
    workbench: {
      speaker: "Alex · seller", line: "The stand and power brick are included. Would you like to take it now?",
      situation: "Монитор на столе выключен. Продавец может запустить тест или прислать видео вечером.",
      replies: [
        { id: "local", line: "I’d rather test it in person before I decide.", next: "connected", note: "Test без to: проверять будете вы. Before I decide оставляет покупку открытой.", consequence: "Алекс подключает монитор и предлагает выбрать тестовое поле." },
        { id: "remote", line: "I’d rather you sent me a video first.", next: "video", note: "You sent меняет исполнителя. Прошедшая форма здесь передаёт предпочтение, а не съёмку в прошлом.", consequence: "Алекс предлагает снять короткое видео позже." },
      ],
    },
    connected: {
      speaker: "Alex · seller", line: "Here’s the grey screen. I see a dark speck. It might only be dust.",
      situation: "На сером поле видна тёмная точка. Не выдавайте догадку о её причине за результат теста.",
      replies: [
        { id: "inspect", line: "I’d rather you switched to a white test pattern before packing it.", next: "test", note: "You switched — просьба о действии другого человека сейчас. Before packing задаёт порядок.", consequence: "На белом поле точка исчезает после очистки. Вы завершаете проверку, не обещая купить." },
        { id: "decline", line: "I’d rather not decide today. Thanks for letting me check.", next: "pause", note: "Not стоит перед decide: вы сами откладываете решение.", consequence: "Брони и оплаты нет; монитор остаётся у продавца." },
      ],
    },
    video: {
      speaker: "Alex · seller", line: "I can send a clip at six. Should I put it in the box now?",
      situation: "Видео ещё не готово. Пока не нужно упаковывать монитор.",
      replies: [
        { id: "wait", line: "I’d rather you didn’t pack it yet. A grey and a white pattern would help.", next: "clip", note: "Didn’t ставим рядом с действием продавца. Вы уточнили два кадра, не заказали доставку.", consequence: "Алекс оставляет монитор на столе и обещает видео в шесть; покупка не подтверждена." },
        { id: "later", line: "I’d prefer to leave it for now. I haven’t seen it running.", next: "pause", note: "Prefer to leave описывает ваше собственное решение. For now означает «пока».", consequence: "Сделка отложена без брони, продавец не обязан присылать видео." },
      ],
    },
    test: { speaker: "Alex · seller", line: "It was dust. You’ve seen both patterns now. No need to decide on the spot.", situation: "Проверка выполнена на месте; вы можете решить позже.", outcome: "resolved" },
    clip: { speaker: "Alex · seller", line: "I’ll leave it out and send both patterns at six.", situation: "Условия видеопроверки согласованы, но видео и покупка ещё впереди.", outcome: "compromise" },
    pause: { speaker: "Alex · seller", line: "All right. I won’t reserve it or take any payment.", situation: "Договорённости о покупке и брони нет.", outcome: "unresolved" },
  },
} satisfies Scenario;
