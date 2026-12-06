import type { Scenario } from "./model";

export const parcelScenario = {
  id: "parcel-support", title: "Магазин: заменить повреждённый товар", level: "B1",
  goal: "Назови проблему без догадок и договорись о точном следующем шаге.",
  visual: "parcel", start: "hello",
  scenes: {
    hello: {
      speaker: "Sam · shop support", line: "Hello! How can I help with your order?",
      situation: "Вы открыли коробку. На кружке видна трещина. Номер заказа PK204.",
      replies: [
        { id: "describe", line: "My order number is PK204. The mug arrived cracked.", next: "options", consequence: "Сэм находит заказ и может предложить варианты.", note: "Arrived cracked точно описывает состояние товара, не приписывая никому вину." },
        { id: "blame", line: "Your courier broke everything. Fix it!", next: "clarify", consequence: "Сэм просит номер заказа и описание повреждения: из реплики непонятно, какой товар пострадал.", note: "Лучше назвать проверяемый факт, чем утверждать, кто повредил вещь." },
      ],
    },
    clarify: {
      speaker: "Sam · shop support", line: "Could you give me the order number and tell me which item is damaged?",
      situation: "Администратор не может продолжить без сведений о заказе.",
      replies: [
        { id: "repair", line: "It’s PK204. There’s a crack in the mug.", next: "options", consequence: "Сэм находит кружку в заказе.", note: "There’s a crack in… полезно для описания конкретного дефекта." },
        { id: "quit", line: "Never mind. I’ll deal with it later.", next: "unresolved", consequence: "Магазин не оформляет заявку без номера и подтверждения.", note: "Never mind закрывает текущую просьбу, а не переносит её в очередь." },
      ],
    },
    options: {
      speaker: "Sam · shop support", line: "We can send a replacement on Friday, or give you a refund.",
      situation: "Нужен либо новый товар, либо деньги обратно.",
      replies: [
        { id: "replace", line: "Friday works for me. Do I need to return the damaged mug?", next: "label", consequence: "Сэм объясняет условия замены и обратной отправки.", note: "Works for me подтверждает вариант. Отдельный вопрос проверяет ваше следующее действие." },
        { id: "refund", line: "Friday is too late. Could I get a refund instead?", next: "refunded", consequence: "Магазин оформляет возврат денег вместо отправки другой кружки.", note: "Instead подчёркивает, что новый вариант заменяет предыдущий." },
      ],
    },
    label: {
      speaker: "Sam · shop support", line: "Yes. We’ll send you a return label by email.",
      situation: "Для замены нужно подтвердить получение инструкции.",
      replies: [
        { id: "confirm", line: "Let me check: I wait for the email before sending it back, right?", next: "replaced", consequence: "Магазин подтверждает порядок и срок отправки новой кружки.", note: "Wait for the email before… устанавливает ясную последовательность." },
        { id: "misread", line: "Got it. I’ll throw the mug away now.", next: "unresolved", consequence: "Заказ нельзя завершить: магазин ещё не подтвердил, что кружку не нужно возвращать.", note: "Return label относится к отправлению обратно, а не к утилизации." },
      ],
    },
    replaced: { speaker: "Sam · shop support", line: "That’s right. I’ll email the label and reserve your replacement.", situation: "Замена и следующий шаг подтверждены.", outcome: "resolved" },
    refunded: { speaker: "Sam · shop support", line: "Of course. I’ll arrange a refund and email the details.", situation: "Вместо замены согласован возврат денег.", outcome: "compromise" },
    unresolved: { speaker: "Sam · shop support", line: "The request is on hold. Contact us again if you’d like to continue.", situation: "Обработка остановилась: нужные сведения или действия не подтверждены.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
