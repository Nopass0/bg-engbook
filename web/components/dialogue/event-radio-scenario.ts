import type { Scenario } from "./model";

/** Relay a request and keep the entrance instruction separate from its status. */
export const eventRadioScenario = {
  id: "event-radio", title: "Рация: что услышал волонтёр у входа?", visual: "radio",
  level: "B1", start: "tent",
  goal: "Передайте просьбу про браслеты и не потеряйте запрет открывать боковой вход.",
  scenes: {
    tent: {
      speaker: "Ben · entrance", line: "I heard Mina say something about the wristbands, but the music drowned out the rest.",
      situation: "Мина попросила Бена принести браслеты. Вторая часть сообщения касается бокового входа.",
      replies: [
        { id: "report", line: "Mina asked you to bring the wristbands. I’ll repeat the rest.", next: "gate", note: "You указывает на Бена: именно он адресат просьбы. Asked не означает, что она уже выполнена.", consequence: "Бен кладёт коробку рядом и уточняет, куда её относить." },
        { id: "confirm", line: "Let’s ask Mina to repeat the part about the side entrance.", next: "replay", note: "Ask Mina to repeat просит повторить конкретную часть, не угадывая её содержание.", consequence: "Мина перезванивает и повторяет инструкцию для команды." },
      ],
    },
    gate: {
      speaker: "Ben · entrance", line: "I can take the box now. Did she tell us to open the side entrance?",
      situation: "Боковой вход закрыт. Волонтёры не должны его открывать.",
      replies: [
        { id: "correct", line: "No. She told us not to open it. Bring the box to the main gate.", next: "ready", note: "Not to open сохраняет запрет. Укажите правильный вход отдельной фразой.", consequence: "Бен относит браслеты к главному входу. Боковой вход не трогают." },
        { id: "ambiguous", line: "She said the side entrance was closed. That’s all.", next: "hold", note: "Said … was closed описывает статус. Это не ответ, разрешено ли открыть вход позже.", consequence: "Бен не открывает вход, но коробка остаётся у стойки до уточнения." },
      ],
    },
    replay: {
      speaker: "Mina · coordinator", line: "Keep the side entrance closed. If the radio is noisy, give Ben a hand signal and meet him at the main gate.",
      situation: "Инструкция подтверждена; по рации всё ещё плохо слышно.",
      replies: [
        { id: "signal", line: "Mina told us not to open it. I’ll meet you at the main gate.", next: "visual", note: "Сначала передаёте запрет, затем отдельно подтверждаете своё действие.", consequence: "Бен видит сигнал и подходит к главному входу; сообщение там повторяют очно." },
        { id: "vague", line: "I think Mina said something about that entrance.", next: "hold", note: "Something about не называет действие или запрет. Коллега не сможет действовать по такой реплике.", consequence: "Вы оставляете коробку у стойки и ждёте повторного подтверждения." },
      ],
    },
    ready: { speaker: "Ben · entrance", line: "Understood. The box is at the main gate, and the side entrance stays closed.", situation: "У главного входа есть браслеты; исходная инструкция выполнена.", outcome: "resolved" },
    visual: { speaker: "Ben · entrance", line: "I can see your signal. I’ll bring the box over and we’ll check the message face to face.", situation: "Вы сменили способ связи. Передача коробки ещё впереди, но встреча согласована.", outcome: "compromise" },
    hold: { speaker: "Ben · entrance", line: "I’ll stand by. I won’t move the box until we know which gate to use.", situation: "Работа остановилась: адрес доставки нужно уточнить, запрет никто не нарушил.", outcome: "unresolved" },
  },
} satisfies Scenario;
