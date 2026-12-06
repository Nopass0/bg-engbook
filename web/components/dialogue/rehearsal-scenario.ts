import type { Scenario } from "./model";

export const rehearsalScenario = {
  id: "rehearsal-habits", title: "Группа: сыграть вступление вместе", level: "B1",
  goal: "Объясните, что уже привычно и что пока нет, затем выберите реальный план репетиции.",
  visual: "rehearsal", start: "door",
  scenes: {
    door: {
      speaker: "Nia · drummer", line: "How do you feel about playing to a click tonight?",
      situation: "В старой группе клика не было. Теперь сам клик знаком, но вы ещё осваиваете четырёхдольный отсчёт.",
      replies: [
        { id: "precise", line: "I used to play without one, but I’m used to the click now.", next: "intro", note: "Used to play — прежняя привычка; am used to the click — настройка уже знакома.", consequence: "Ниа оставляет метроном и уточняет вступление." },
        { id: "wrong", line: "I used to playing to a click.", next: "repair", note: "Формы смешались: used to play или I’m used to playing, в зависимости от смысла.", consequence: "Ниа переспрашивает, нужно ли начинать без клика." },
      ],
    },
    repair: {
      speaker: "Nia · drummer", line: "Do we need to switch the click off, or just practise the count-in?",
      situation: "Можно исправить смысл или оставить его неясным.",
      replies: [
        { id: "correct", line: "Keep it on. I’m getting used to starting after four clicks.", next: "intro", note: "Getting used to показывает, что вы пока тренируете именно вступление.", consequence: "Группа не меняет весь сетап и переходит к трудному месту." },
        { id: "leave", line: "It doesn’t matter. Let’s rehearse another day.", next: "defer", note: "Another day переносит занятие, но не говорит, что подготовить к нему.", consequence: "Сегодня вступление остаётся без прогона." },
      ],
    },
    intro: {
      speaker: "Nia · drummer", line: "Shall we slow down the whole song or just practise the first four bars?",
      situation: "До конца репетиции десять минут. Можно пройти песню медленно или отработать только вход.",
      replies: [
        { id: "full", line: "Let’s slow it down to eighty-four and do one run-through.", next: "record", note: "Указаны темп и полный прогон: музыканты понимают одинаковый план.", consequence: "Группа играет песню целиком в медленном темпе." },
        { id: "bars", line: "I’m still getting used to the count-in. Let’s loop the first four bars.", next: "loop", note: "Still getting used to уточняет, что работа продолжается; loop — повторять отрывок.", consequence: "Группа отрабатывает вход, не обещая полный прогон." },
        { id: "guess", line: "Let’s start whenever it feels right.", next: "defer", note: "Whenever не даёт общего сигнала для входа.", consequence: "Музыканты вступили в разные моменты и остановились." },
      ],
    },
    record: { speaker: "Nia · drummer", line: "That worked. We’ve got one full run at eighty-four beats per minute.", situation: "Вступление прозвучало вместе, песню сыграли полностью в учебном темпе.", outcome: "resolved" },
    loop: { speaker: "Nia · drummer", line: "The intro is together now. We’ll save the full run for the next rehearsal.", situation: "Подготовили начало, но полную песню сегодня не сыграли.", outcome: "compromise" },
    defer: { speaker: "Nia · drummer", line: "Let’s leave a note: we still need to agree on the count-in.", situation: "Отсчёт не согласовали. В расписании следующей репетиции он остаётся первым пунктом.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
