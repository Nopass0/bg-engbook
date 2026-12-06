import type { Scenario } from "./model";

/** Help a library visitor check a print job without assuming every printer can finish it. */
export const printScenario = {
  id: "print-desk", title: "У принтера: проверить, распечатать или попросить помощи",
  level: "A2+", visual: "print", start: "preview",
  goal: "Дайте короткую условную инструкцию и выберите безопасный следующий шаг.",
  scenes: {
    preview: {
      speaker: "Leah · library desk",
      line: "We need four pages. The print preview only shows two. What should I do?",
      situation: "Не отправляйте тот же неправильный диапазон на печать.",
      replies: [
        { id: "check", line: "If the preview shows two pages, check the page range.", next: "test",
          note: "После if описываем видимый признак, затем даём инструкцию с check.",
          consequence: "Лия замечает диапазон 1–2, выбирает все четыре страницы и проверяет режим печати." },
        { id: "rush", line: "Print it now. Two pages should be fine.", next: "repair",
          note: "Здесь действие не связано с тем, что показал экран. Число листов не равно числу страниц.",
          consequence: "Лия откладывает задание: на двух страницах не поместились все указания." },
      ],
    },
    repair: {
      speaker: "Leah · library desk",
      line: "Can we check the print preview before we send the job again?",
      situation: "Можно исправить диапазон или попросить сотрудника проверить файл.",
      replies: [
        { id: "recheck", line: "Check the page range if the preview still looks wrong.", next: "test",
          note: "Если указание идёт первым, короткая if-часть после него не требует запятой.",
          consequence: "Проверка показывает полный файл; теперь можно сделать пробный лист." },
        { id: "staff", line: "If the preview still looks wrong, please ask a member of staff.", next: "pause",
          note: "Please + ask звучит мягче; после please не нужен инфинитив с to.",
          consequence: "Лия не тратит бумагу повторно и зовёт библиотекаря к экрану." },
      ],
    },
    test: {
      speaker: "Leah · library desk",
      line: "Now I can see four pages. There’s no double-sided option. The printer made an odd noise a minute ago.",
      situation: "Двусторонний режим не обязателен; не открывайте лоток сами при остановке.",
      replies: [
        { id: "proof", line: "If the printer is ready, print one test page first.", next: "printed",
          note: "Условие the printer is ready ограничивает команду print. First подчёркивает порядок.",
          consequence: "Принтер готов; пробная страница читается, и Лия распечатывает памятку." },
        { id: "single", line: "If double-sided printing is unavailable, print single-sided.", next: "single",
          note: "Double-sided описывает режим, а single-sided показывает приемлемую замену.",
          consequence: "Лия соглашается на четыре односторонних листа вместо двух двусторонних." },
        { id: "pause", line: "If the printer stops, don’t open the tray. Ask a member of staff.", next: "pause",
          note: "Don’t open запрещает действие при условии, а второе короткое предложение даёт замену.",
          consequence: "Принтер останавливается; задание не отправляют снова и зовут сотрудника." },
      ],
    },
    printed: { speaker: "Leah · library desk", line: "The test page looks good. Thanks for checking first.",
      situation: "Тестовый лист подтвердил размер и читаемость, памятка распечатана.", outcome: "resolved" },
    single: { speaker: "Leah · library desk", line: "Single-sided is fine. I’ll staple the pages together.",
      situation: "Памятка готова в другом формате; бумажных листов больше.", outcome: "compromise" },
    pause: { speaker: "Leah · library desk", line: "I’ll wait here. A member of staff is on the way.",
      situation: "Печать пока не завершена; сотрудник проверит файл или остановленный аппарат.", outcome: "unresolved" },
  },
} satisfies Scenario;
