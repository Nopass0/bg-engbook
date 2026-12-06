import type { Scenario } from "./model";

const speaker = "Sam · Maple Clinic";
export const clinicScenario = {
  id: "clinic-appointment", title: "Регистратура: перенести запись", level: "A2",
  goal: "Попросите перенос, примите или отклоните вариант и проверьте, что записано.",
  visual: "clinic", start: "hello",
  scenes: {
    hello: {
      speaker, line: "Good morning. How can I help?",
      situation: "Вы записаны на вторник в 09:00. Лучше в четверг после обеда; не отменяйте исходную запись без нового варианта.",
      replies: [
        { id: "move", line: "I have an appointment on Tuesday at nine. Could I reschedule it?", next: "offer", note: "Назовите исходное время и используйте could I + глагол без to.", consequence: "Сэм находит вторник и проверяет расписание, не отменяя запись." },
        { id: "unclear", line: "Tuesday is no good. I don’t need it.", next: "clarify", note: "I don’t need it может прозвучать как отказ от приёма, а не только от времени.", consequence: "Сэм уточняет, хотите ли вы перенос или отмену." },
      ],
    },
    clarify: {
      speaker, line: "Do you want to cancel your appointment or move it to another day?",
      situation: "Пока исходная запись остаётся в календаре.",
      replies: [
        { id: "correct", line: "Could I move it to Thursday afternoon instead?", next: "offer", note: "Move it to и instead называют замену прямо.", consequence: "Сэм находит 15:30 в четверг." },
        { id: "stop", line: "Never mind. I’ll call back.", next: "unchanged", note: "I’ll call back не отменяет и не переносит запись.", consequence: "Разговор заканчивается без нового времени." },
      ],
    },
    offer: {
      speaker, line: "There’s a time slot on Thursday at half past three. Does that work for you?",
      situation: "Свободно только 15:30. Вы можете принять время, ждать более раннего места или оставить исходную запись.",
      replies: [
        { id: "yes", line: "Yes, that works for me. Could you confirm the time, please?", next: "readback", note: "That works for me принимает вариант; вторая фраза просит явное подтверждение.", consequence: "Сэм вносит перенос и повторяет время." },
        { id: "list", line: "I can’t make three thirty. Could you put me on the cancellation list for an earlier time?", next: "waiting", note: "An earlier time задаёт критерий, cancellation list не обещает визита.", consequence: "Сэм оставляет вторник и добавляет запрос на более раннее время в четверг." },
        { id: "later", line: "I’m not sure yet. I’ll call back.", next: "unchanged", note: "Not sure yet не считается согласием. Свободное время не закреплено.", consequence: "Новый слот не занят, старая запись остаётся в силе." },
      ],
    },
    readback: {
      speaker, line: "You’re booked for Thursday at three thirty in the afternoon. I’ve moved the Tuesday appointment.",
      situation: "Новая запись уже оформлена. Проговорите дату, чтобы закрепить её.",
      replies: [
        { id: "repeat", line: "Just to confirm, I’m coming in on Thursday at half past three. Thank you.", next: "booked", note: "On + день, at + часы. Повтор подтверждает, что вы услышали верно.", consequence: "Оба участника подтвердили четверг в 15:30." },
        { id: "mistake", line: "Great, see you on Tuesday at half past three.", next: "corrected", note: "Время верное, день ошибочный. Слушайте день и часы как два отдельных поля.", consequence: "Сэм поправляет день. Запись всё равно в четверг; сверяйте финальное подтверждение." },
      ],
    },
    booked: { speaker, line: "That’s right. Thursday at three thirty p.m. See you then!", situation: "Подтверждён четверг в 15:30; вторник заменён.", outcome: "resolved" },
    corrected: { speaker, line: "It’s Thursday, not Tuesday, at three thirty p.m.", situation: "Регистратура поправила день: четверг, 15:30. Вторник заменён.", outcome: "resolved" },
    waiting: { speaker, line: "I’ll keep Tuesday at nine and call you if an earlier Thursday slot opens up.", situation: "Во вторник запись сохранена. На четверг есть только запрос в списке ожидания.", outcome: "compromise" },
    unchanged: { speaker, line: "All right. You’re still booked in for Tuesday at nine.", situation: "Переноса нет. Запись осталась на вторник в 09:00.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
