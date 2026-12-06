import type { Scenario } from "./model";

export const handoverScenario = {
  id: "shift-handover", title: "Магазин: передать открытую заявку", level: "B1",
  goal: "Разделите готовое и открытое; подтвердите, кто и когда действует дальше.",
  visual: "handover", start: "start",
  scenes: {
    start: {
      speaker: "Alex · evening shift", line: "I’m here for the evening shift. What’s still open?",
      situation: "Остатки пересчитаны. Терминал сломан, в поддержке есть заявка 18.",
      replies: [
        { id: "separate", line: "I’ve already finished the stock count. Support hasn’t replied about ticket 18 yet.", next: "assign", note: "Already называет готовую работу; yet оставляет заявку открытой.", consequence: "Алекс не будет заново считать остатки и спрашивает, что делать с заявкой." },
        { id: "vague", line: "Everything is sorted. I’ve logged the issue.", next: "clarify", note: "Logged означает «записал», не «решил».", consequence: "Алекс проверяет, утверждаете ли вы, что терминал починен." },
      ],
    },
    clarify: {
      speaker: "Alex · evening shift", line: "Has support fixed the card reader yet?",
      situation: "В заявке отмечено только обращение. Ответа нет, обещанный срок прошёл.",
      replies: [
        { id: "correct", line: "No. They still haven’t replied. The card reader is still out of order.", next: "assign", note: "Still перед haven’t подчёркивает, что ожидание затянулось.", consequence: "Статус исправлен: заявка открыта." },
        { id: "claim", line: "I think it’s fixed. Let’s leave it there.", next: "unassigned", note: "Не выдавайте предположение за подтверждённый результат.", consequence: "Дальнейшее действие не назначено; Алекс не может отметить заявку закрытой." },
      ],
    },
    assign: {
      speaker: "Alex · evening shift", line: "I can follow it up before seven, or ask Priya if she can do it sooner.",
      situation: "Нужен подтверждённый следующий шаг, а не ещё одно предположение.",
      replies: [
        { id: "alex", line: "Could you take over ticket 18 and call support before seven?", next: "owned", note: "Take over называет ответственность; before seven обозначает срок.", consequence: "Алекс принимает заявку и повторяет срок." },
        { id: "priya", line: "Could you ask Priya to take it over? Please confirm when she agrees.", next: "backup", note: "Please confirm when… отделяет предложение от уже принятой задачи.", consequence: "Алекс уточняет у Прии и подтверждает её согласие." },
        { id: "nobody", line: "Someone will probably deal with it later.", next: "unassigned", note: "Someone и later не дают ни ответственного, ни срока.", consequence: "Заявка остаётся открытой и неназначенной." },
      ],
    },
    owned: { speaker: "Alex · evening shift", line: "Yes. I’ll take over ticket 18 and call support before seven.", situation: "Алекс подтвердил задачу 18, действие и срок.", outcome: "resolved" },
    backup: { speaker: "Alex · evening shift", line: "Priya has agreed to take over. She’ll call at half past six.", situation: "Прия подтвердила, что берёт задачу; звонок назначен на 18:30.", outcome: "compromise" },
    unassigned: { speaker: "Alex · evening shift", line: "I’ll mark ticket 18 as open and unassigned for now.", situation: "Следующий ответственный не подтверждён. Тикет не закрывается.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
